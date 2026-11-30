import type { GrammarLevelInfo } from "./types";

export const hsk4: GrammarLevelInfo = {
  level: "4", title: "HSK 4", stage: "Trung cấp", textbook: "新HSK教程 4A · 4B",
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
    {
      slug: "jinguan-danshi", category: "复句 · 转折复句", categoryVi: "Câu phức",
      title: "尽管……但是/可是…… — mặc dù… nhưng…", pattern: "尽管 + Sự thật，但是/可是/还是 + …",
      summary: "Thừa nhận một sự thật nhưng kết quả vẫn không đổi; trang trọng hơn 虽然.",
      explanation: [
        "尽管很累，他还是坚持跑完了 = Mặc dù rất mệt, anh ấy vẫn cố chạy hết.",
        "Khác 即使 (giả thiết chưa xảy ra): 尽管 nói về sự thật đã có.",
      ],
      examples: [
        { zh: "尽管下着大雨，比赛还是照常进行。", pinyin: "Jǐnguǎn xiàzhe dà yǔ, bǐsài háishi zhàocháng jìnxíng.", vi: "Mặc dù trời mưa to, trận đấu vẫn diễn ra bình thường." },
      ],
      exercises: [
        { kind: "choice", prompt: "___他很努力，可是成绩还是不太好。", options: ["尽管", "即使", "只要"], answer: 0 },
      ],
    },
    {
      slug: "yifangmian", category: "复句 · 并列复句", categoryVi: "Câu phức",
      title: "一方面……另一方面 / 既……又……", pattern: "一方面 A，另一方面 B　·　既 + A + 又/也 + B",
      summary: "Trình bày hai mặt, hai lý do song song.",
      explanation: [
        "我学汉语，一方面是为了工作，另一方面是因为喜欢中国文化.",
        "既……又…… nối hai tính chất cùng có: 他既聪明又努力 = Anh ấy vừa thông minh vừa chăm chỉ.",
      ],
      examples: [
        { zh: "这家饭店既便宜又干净。", pinyin: "Zhè jiā fàndiàn jì piányi yòu gānjìng.", vi: "Nhà hàng này vừa rẻ vừa sạch." },
        { zh: "运动一方面能锻炼身体，另一方面能让人放松。", pinyin: "Yùndòng yì fāngmiàn néng duànliàn shēntǐ, lìng yì fāngmiàn néng ràng rén fàngsōng.", vi: "Vận động một mặt giúp rèn luyện cơ thể, mặt khác giúp con người thư giãn." },
      ],
      exercises: [
        { kind: "choice", prompt: "她既会唱歌，___会跳舞。", options: ["又", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "shouxian-qici", category: "复句 · 承接复句", categoryVi: "Câu phức",
      title: "首先……其次……最后 — trước hết, tiếp theo, cuối cùng", pattern: "首先 A，其次 B，(最后 C)",
      summary: "Liệt kê các bước hoặc luận điểm theo thứ tự; dùng nhiều khi nói và viết đoạn văn.",
      explanation: [
        "首先要复习生词，其次要多练习口语，最后做几套题.",
        "Khẩu ngữ hơn: 先……然后…… (HSK 3).",
      ],
      examples: [
        { zh: "首先，我想感谢大家的帮助。", pinyin: "Shǒuxiān, wǒ xiǎng gǎnxiè dàjiā de bāngzhù.", vi: "Trước hết, tôi muốn cảm ơn sự giúp đỡ của mọi người." },
      ],
      exercises: [
        { kind: "choice", prompt: "首先要选好专业，___要找到好的学习方法。", options: ["其次", "然而", "因此"], answer: 0 },
      ],
    },
    {
      slug: "yitian-bi-yitian", category: "固定格式 · 一 + 量词 + 比 + 一 + 量词", categoryVi: "Cấu trúc cố định",
      title: "一天比一天 — ngày càng…", pattern: "一 + Lượng từ + 比 + 一 + Lượng từ + Adj",
      summary: "Mức độ tăng dần theo từng đơn vị thời gian hoặc từng cá thể.",
      explanation: [
        "天气一天比一天热 = Thời tiết ngày một nóng hơn. 一年比一年好 = năm sau tốt hơn năm trước.",
        "Với người/vật: 一个比一个漂亮 = ai cũng đẹp, người sau đẹp hơn người trước.",
      ],
      examples: [
        { zh: "他的汉语一天比一天好。", pinyin: "Tā de Hànyǔ yì tiān bǐ yì tiān hǎo.", vi: "Tiếng Trung của anh ấy ngày một giỏi hơn." },
      ],
      exercises: [
        { kind: "order", tokens: ["城市", "一年", "比", "一年", "漂亮"], vi: "Thành phố năm sau đẹp hơn năm trước." },
      ],
    },
    {
      slug: "laidejii", category: "短语 · 来得及 / 来不及", categoryVi: "Cụm từ cố định",
      title: "来得及 / 来不及 — kịp / không kịp", pattern: "(还)来得及 + V　·　来不及 + V",
      summary: "Còn đủ thời gian để làm hay không.",
      explanation: [
        "别着急，还来得及 = Đừng vội, vẫn còn kịp. 我来不及吃早饭了 = Tôi không kịp ăn sáng.",
      ],
      examples: [
        { zh: "电影七点开始，现在出发还来得及。", pinyin: "Diànyǐng qī diǎn kāishǐ, xiànzài chūfā hái láidejí.", vi: "Phim 7 giờ bắt đầu, bây giờ xuất phát vẫn còn kịp." },
        { zh: "早上起晚了，来不及吃早饭。", pinyin: "Zǎoshang qǐ wǎn le, láibují chī zǎofàn.", vi: "Sáng dậy muộn, không kịp ăn sáng." },
      ],
      exercises: [
        { kind: "choice", prompt: "只有五分钟了，我们___了，打车吧。", options: ["来得及", "来不及"], answer: 1 },
      ],
    },
    {
      slug: "si-le", category: "句子成分 · 程度补语（死了/厉害）", categoryVi: "Bổ ngữ",
      title: "Adj + 死了 / 得厉害 — … chết đi được", pattern: "Adj/Động từ tâm lý + 死了　·　+ 得厉害",
      summary: "Mức độ cực cao trong khẩu ngữ, thường với cảm giác khó chịu.",
      explanation: [
        "累死了 = mệt chết đi được, 饿死了, 热死了. 疼得厉害 = đau dữ dội.",
        "Cũng dùng với cảm xúc tích cực khi phóng đại: 高兴死了.",
      ],
      examples: [
        { zh: "今天走了两万步，累死了！", pinyin: "Jīntiān zǒule liǎng wàn bù, lèi sǐ le!", vi: "Hôm nay đi hai vạn bước, mệt chết đi được!" },
        { zh: "他牙疼得厉害。", pinyin: "Tā yá téng de lìhai.", vi: "Anh ấy đau răng dữ dội." },
      ],
      exercises: [
        { kind: "choice", prompt: "一天没吃东西，饿___了。", options: ["死", "极", "透"], answer: 0 },
      ],
    },
    {
      slug: "zaiye-bu", category: "固定格式 · 再也不/没……", categoryVi: "Cấu trúc cố định",
      title: "再也不 / 再也没 — không bao giờ … nữa", pattern: "再也不 + V（tương lai）　·　再也没 + V（từ đó đến nay）",
      summary: "Phủ định tuyệt đối từ một thời điểm trở đi.",
      explanation: [
        "我再也不迟到了 = Tôi sẽ không bao giờ đến muộn nữa (hứa).",
        "毕业以后，我再也没见过他 = Từ khi tốt nghiệp, tôi chưa từng gặp lại anh ấy.",
      ],
      examples: [
        { zh: "这家店太贵了，我再也不来了。", pinyin: "Zhè jiā diàn tài guì le, wǒ zài yě bù lái le.", vi: "Cửa hàng này đắt quá, tôi sẽ không bao giờ đến nữa." },
      ],
      exercises: [
        { kind: "choice", prompt: "他去了国外以后，我们再也___联系过。", options: ["没", "不"], answer: 0, explain: "Việc từ đó đến nay chưa xảy ra → 再也没." },
      ],
    },
    {
      slug: "na-laishuo", category: "固定格式 · 拿……来说 / 在……方面", categoryVi: "Cấu trúc cố định",
      title: "拿……来说 / 在……方面 — lấy … làm ví dụ / về mặt …", pattern: "拿 + Ví dụ + 来说，…　·　在 + Lĩnh vực + 方面，…",
      summary: "Đưa ví dụ minh họa và giới hạn phạm vi khi trình bày ý kiến.",
      explanation: [
        "很多人喜欢运动，拿我来说，每天都跑步 = Nhiều người thích vận động, lấy tôi làm ví dụ, ngày nào cũng chạy bộ.",
        "在学习方面，他一直很努力 = Về mặt học tập, cậu ấy luôn chăm chỉ.",
      ],
      examples: [
        { zh: "在工作方面，她给了我很多帮助。", pinyin: "Zài gōngzuò fāngmiàn, tā gěile wǒ hěn duō bāngzhù.", vi: "Về mặt công việc, cô ấy đã giúp tôi rất nhiều." },
      ],
      exercises: [
        { kind: "choice", prompt: "中国菜很有特色，___北京烤鸭来说，非常有名。", options: ["拿", "对", "把"], answer: 0 },
      ],
    },
  ],
};
