import type { GrammarLevelInfo } from "./types";

export const hsk4: GrammarLevelInfo = {
  level: "4", title: "HSK 4", stage: "Trung cấp", officialCount: 76,
  focus: "Lập luận và bày tỏ quan điểm: câu nhượng bộ, câu điều kiện “dù… cũng”, câu hỏi tu từ, phủ định kép, bị động với 叫/让.",
  points: [
    {
      slug: "jishi-ye", category: "复句 · 让步复句", categoryVi: "Câu phức",
      title: "即使……也…… — cho dù… cũng…", pattern: "即使 + Giả thiết，(Chủ ngữ) + 也 + Kết quả",
      summary: "Dù giả thiết (thường bất lợi) xảy ra, kết quả vẫn không đổi.",
      explanation: [
        "即使明天下雨，我也要去 = Cho dù mai mưa, tôi vẫn đi.",
        "Khác 虽然 (sự thật đã có): 即使 nói về giả thiết. Khẩu ngữ hay dùng 就是……也…….",
      ],
      examples: [
        { zh: "即使很忙，他也每天锻炼身体。", pinyin: "Jíshǐ hěn máng, tā yě měi tiān duànliàn shēntǐ.", vi: "Cho dù rất bận, anh ấy vẫn tập thể dục mỗi ngày." },
        { zh: "即使失败了，也没关系。", pinyin: "Jíshǐ shībài le, yě méi guānxi.", vi: "Cho dù thất bại cũng không sao." },
      ],
      exercises: [
        { kind: "choice", prompt: "即使你不同意，我___要试试。", options: ["就", "也", "才"], answer: 1 },
        { kind: "choice", prompt: "___明天考试，今天也得休息一下。", options: ["即使", "因为", "只有"], answer: 0 },
      ],
    },
    {
      slug: "buguan-dou", category: "复句 · 条件复句（无条件）", categoryVi: "Câu phức",
      title: "不管/无论……都…… — bất kể… đều…", pattern: "不管/无论 + (Từ để hỏi / A还是B)，都/也 + Kết quả",
      summary: "Trong mọi điều kiện, kết quả không đổi.",
      explanation: [
        "Vế sau 不管/无论 phải có từ để hỏi (谁, 什么, 多…) hoặc lựa chọn (A还是B, V不V): 不管多忙, 无论刮风还是下雨.",
        "Không nói “不管很忙” — sai vì thiếu yếu tố lựa chọn. 无论 trang trọng hơn 不管.",
      ],
      examples: [
        { zh: "不管多难，我都要坚持下去。", pinyin: "Bùguǎn duō nán, wǒ dōu yào jiānchí xiaqu.", vi: "Bất kể khó đến đâu, tôi cũng sẽ kiên trì." },
        { zh: "无论你去不去，我都去。", pinyin: "Wúlùn nǐ qù bu qù, wǒ dōu qù.", vi: "Bất kể bạn đi hay không, tôi đều đi." },
      ],
      exercises: [
        { kind: "choice", prompt: "不管___，他都不迟到。", options: ["天气很冷", "天气多冷"], answer: 1, explain: "Sau 不管 cần từ để hỏi (多冷)." },
        { kind: "choice", prompt: "无论谁来，我___不开门。", options: ["都", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "jiran-jiu", category: "复句 · 推论因果复句", categoryVi: "Câu phức",
      title: "既然……就…… — đã… thì…", pattern: "既然 + Sự thật đã biết，(Chủ ngữ) + 就 + Kết luận/Đề nghị",
      summary: "Dựa trên một sự thật đã rõ để rút ra kết luận hoặc lời khuyên.",
      explanation: [
        "既然你不舒服，就别去了 = Bạn đã không khỏe thì đừng đi nữa.",
        "Khác 因为: 既然 nói sự thật cả hai bên đều biết; vế sau thường là đề nghị, phán đoán.",
      ],
      examples: [
        { zh: "既然来了，就多住几天吧。", pinyin: "Jìrán lái le, jiù duō zhù jǐ tiān ba.", vi: "Đã đến rồi thì ở lại thêm mấy hôm đi." },
        { zh: "既然你知道错了，就快去道歉。", pinyin: "Jìrán nǐ zhīdào cuò le, jiù kuài qù dàoqiàn.", vi: "Đã biết mình sai thì mau đi xin lỗi." },
      ],
      exercises: [
        { kind: "choice", prompt: "既然大家都同意，我们___这么办吧。", options: ["也", "就", "才"], answer: 1 },
      ],
    },
    {
      slug: "lian-dou", category: "固定格式 · 连……都/也……", categoryVi: "Cấu trúc cố định",
      title: "连……都/也…… — ngay cả… cũng…", pattern: "连 + Thành phần nhấn mạnh + 都/也 + V",
      summary: "Đưa ra trường hợp cực đoan để nhấn mạnh.",
      explanation: [
        "他忙得连饭都没时间吃 = Anh ấy bận đến mức ngay cả ăn cơm cũng không có thời gian.",
        "连 có thể nhấn chủ ngữ hoặc tân ngữ: 连孩子都知道 / 他连一个字都不认识.",
      ],
      examples: [
        { zh: "这个问题连老师也不知道。", pinyin: "Zhège wèntí lián lǎoshī yě bù zhīdào.", vi: "Câu hỏi này ngay cả thầy giáo cũng không biết." },
        { zh: "我连他的名字都忘了。", pinyin: "Wǒ lián tā de míngzi dōu wàng le.", vi: "Tôi quên cả tên anh ấy rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "他连一句汉语___不会说。", options: ["都", "就", "才"], answer: 0 },
        { kind: "order", tokens: ["这么", "简单的", "题", "连", "孩子", "都", "会"], vi: "Câu dễ thế này ngay cả trẻ con cũng làm được." },
      ],
    },
    {
      slug: "bushi-ershi", category: "复句 · 并列复句", categoryVi: "Câu phức",
      title: "不是……而是…… — không phải… mà là…", pattern: "不是 A，而是 B",
      summary: "Phủ định A để khẳng định B là đúng.",
      explanation: [
        "他不是不想来，而是没有时间 = Không phải anh ấy không muốn đến, mà là không có thời gian.",
        "Phân biệt 不是……就是…… (không phải A thì là B — một trong hai).",
      ],
      examples: [
        { zh: "问题不是钱，而是时间。", pinyin: "Wèntí bú shì qián, ér shì shíjiān.", vi: "Vấn đề không phải là tiền mà là thời gian." },
        { zh: "他周末不是看书，就是睡觉。", pinyin: "Tā zhōumò bú shì kàn shū, jiù shì shuì jiào.", vi: "Cuối tuần anh ấy không đọc sách thì ngủ." },
      ],
      exercises: [
        { kind: "choice", prompt: "我不是不喜欢你，___觉得我们不合适。", options: ["而是", "就是", "但是"], answer: 0 },
        { kind: "choice", prompt: "他每天早饭不是面包，___鸡蛋。", options: ["而是", "就是"], answer: 1, explain: "Một trong hai lựa chọn luân phiên → 不是……就是……." },
      ],
    },
    {
      slug: "nandao-ma", category: "句类 · 反问句", categoryVi: "Câu hỏi tu từ",
      title: "难道……吗？ — lẽ nào…?", pattern: "难道 + Câu + 吗？",
      summary: "Câu hỏi tu từ: hỏi mà không cần trả lời, để nhấn mạnh ý ngược lại.",
      explanation: [
        "难道你不知道吗？ = Lẽ nào bạn không biết? (ý: chắc chắn bạn biết).",
        "Câu tu từ khác: 不是……吗？ (chẳng phải… sao?), 哪儿/怎么 + V (làm sao mà…): 我哪儿知道？",
      ],
      examples: [
        { zh: "难道你忘了我们的约定吗？", pinyin: "Nándào nǐ wàngle wǒmen de yuēdìng ma?", vi: "Lẽ nào bạn quên lời hẹn của chúng ta rồi sao?" },
        { zh: "你不是说今天来吗？", pinyin: "Nǐ bú shì shuō jīntiān lái ma?", vi: "Chẳng phải bạn nói hôm nay đến sao?" },
      ],
      exercises: [
        { kind: "choice", prompt: "___这么简单的问题你也不会吗？", options: ["难道", "到底", "究竟"], answer: 0 },
      ],
    },
    {
      slug: "a-buru-b", category: "特殊句型 · 比较句", categoryVi: "Câu so sánh",
      title: "A 不如 B — A không bằng B", pattern: "A + 不如 + B (+ Adj)",
      summary: "A kém B; nếu không có tính từ, ý là B tốt hơn.",
      explanation: [
        "我的汉语不如他好 = Tiếng Trung của tôi không giỏi bằng anh ấy.",
        "坐公共汽车不如坐地铁 = Đi xe buýt không bằng đi tàu điện (đi tàu điện tốt hơn).",
      ],
      examples: [
        { zh: "今天的天气不如昨天好。", pinyin: "Jīntiān de tiānqì bùrú zuótiān hǎo.", vi: "Thời tiết hôm nay không đẹp bằng hôm qua." },
        { zh: "在家等着不如出去找找。", pinyin: "Zài jiā děngzhe bùrú chūqu zhǎozhao.", vi: "Ở nhà chờ chi bằng ra ngoài tìm thử." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "跑", "得", "不如", "他", "快"], vi: "Tôi chạy không nhanh bằng anh ấy." },
      ],
    },
    {
      slug: "phu-dinh-kep", category: "句类 · 双重否定句", categoryVi: "Phủ định kép",
      title: "Phủ định kép: 不得不, 不是不, 没有……不……", pattern: "不得不 + V　·　不是不 + V　·　没有 + N + 不 + V",
      summary: "Hai lần phủ định để khẳng định mạnh hơn.",
      explanation: [
        "我不得不走 = Tôi buộc phải đi (không muốn nhưng không có cách khác).",
        "他不是不聪明 = Anh ấy không phải không thông minh (thật ra là thông minh, nhưng…).",
        "没有人不喜欢她 = Không ai không thích cô ấy (ai cũng thích).",
      ],
      examples: [
        { zh: "太晚了，我不得不打车回家。", pinyin: "Tài wǎn le, wǒ bùdébù dǎ chē huí jiā.", vi: "Muộn quá rồi, tôi đành phải bắt taxi về nhà." },
        { zh: "这里没有人不认识他。", pinyin: "Zhèlǐ méiyǒu rén bú rènshi tā.", vi: "Ở đây không ai là không biết anh ấy." },
      ],
      exercises: [
        { kind: "choice", prompt: "下大雨了，比赛___推迟。", options: ["不得不", "不一定", "不用"], answer: 0 },
      ],
    },
    {
      slug: "bo-ngu-kha-nang-liao", category: "句子成分 · 可能补语（V得了/V不了）", categoryVi: "Bổ ngữ",
      title: "V 得了 / V 不了 — làm nổi / không làm nổi", pattern: "V + 得了 / 不了 (liǎo)",
      summary: "Có khả năng/điều kiện hoàn thành hay không, hoặc có xảy ra được không.",
      explanation: [
        "这么多菜我吃不了 = Nhiều món thế này tôi ăn không nổi. 了 đọc là liǎo.",
        "Cũng nói khả năng xảy ra: 明天他来不了 = Mai anh ấy không đến được.",
      ],
      examples: [
        { zh: "我感冒了，明天去不了。", pinyin: "Wǒ gǎnmào le, míngtiān qù bu liǎo.", vi: "Tôi bị cảm, mai không đi được." },
        { zh: "这件事你一个人做得了吗？", pinyin: "Zhè jiàn shì nǐ yí ge rén zuò de liǎo ma?", vi: "Việc này một mình bạn làm nổi không?" },
      ],
      exercises: [
        { kind: "choice", prompt: "东西太重了，我拿___。", options: ["不了", "没了", "了不"], answer: 0 },
      ],
    },
    {
      slug: "bi-dong-jiao-rang", category: "特殊句型 · 被动句（叫/让）", categoryVi: "Câu đặc biệt",
      title: "Bị động với 叫 / 让 (khẩu ngữ)", pattern: "Đối tượng + 叫/让 + Người làm + V + Thành phần khác",
      summary: "Giống 被 nhưng dùng trong khẩu ngữ, và BẮT BUỘC có người làm.",
      explanation: [
        "我的蛋糕叫弟弟吃了 = Bánh của tôi bị em trai ăn mất.",
        "Có thể thêm 给 trước động từ: 衣服让雨给淋湿了.",
      ],
      examples: [
        { zh: "我的自行车让人骑走了。", pinyin: "Wǒ de zìxíngchē ràng rén qízǒu le.", vi: "Xe đạp của tôi bị người ta đạp đi mất rồi." },
        { zh: "杯子叫他打破了。", pinyin: "Bēizi jiào tā dǎpò le.", vi: "Cái cốc bị anh ấy làm vỡ rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "我的书让___借走了。", options: ["同学", "了", "被"], answer: 0, explain: "叫/让 bị động phải có người làm ngay sau nó." },
      ],
    },
    {
      slug: "kiem-ngu-shi", category: "特殊句型 · 兼语句（致使）", categoryVi: "Câu đặc biệt",
      title: "使 / 令 — khiến cho", pattern: "A + 使/令 + B + Adj/V",
      summary: "A gây ra trạng thái, cảm xúc cho B; trang trọng hơn 让.",
      explanation: [
        "这个消息使大家很高兴 = Tin này khiến mọi người rất vui.",
        "令 thường đi với cảm xúc: 令人失望 (khiến người ta thất vọng), 令人感动.",
      ],
      examples: [
        { zh: "他的话使我很感动。", pinyin: "Tā de huà shǐ wǒ hěn gǎndòng.", vi: "Lời anh ấy khiến tôi rất cảm động." },
        { zh: "比赛的结果令人吃惊。", pinyin: "Bǐsài de jiéguǒ lìng rén chījīng.", vi: "Kết quả trận đấu khiến người ta kinh ngạc." },
      ],
      exercises: [
        { kind: "order", tokens: ["运动", "使", "人", "健康"], vi: "Vận động khiến con người khỏe mạnh." },
      ],
    },
  ],
};
