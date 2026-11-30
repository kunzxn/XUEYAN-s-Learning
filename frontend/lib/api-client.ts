export class ApiFailure extends Error {constructor(public status:number,message:string,public fields:Record<string,string[]>={}){super(message);}}

// Theo dõi các request chậm: database Azure tạm dừng khi vắng người dùng và mất tới ~1 phút để khởi động lại.
// Giao diện (ServerWakeNotice) hiện thông báo khi có request chờ quá SLOW_MS, thay vì để trang đứng im.
const SLOW_MS=3000;
let slowCount=0;
const slowListeners=new Set<()=>void>();
function setSlow(delta:number){slowCount=Math.max(0,slowCount+delta);slowListeners.forEach(listener=>listener());}
export function subscribeSlowRequests(listener:()=>void){slowListeners.add(listener);return()=>{slowListeners.delete(listener);};}
export function hasSlowRequests(){return slowCount>0;}

// Lỗi tạm thời khi máy chủ/database đang khởi động (proxy hết thời gian chờ → 503, cổng → 502/504).
const TRANSIENT=new Set([502,503,504]);

export async function api<T>(path:string,options?:RequestInit):Promise<T>{
  let slow=false;
  const timer=setTimeout(()=>{slow=true;setSlow(1);},SLOW_MS);
  try{
    const method=(options?.method??"GET").toUpperCase();
    const send=()=>fetch(`/api/backend/${path}`,{...options,cache:"no-store",headers:{"Content-Type":"application/json",...options?.headers}});
    let response=await send();
    // Chỉ tự thử lại yêu cầu đọc: lần thử đầu đã đánh thức database nên lần sau thường thành công.
    // Không thử lại POST/PUT/DELETE để tránh gửi trùng thao tác ghi.
    if(TRANSIENT.has(response.status)&&(method==="GET"||method==="HEAD")){
      await response.body?.cancel();
      await new Promise(resolve=>setTimeout(resolve,1500));
      response=await send();
    }
    const data=response.status===204?null:await response.json();
    if(!response.ok)throw new ApiFailure(response.status,data?.error??"Không thể hoàn tất thao tác.",Object.fromEntries(Object.entries(data?.fields??{}).map(([key,value])=>[key.replace(/^\$\./,"").replace(/^./,c=>c.toLowerCase()),Array.isArray(value)?value.map(String):[String(value)]])));
    return data as T;
  }finally{
    clearTimeout(timer);
    if(slow)setSlow(-1);
  }
}
export type Account={userId:string;role:"admin"|"learner"|"teacher";name:string;avatarVersion?:string|null;showPinyin?:boolean;targetLevelCode?:string|null};
