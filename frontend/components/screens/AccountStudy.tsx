"use client";
import Link from "next/link";
import {useCallback,useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import {api} from "@/lib/api-client";
import {useAccount} from "@/lib/session";
import {readStudyDraft,writeStudyDraft,studyDraftKey,type StudyDraft} from "@/lib/account-study-draft";
import {WorkspaceLayout} from "@/components/ui/Layouts";
import {AudioButton,Button,Card,PageTitle,Progress,s} from "@/components/ui/Primitives";
import type {CatalogWord,WordPage} from "./HskScreens";
import type {Preferences} from "./AccountPreferences";
import {FlipCard} from "@/components/ui/FlipCard";
import {ExerciseCard} from "./ExerciseCard";
import type {Exercise,ExerciseAnswer} from "@/lib/exercises";
import c from "./connected.module.css";
type StudyMode="exercise"|"flashcard";
// Kết quả vừa trả lời: giữ thẻ đó trên màn hình để đọc phản hồi, dù bản nháp đã chuyển sang từ kế tiếp.
type Hold={word:CatalogWord;exercise:Exercise;answer:ExerciseAnswer};
export function AccountStudy({level,review=false}:{level?:string;review?:boolean}){
 const {account}=useAccount();const router=useRouter();const userId=account?.userId;
 const key=studyDraftKey(userId??"pending",review?"review":`learn-${level??"all"}`);
 const [words,setWords]=useState<CatalogWord[]>([]);const [draft,setDraft]=useState<StudyDraft>();const [preferences,setPreferences]=useState<Preferences>();const [error,setError]=useState("");const [notice,setNotice]=useState("");const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);const [page,setPage]=useState(1);const [more,setMore]=useState(false);
 const [keysOn,setKeysOn]=useState(()=>{try{return localStorage.getItem("xueyan-study-keys")!=="off";}catch{return true;}});
 const [mode,setMode]=useState<StudyMode>(()=>{try{return localStorage.getItem("xueyan-study-mode")==="flashcard"?"flashcard":"exercise";}catch{return "exercise";}});
 const [exercises,setExercises]=useState<Record<number,Exercise>>({});const [hold,setHold]=useState<Hold|null>(null);
 const stage=useRef<HTMLDivElement>(null);
 const hydrated=useRef(false);const lock=useRef(false);const started=useRef(0);const controls=useRef<HTMLDivElement>(null);const lastAnswer=useRef<{wordId:number;answer:ExerciseAnswer}|null>(null);
 const load=useCallback(async()=>{
  if(!userId)return;setLoading(true);setError("");setHold(null);hydrated.current=false;
  try{
   const prefs=await api<Preferences>("learning/preferences");setPreferences(prefs);
   const saved=readStudyDraft(key);setNotice(saved.message);
   let session:StudyDraft;
   if(saved.draft){
    const d=saved.draft;const queue=await api<CatalogWord[]>(`learning/queue?ids=${d.ids.join(',')}`);
    if(d.events.length){const results=await api<{eventId:string;wordId:number}[]>(`learning/results?events=${d.events.join(',')}`);if(results.some(row=>d.ids[d.events.indexOf(row.eventId)]!==row.wordId))throw new Error("Bản nháp không khớp lịch sử tài khoản. Hãy bắt đầu phiên mới.");}
    setWords(d.ids.map(id=>queue.find(w=>w.id===id)!));session=d;setPage(d.page);setMore(false);
   }else{
    let queue:CatalogWord[]=[];
    // Lọc từ chưa học ở server: không tải toàn bộ lịch sử học về trình duyệt.
    if(review){queue=(await api<CatalogWord[]>("learning/due")).slice(0,20);setMore(false);}
    else if(level){const batch=await api<WordPage>(`catalog/levels/${level}/words?page=${page}`);const fresh=batch.items.length?new Set(await api<number[]>(`learning/unseen?ids=${batch.items.map(w=>w.id).join(',')}`)):new Set<number>();queue=batch.items.filter(w=>fresh.has(w.id)).slice(0,20);setMore(page*batch.pageSize<batch.total);}
    else{queue=await api<CatalogWord[]>("learning/new?limit=20");}
    setWords(queue);session={version:1,ids:queue.map(w=>w.id),index:0,events:[],flipped:false,pending:null,page};
   }
   // Dạng bài cho các từ còn lại. Lỗi ở đây không chặn phiên: các từ thiếu bài tập dùng thẻ lật.
   const remaining=session.ids.slice(session.index);
   if(remaining.length){
    try{const list=await api<Exercise[]>(`learning/exercises?ids=${remaining.join(',')}`);setExercises(Object.fromEntries(list.map(x=>[x.wordId,x])));}
    catch{setExercises({});setNotice("Chưa tải được bài tập; phiên này dùng thẻ lật.");}
   }
   setDraft(session);hydrated.current=true;
  }catch(e){setError((e as Error).message);}finally{setLoading(false);}
 },[userId,key,level,review,page]);
 useEffect(()=>{void Promise.resolve().then(load);},[load]);
 useEffect(()=>{if(!loading&&hydrated.current&&draft?.ids.length&&!writeStudyDraft(key,draft))setNotice("Không lưu được bản nháp trên thiết bị. Chỉ các lượt đã gửi thành công mới được giữ trên hệ thống.");},[loading,key,draft]);
 const word=draft?words[draft.index]:undefined;
 const shownWord=hold?.word??word;
 const exercise=hold?.exercise??(word?exercises[word.id]:undefined);
 // Lượt thẻ lật đang chờ gửi lại thì giữ thẻ lật, để nút “Thử lại” gửi đúng lượt đó.
 const asExercise=!!hold||(mode==="exercise"&&!!exercise&&!(draft?.pending&&!draft.pending.exercise));
 useEffect(()=>{if(!loading){started.current=Date.now();controls.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();}},[loading,draft?.index,draft?.flipped]);
 // Tự phát âm chỉ ở thẻ lật: trong bài tập, nghe trước sẽ lộ đáp án (bài nghe tự phát âm riêng).
 useEffect(()=>{if(loading||!word||asExercise||!preferences?.autoplay||!("speechSynthesis" in window))return;const utterance=new SpeechSynthesisUtterance(word.simplified);utterance.lang="zh-CN";window.speechSynthesis.speak(utterance);return()=>window.speechSynthesis.cancel();},[loading,word,asExercise,preferences?.autoplay]);
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{
   const el=e.target instanceof HTMLElement?e.target:null;
   // WCAG 2.1.4: phím một ký tự chỉ hoạt động khi bật, và chỉ khi focus đang ở trong khu vực thẻ (hoặc chưa focus vào đâu).
   if(asExercise||!keysOn||(el&&el!==document.body&&!stage.current?.contains(el)))return;
   if(!draft||!word||busy||e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||el?.closest('input,textarea,select,[contenteditable="true"]'))return;
   if(e.key===" "&&!el?.closest("button,a,[role='group']")){e.preventDefault();persist({...draft,flipped:!draft.flipped});}
   else if(draft.flipped&&/^[1-4]$/.test(e.key)){e.preventDefault();void rate(Number(e.key));}
  };
  document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey);
 });
 function persist(next:StudyDraft){setDraft(next);if(!writeStudyDraft(key,next))setNotice("Không lưu được bản nháp trên thiết bị. Tiến độ đã gửi thành công vẫn ở trên hệ thống.");}
 const summaryHref=(events:string[])=>`/review/summary?events=${events.join(',')}`;
 async function rate(rating:number,graded?:ExerciseAnswer){
  if(!draft||!word||lock.current)return;lock.current=true;setBusy(true);setError("");
  const attempt=draft.pending??(graded?{id:crypto.randomUUID(),rating:graded.rating,durationMs:graded.durationMs,exercise:graded.exercise,correct:graded.correct}:{id:crypto.randomUUID(),rating,durationMs:Math.min(3600000,Math.max(0,Date.now()-started.current))});
  persist({...draft,pending:attempt});
  try{
   await api("learning/reviews",{method:"POST",body:JSON.stringify({wordId:word.id,rating:attempt.rating,eventId:attempt.id,durationMs:attempt.durationMs,exercise:attempt.exercise,correct:attempt.correct})});
   const next={...draft,index:draft.index+1,flipped:false,pending:null,events:[...draft.events,attempt.id]};
   const answered=lastAnswer.current?.wordId===word.id?lastAnswer.current.answer:undefined;lastAnswer.current=null;
   // Bài tự chấm: giữ phản hồi trên màn hình tới khi người học bấm Tiếp tục.
   if(attempt.exercise&&answered&&exercises[word.id])setHold({word,exercise:exercises[word.id],answer:answered});
   persist(next);
   if(next.index===words.length&&!(attempt.exercise&&answered))router.push(summaryHref(next.events));
  }
  catch(e){setError((e as Error).message);}finally{lock.current=false;setBusy(false);}
 }
 function answer(result:ExerciseAnswer){if(!word)return;lastAnswer.current={wordId:word.id,answer:result};void rate(result.rating,result);}
 function proceed(){setHold(null);if(draft&&draft.index===words.length)router.push(summaryHref(draft.events));}
 function switchMode(next:StudyMode){setMode(next);try{localStorage.setItem("xueyan-study-mode",next);}catch{}}
 function restart(nextPage=page){try{localStorage.removeItem(key);}catch{setNotice("Không thể xóa bản nháp trên thiết bị. Hãy cho phép lưu trữ rồi thử lại.");return;}setDraft(undefined);setWords([]);setHold(null);setPage(nextPage);if(nextPage===page)void load();}
 const position=hold?draft!.index:(draft?.index??0)+1;
 const modeSwitch=<div className={c.modeSwitch} role="group" aria-label="Kiểu học">{(["exercise","flashcard"] as const).map(m=><button key={m} type="button" aria-pressed={mode===m} disabled={busy||!!hold} onClick={()=>switchMode(m)}>{m==="exercise"?"Bài tập":"Thẻ lật"}</button>)}</div>;
 return <WorkspaceLayout live><PageTitle title={review?"Phiên ôn tập":level?`Học HSK ${level}`:"Học từ mới"} description="Tiến độ lưu vào tài khoản; phiên đang học được khôi phục riêng trên thiết bị."/>{loading?<Card><p role="status" className={s.muted}>Đang tải thẻ từ hệ thống…</p></Card>:<>{error&&<Card><p role="alert">{error}</p><Button disabled={busy} onClick={()=>draft?.pending?void rate(draft.pending.rating):void load()}>Thử lại</Button><Button secondary disabled={busy} onClick={()=>restart()}>Bắt đầu phiên mới</Button></Card>}
  {!error&&shownWord&&draft&&<><div className={s.between}><span className={s.muted}>Từ <strong>{position}/{words.length}</strong> · Đã lưu {draft.events.length} lượt</span><div className={s.row}>{modeSwitch}<Link href="/dashboard" className={`${s.button} ${s.ghost}`}>Về Dashboard</Link></div></div><Progress value={draft.index/words.length*100} label="Tiến độ phiên học"/>
   {asExercise&&exercise?<ExerciseCard key={`${shownWord.id}-${draft.events.length-(hold?1:0)}`} word={shownWord} exercise={exercise} answer={hold?.answer} saved={!!hold} busy={busy} keysOn={keysOn} showPinyin={preferences?.showPinyin??true} onAnswer={answer} onContinue={proceed}/>
   :word&&<div ref={stage} className={c.studyStage}><FlipCard cardKey={word.id} announce={draft.flipped?`Nghĩa: ${word.meaningVi??word.meaningEn??"chưa có nghĩa"}`:""} flipped={draft.flipped} onFlip={next=>persist({...draft,flipped:next})} label={`Thẻ ${word.simplified}`} front={<><p className={c.faceHan} lang="zh-Hans">{word.simplified}</p>{preferences?.showPinyin&&<p className={s.pinyin}>{word.pinyin}</p>}<AudioButton text={word.simplified}/></>} back={<><p className={c.backHan} lang="zh-Hans">{word.simplified} <span>{word.pinyin}</span></p><h2 className={c.backMeaning} lang={word.meaningVi?"vi":"en"}>{word.meaningVi??word.meaningEn??"Chưa có nghĩa"}</h2>{!word.meaningVi&&<small className={c.backNote}>Nghĩa gốc tiếng Anh</small>}{preferences?.showHanViet&&word.hanViet&&<p className={c.backNote}>Hán–Việt: {word.hanViet}</p>}</>}/><div ref={controls} className={c.controls}>{draft.flipped?<div className={c.ratings}>{["Quên","Khó","Nhớ","Dễ"].map((label,i)=><Button key={label} disabled={busy} onClick={()=>void rate(i+1)}>{busy?"Đang lưu…":label}</Button>)}</div>:<Button onClick={()=>persist({...draft,flipped:true})}>Lật thẻ</Button>}</div></div>}
   <label className={c.keys}><input type="checkbox" checked={keysOn} onChange={e=>{setKeysOn(e.target.checked);try{localStorage.setItem("xueyan-study-keys",e.target.checked?"on":"off");}catch{}}}/> Phím tắt: {asExercise?<><kbd>1</kbd>–<kbd>4</kbd> chọn đáp án · <kbd>Enter</kbd> tiếp tục</>:<><kbd>Space</kbd> lật thẻ · <kbd>1</kbd>–<kbd>4</kbd> đánh giá</>}</label>
   {draft.events.length>0&&!hold&&<Button secondary disabled={busy} onClick={()=>router.push(summaryHref(draft.events))}>Xem kết quả đã lưu</Button>}</>}
  {!error&&!shownWord&&<Card><h2>{draft?.events.length?"Đã hoàn thành phiên":review?"Không có từ đến hạn":"Không có từ mới trong nhóm này"}</h2>{!!draft?.events.length&&<Link className={s.button} href={summaryHref(draft.events)}>Xem kết quả đã lưu</Link>}{!review&&level&&more&&<Button onClick={()=>restart(page+1)}>Nhóm từ tiếp theo</Button>}<Button secondary onClick={()=>restart(draft?.page??page)}>Bắt đầu phiên mới</Button><Link className={s.button} href="/vocabulary">Chọn cấp HSK</Link></Card>}<p role="status">{notice}</p></>}</WorkspaceLayout>;
}
