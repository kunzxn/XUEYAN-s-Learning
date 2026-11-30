import type { GrammarLevelInfo } from "./types";

export const hsk3: GrammarLevelInfo = {
  level: "3", title: "HSK 3", stage: "Sơ cấp", syllabusCount: 96, textbook: "新HSK教程 3",
  focus: "Sắp xếp và kể sự việc: câu 把, câu 被, bổ ngữ khả năng, các câu phức điều kiện, tăng tiến, liệt kê.",
  points: [
    {
      slug: "cau-chu-ba", category: "特殊句型 · “把”字句", categoryVi: "Câu đặc biệt",
      title: "Câu chữ 把 — xử lý một vật xác định", pattern: "Chủ ngữ + 把 + Tân ngữ + V + Thành phần khác",
      summary: "Đưa tân ngữ lên trước động từ để nói ta đã làm gì với nó và kết quả ra sao.",
      explanation: [
        "我把作业做完了 = Tôi đã làm xong bài tập (bài tập đó). Tân ngữ phải là vật xác định.",
        "Động từ KHÔNG đứng một mình mà phải có kết quả/hướng/nơi chốn đi kèm: 放在桌子上, 写完, 拿出来, 给他.",
        "Phủ định và động từ năng nguyện đặt trước 把: 我没把书带来, 你能把门关上吗？",
      ],
      notes: ["Không dùng 把 với động từ cảm nhận/tồn tại như 喜欢, 知道, 是, 有, 看见."],
      examples: [
        { zh: "请把门关上。", pinyin: "Qǐng bǎ mén guānshang.", vi: "Làm ơn đóng cửa lại." },
        { zh: "他把书放在桌子上了。", pinyin: "Tā bǎ shū fàng zài zhuōzi shang le.", vi: "Anh ấy đặt sách lên bàn rồi." },
        { zh: "我还没把作业写完。", pinyin: "Wǒ hái méi bǎ zuòyè xiěwán.", vi: "Tôi vẫn chưa viết xong bài tập." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "把", "钥匙", "忘", "在", "家里", "了"], vi: "Tôi để quên chìa khóa ở nhà rồi." },
        { kind: "choice", prompt: "我___把手机带来。", options: ["没", "了", "过"], answer: 0, explain: "Phủ định đứng trước 把." },
        { kind: "choice", prompt: "请把这本书___。", options: ["看", "看完", "喜欢"], answer: 1, explain: "Động từ trong câu 把 cần thành phần kết quả đi kèm." },
      ],
    },
    {
      slug: "cau-bi-dong-bei", category: "特殊句型 · 被动句", categoryVi: "Câu đặc biệt",
      title: "Câu bị động với 被", pattern: "Đối tượng + 被 + (Người làm) + V + Thành phần khác",
      summary: "Đối tượng chịu tác động đứng đầu câu; thường mang sắc thái không như ý.",
      explanation: [
        "我的自行车被偷了 = Xe đạp của tôi bị lấy trộm rồi. Người làm có thể lược bỏ.",
        "Giống câu 把, động từ cần thành phần khác đi kèm: 了, bổ ngữ kết quả…",
        "Phủ định đặt trước 被: 我的手机没被偷.",
      ],
      examples: [
        { zh: "蛋糕被弟弟吃完了。", pinyin: "Dàngāo bèi dìdi chīwán le.", vi: "Bánh kem bị em trai ăn hết rồi." },
        { zh: "他被老师批评了。", pinyin: "Tā bèi lǎoshī pīpíng le.", vi: "Cậu ấy bị thầy giáo phê bình." },
      ],
      exercises: [
        { kind: "order", tokens: ["我的", "钱包", "被", "小偷", "偷", "走", "了"], vi: "Ví của tôi bị kẻ trộm lấy mất rồi." },
        { kind: "choice", prompt: "杯子___他打破了。", options: ["把", "被", "给了"], answer: 1 },
      ],
    },
    {
      slug: "bo-ngu-kha-nang", category: "句子成分 · 可能补语", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ khả năng: V 得 / 不 + kết quả", pattern: "V + 得/不 + Bổ ngữ kết quả/xu hướng",
      summary: "Nói có làm được (đạt kết quả) hay không.",
      explanation: [
        "听得懂 = nghe hiểu được, 听不懂 = nghe không hiểu được. 看得见 / 看不见, 回得来 / 回不来.",
        "Dạng phủ định 不 dùng rất phổ biến, tự nhiên hơn 不能 + V.",
        "Câu hỏi: 你听得懂吗？ hoặc 你听得懂听不懂？",
      ],
      examples: [
        { zh: "黑板上的字你看得见吗？", pinyin: "Hēibǎn shang de zì nǐ kàn de jiàn ma?", vi: "Chữ trên bảng bạn nhìn thấy được không?" },
        { zh: "这么多菜，我们吃不完。", pinyin: "Zhème duō cài, wǒmen chī bu wán.", vi: "Nhiều món thế này chúng ta ăn không hết." },
        { zh: "他说得太快，我听不懂。", pinyin: "Tā shuō de tài kuài, wǒ tīng bu dǒng.", vi: "Anh ấy nói nhanh quá, tôi nghe không hiểu." },
      ],
      exercises: [
        { kind: "choice", prompt: "作业太多了，今天写___完。", options: ["得", "不", "没"], answer: 1 },
        { kind: "choice", prompt: "你一个人拿___动吗？", options: ["得", "了", "着"], answer: 0 },
      ],
    },
    {
      slug: "yue-lai-yue", category: "固定格式 · 越……越…… / 越来越", categoryVi: "Cấu trúc cố định",
      title: "越来越 / 越……越…… — càng ngày càng / càng… càng…", pattern: "越来越 + Adj　·　越 + A，越 + B",
      summary: "Mức độ tăng dần theo thời gian hoặc theo một điều kiện khác.",
      explanation: [
        "天气越来越热 = Thời tiết càng ngày càng nóng. Không thêm 很 sau 越来越.",
        "他越说越高兴 = Anh ấy càng nói càng vui. 越学越有意思.",
      ],
      examples: [
        { zh: "你的汉语越来越好了。", pinyin: "Nǐ de Hànyǔ yuè lái yuè hǎo le.", vi: "Tiếng Trung của bạn ngày càng giỏi." },
        { zh: "雨越下越大。", pinyin: "Yǔ yuè xià yuè dà.", vi: "Mưa càng lúc càng to." },
      ],
      exercises: [
        { kind: "choice", prompt: "孩子越来越___了。", options: ["很高", "高", "非常高"], answer: 1 },
        { kind: "order", tokens: ["这本书", "我", "越", "看", "越", "喜欢"], vi: "Quyển sách này tôi càng đọc càng thích." },
      ],
    },
    {
      slug: "budan-erqie", category: "复句 · 递进复句", categoryVi: "Câu phức",
      title: "不但……而且…… — không những… mà còn…", pattern: "不但 + A，而且 + B",
      summary: "Vế sau nâng mức độ lên so với vế trước.",
      explanation: [
        "她不但漂亮，而且很聪明 = Cô ấy không những xinh mà còn thông minh.",
        "Hai vế cùng chủ ngữ: 不但 đứng SAU chủ ngữ. Khác chủ ngữ: 不但 đứng TRƯỚC chủ ngữ — 不但我会，而且他也会.",
      ],
      examples: [
        { zh: "这家饭店不但便宜，而且好吃。", pinyin: "Zhè jiā fàndiàn búdàn piányi, érqiě hǎochī.", vi: "Nhà hàng này không những rẻ mà còn ngon." },
        { zh: "他不但会说汉语，而且会写汉字。", pinyin: "Tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì.", vi: "Anh ấy không những nói được tiếng Trung mà còn viết được chữ Hán." },
      ],
      exercises: [
        { kind: "choice", prompt: "这个房间不但大，___很干净。", options: ["但是", "而且", "所以"], answer: 1 },
        { kind: "order", tokens: ["他", "不但", "是", "我的老师", "而且", "是", "我的朋友"], vi: "Ông ấy không chỉ là thầy tôi mà còn là bạn tôi." },
      ],
    },
    {
      slug: "ruguo-jiu", category: "复句 · 假设复句", categoryVi: "Câu phức",
      title: "如果……就…… / ……的话 — nếu… thì…", pattern: "如果 + Giả thiết，(Chủ ngữ) + 就 + Kết quả",
      summary: "Nêu giả thiết và kết quả.",
      explanation: [
        "如果明天下雨，我们就不去了 = Nếu mai mưa thì chúng ta không đi nữa.",
        "的话 đặt cuối vế giả thiết, dùng một mình hoặc kèm 如果: 如果你忙的话, 你忙的话.",
        "就 đứng sau chủ ngữ của vế sau: 我们就不去, không nói “就我们不去”.",
      ],
      examples: [
        { zh: "如果你有时间，就来我家玩吧。", pinyin: "Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wán ba.", vi: "Nếu bạn rảnh thì đến nhà tôi chơi nhé." },
        { zh: "太贵的话，我就不买了。", pinyin: "Tài guì de huà, wǒ jiù bù mǎi le.", vi: "Nếu đắt quá thì tôi không mua nữa." },
      ],
      exercises: [
        { kind: "choice", prompt: "如果你不舒服，___回家休息吧。", options: ["才", "就", "都"], answer: 1 },
        { kind: "order", tokens: ["如果", "明天", "不下雨", "我们", "就", "去", "爬山"], vi: "Nếu mai không mưa thì chúng ta đi leo núi.", alts: [["明天", "如果", "不下雨", "我们", "就", "去", "爬山"]] },
      ],
    },
    {
      slug: "zhiyao-zhiyou", category: "复句 · 条件复句", categoryVi: "Câu phức",
      title: "只要……就…… và 只有……才……", pattern: "只要 + Đk đủ，就 + KQ　·　只有 + Đk duy nhất，才 + KQ",
      summary: "只要: chỉ cần có điều kiện này là đủ. 只有: phải có điều kiện này mới được.",
      explanation: [
        "只要你努力，就能学好 = Chỉ cần bạn cố gắng là sẽ học tốt (điều kiện đủ, dễ đạt).",
        "只有多练习，才能说得流利 = Chỉ có luyện nhiều mới nói lưu loát được (điều kiện bắt buộc).",
        "Nhớ cặp đôi: 只要 ↔ 就, 只有 ↔ 才. Không trộn lẫn.",
      ],
      examples: [
        { zh: "只要天气好，我们就去公园。", pinyin: "Zhǐyào tiānqì hǎo, wǒmen jiù qù gōngyuán.", vi: "Chỉ cần trời đẹp là chúng ta đi công viên." },
        { zh: "只有他来，这个问题才能解决。", pinyin: "Zhǐyǒu tā lái, zhège wèntí cái néng jiějué.", vi: "Chỉ khi anh ấy đến thì vấn đề này mới giải quyết được." },
      ],
      exercises: [
        { kind: "choice", prompt: "只有努力学习，___能考上大学。", options: ["就", "才", "也"], answer: 1 },
        { kind: "choice", prompt: "只要你喜欢，___送给你。", options: ["就", "才"], answer: 0 },
      ],
    },
    {
      slug: "chule-yiwai", category: "固定格式 · 除了……以外", categoryVi: "Cấu trúc cố định",
      title: "除了……以外，还/也/都…… — ngoài… ra", pattern: "除了 A (以外)，还/也 + … (bao gồm)　·　…都 + … (loại trừ)",
      summary: "Đi với 还/也: thêm vào. Đi với 都: trừ A ra.",
      explanation: [
        "除了英语以外，我还会说汉语 = Ngoài tiếng Anh, tôi còn nói được tiếng Trung (cộng thêm).",
        "除了他以外，大家都来了 = Trừ anh ấy ra, mọi người đều đến (loại trừ).",
      ],
      examples: [
        { zh: "除了苹果，我还买了香蕉。", pinyin: "Chúle píngguǒ, wǒ hái mǎile xiāngjiāo.", vi: "Ngoài táo, tôi còn mua chuối." },
        { zh: "除了星期天以外，他每天都上班。", pinyin: "Chúle xīngqītiān yǐwài, tā měi tiān dōu shàng bān.", vi: "Trừ Chủ nhật ra, ngày nào anh ấy cũng đi làm." },
      ],
      exercises: [
        { kind: "choice", prompt: "除了小王以外，我们___去过上海。", options: ["还", "都"], answer: 1, explain: "Ý “trừ Tiểu Vương ra” → 都." },
        { kind: "choice", prompt: "除了游泳，他___喜欢打篮球。", options: ["都", "还"], answer: 1 },
      ],
    },
    {
      slug: "xian-ranhou", category: "复句 · 承接复句", categoryVi: "Câu phức",
      title: "先……然后/再…… — trước… sau đó…", pattern: "先 + V1，然后/再 + V2",
      summary: "Liệt kê các bước theo thứ tự.",
      explanation: [
        "先洗手，然后吃饭 = Rửa tay trước, sau đó ăn cơm.",
        "再 dùng cho việc chưa xảy ra: 我先做作业再看电视. Việc đã xảy ra dùng 然后 hoặc 又.",
      ],
      examples: [
        { zh: "我们先去买票，然后去吃饭。", pinyin: "Wǒmen xiān qù mǎi piào, ránhòu qù chī fàn.", vi: "Chúng ta đi mua vé trước, rồi đi ăn." },
        { zh: "你先想一想再回答。", pinyin: "Nǐ xiān xiǎng yi xiǎng zài huídá.", vi: "Bạn nghĩ trước một chút rồi hãy trả lời." },
      ],
      exercises: [
        { kind: "order", tokens: ["先", "洗澡", "然后", "睡觉"], vi: "Tắm trước rồi đi ngủ." },
        { kind: "choice", prompt: "你先吃饭，___做作业。", options: ["再", "又", "才"], answer: 0 },
      ],
    },
    {
      slug: "bo-ngu-muc-do", category: "句子成分 · 程度补语", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ mức độ: 极了, 得很, 坏了", pattern: "Adj + 极了　·　Adj + 得很　·　Adj/V + 坏了",
      summary: "Nhấn mạnh mức độ rất cao, thường dùng trong khẩu ngữ.",
      explanation: [
        "好极了 = tuyệt vời. 冷得很 = lạnh lắm. 累坏了 / 饿坏了 = mệt / đói lả.",
        "坏了 thường đi với cảm giác khó chịu: 急坏了, 气坏了.",
      ],
      examples: [
        { zh: "这个消息好极了！", pinyin: "Zhège xiāoxi hǎo jí le!", vi: "Tin này tuyệt vời quá!" },
        { zh: "走了一天，我累坏了。", pinyin: "Zǒule yì tiān, wǒ lèi huài le.", vi: "Đi bộ cả ngày, tôi mệt lả." },
      ],
      exercises: [
        { kind: "choice", prompt: "听到这个消息，她高兴___了。", options: ["极", "很", "非常"], answer: 0 },
        { kind: "choice", prompt: "一天没吃饭，我饿___了。", options: ["好", "坏", "完"], answer: 1 },
      ],
    },
    {
      slug: "gen-yiyang", category: "特殊句型 · 比较句（等同）", categoryVi: "Câu so sánh",
      title: "A 跟 B 一样 — A giống B", pattern: "A + 跟/和 + B + 一样 (+ Adj)",
      summary: "So sánh ngang bằng.",
      explanation: [
        "我的手机跟你的一样 = Điện thoại của tôi giống của bạn. 他跟我一样高 = Anh ấy cao bằng tôi.",
        "Phủ định: A 跟 B 不一样.",
      ],
      examples: [
        { zh: "今天跟昨天一样热。", pinyin: "Jīntiān gēn zuótiān yíyàng rè.", vi: "Hôm nay nóng như hôm qua." },
        { zh: "我的想法跟你不一样。", pinyin: "Wǒ de xiǎngfǎ gēn nǐ bù yíyàng.", vi: "Suy nghĩ của tôi khác bạn." },
      ],
      exercises: [
        { kind: "order", tokens: ["妹妹", "跟", "我", "一样", "高"], vi: "Em gái cao bằng tôi." },
        { kind: "choice", prompt: "这两件衣服的颜色___一样。", options: ["没", "不", "别"], answer: 1 },
      ],
    },
    {
      slug: "yibian-yibian", category: "复句 · 并列复句", categoryVi: "Câu phức",
      title: "一边……一边…… — vừa… vừa…", pattern: "Chủ ngữ + 一边 + V1，一边 + V2",
      summary: "Hai hành động diễn ra cùng lúc.",
      explanation: [
        "他一边吃饭，一边看手机 = Anh ấy vừa ăn cơm vừa xem điện thoại. Dùng với động từ, không dùng với tính từ.",
        "Với tính từ dùng 又……又……: 又便宜又好.",
      ],
      examples: [
        { zh: "我喜欢一边听音乐，一边跑步。", pinyin: "Wǒ xǐhuan yìbiān tīng yīnyuè, yìbiān pǎo bù.", vi: "Tôi thích vừa nghe nhạc vừa chạy bộ." },
        { zh: "这个苹果又大又甜。", pinyin: "Zhège píngguǒ yòu dà yòu tián.", vi: "Quả táo này vừa to vừa ngọt." },
      ],
      exercises: [
        { kind: "choice", prompt: "这家店的菜___便宜___好吃。", options: ["一边…一边", "又…又"], answer: 1, explain: "Tính từ → 又……又……." },
        { kind: "order", tokens: ["她", "一边", "唱歌", "一边", "跳舞"], vi: "Cô ấy vừa hát vừa nhảy." },
      ],
    },
    {
      slug: "dui-laishuo", category: "固定格式 · 对……来说", categoryVi: "Cấu trúc cố định",
      title: "对……来说 — đối với…", pattern: "对 + Người/Vật + 来说，…",
      summary: "Nêu góc nhìn của một người hay một nhóm.",
      explanation: [
        "对我来说，汉字很难 = Đối với tôi, chữ Hán rất khó.",
        "Khác 对 (giới từ đối tượng): 他对我很好 = Anh ấy đối xử tốt với tôi.",
      ],
      examples: [
        { zh: "对学生来说，考试很重要。", pinyin: "Duì xuésheng lái shuō, kǎoshì hěn zhòngyào.", vi: "Đối với học sinh, thi cử rất quan trọng." },
        { zh: "对我来说，这不是问题。", pinyin: "Duì wǒ lái shuō, zhè bú shì wèntí.", vi: "Đối với tôi, đây không phải vấn đề." },
      ],
      exercises: [
        { kind: "order", tokens: ["对", "我", "来说", "健康", "最", "重要"], vi: "Đối với tôi, sức khỏe là quan trọng nhất.", alts: [["健康", "对", "我", "来说", "最", "重要"]] },
      ],
    },
    {
      slug: "yidianr-ye-bu", category: "固定格式 · 一点儿也不", categoryVi: "Cấu trúc cố định",
      title: "一点儿也不 / 一……也不 — chẳng… chút nào", pattern: "一点儿 + 也/都 + 不/没 + Adj/V",
      summary: "Phủ định hoàn toàn, nhấn mạnh.",
      explanation: [
        "这个菜一点儿也不辣 = Món này chẳng cay chút nào.",
        "Với danh từ: 一 + lượng từ + danh từ + 也不/没: 我一个人也不认识 = Tôi không quen một ai cả.",
      ],
      examples: [
        { zh: "我一点儿也不累。", pinyin: "Wǒ yìdiǎnr yě bú lèi.", vi: "Tôi chẳng mệt chút nào." },
        { zh: "他一口水也没喝。", pinyin: "Tā yì kǒu shuǐ yě méi hē.", vi: "Anh ấy không uống một ngụm nước nào." },
      ],
      exercises: [
        { kind: "choice", prompt: "这个电影一点儿___不好看。", options: ["很", "也", "就"], answer: 1 },
        { kind: "order", tokens: ["今天", "一点儿", "也", "不", "冷"], vi: "Hôm nay chẳng lạnh chút nào." },
      ],
    },
    {
      slug: "cai-jiu", category: "副词 · 才 / 就（时间）", categoryVi: "Phó từ",
      title: "才 và 就 — muộn/khó hay sớm/dễ", pattern: "Thời gian/Điều kiện + 就 + V (+ 了)　·　Thời gian/Điều kiện + 才 + V",
      summary: "就: sớm, nhanh, dễ hơn mong đợi. 才: muộn, chậm, khó hơn mong đợi.",
      explanation: [
        "他七点就来了 = Anh ấy 7 giờ đã đến rồi (sớm). 他十点才来 = Mãi 10 giờ anh ấy mới đến (muộn).",
        "Câu với 才 thường KHÔNG có 了 ở cuối; câu với 就 thường có 了.",
      ],
      examples: [
        { zh: "我昨天十二点才睡觉。", pinyin: "Wǒ zuótiān shí'èr diǎn cái shuì jiào.", vi: "Hôm qua mười hai giờ tôi mới đi ngủ." },
        { zh: "他学了一个月就会说了。", pinyin: "Tā xuéle yí ge yuè jiù huì shuō le.", vi: "Anh ấy học một tháng là đã nói được rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "飞机晚了，我们十一点___到北京。", options: ["就", "才"], answer: 1 },
        { kind: "choice", prompt: "他早上六点___起床了。", options: ["就", "才"], answer: 0 },
      ],
    },
    {
      slug: "huozhe-haishi", category: "连词 · 或者 / 还是", categoryVi: "Liên từ",
      title: "或者 và 还是 — đều là “hoặc/hay”", pattern: "Câu trần thuật: A 或者 B　·　Câu hỏi: A 还是 B？",
      summary: "或者 dùng trong câu kể; 还是 dùng trong câu hỏi lựa chọn.",
      explanation: [
        "我们明天或者后天去 = Chúng ta đi ngày mai hoặc ngày kia (kể).",
        "你明天去还是后天去？ = Bạn đi ngày mai hay ngày kia? (hỏi).",
        "Sau 不知道/想一想 (câu hỏi gián tiếp) vẫn dùng 还是: 我不知道他去还是不去.",
      ],
      examples: [
        { zh: "周末我常常看书或者看电影。", pinyin: "Zhōumò wǒ chángcháng kàn shū huòzhě kàn diànyǐng.", vi: "Cuối tuần tôi thường đọc sách hoặc xem phim." },
        { zh: "你喜欢春天还是秋天？", pinyin: "Nǐ xǐhuan chūntiān háishi qiūtiān?", vi: "Bạn thích mùa xuân hay mùa thu?" },
      ],
      exercises: [
        { kind: "choice", prompt: "你可以坐地铁___坐公共汽车去。", options: ["或者", "还是"], answer: 0 },
        { kind: "choice", prompt: "你要咖啡___茶？", options: ["或者", "还是"], answer: 1 },
      ],
    },
    {
      slug: "bushi-ma", category: "句类 · 反问句（不是……吗）", categoryVi: "Câu hỏi tu từ",
      title: "不是……吗？ — chẳng phải… sao?", pattern: "不是 + … + 吗？",
      summary: "Câu hỏi tu từ để nhắc lại điều cả hai đều biết, kèm ý ngạc nhiên hoặc trách nhẹ.",
      explanation: [
        "你不是说今天不来吗？ = Chẳng phải bạn nói hôm nay không đến sao? (thế mà lại đến).",
        "Ý thật là khẳng định: 这不是你的书吗？ = Đây chính là sách của bạn mà.",
      ],
      examples: [
        { zh: "你不是去过上海吗？", pinyin: "Nǐ bú shì qùguo Shànghǎi ma?", vi: "Chẳng phải bạn từng đến Thượng Hải rồi sao?" },
        { zh: "这不是很简单吗？", pinyin: "Zhè bú shì hěn jiǎndān ma?", vi: "Cái này chẳng phải rất đơn giản sao?" },
      ],
      exercises: [
        { kind: "order", tokens: ["你", "不是", "喜欢", "喝", "咖啡", "吗"], vi: "Chẳng phải bạn thích uống cà phê sao?" },
      ],
    },
    {
      slug: "xu-huong-mo-rong", category: "句子成分 · 趋向补语（引申用法）", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ xu hướng mở rộng: 起来, 下去, 出来", pattern: "V/Adj + 起来 / 下去 / 出来",
      summary: "Không còn chỉ hướng di chuyển mà mang nghĩa trừu tượng.",
      explanation: [
        "起来: bắt đầu và tiếp diễn (笑起来, 冷起来了), hoặc đánh giá (看起来很好吃).",
        "下去: tiếp tục làm (说下去, 坚持下去). 出来: nhận ra, làm ra (听出来, 想出来).",
      ],
      examples: [
        { zh: "听了这个消息，大家都笑起来了。", pinyin: "Tīngle zhège xiāoxi, dàjiā dōu xiào qilai le.", vi: "Nghe tin này, mọi người đều bật cười." },
        { zh: "你说得很好，请说下去。", pinyin: "Nǐ shuō de hěn hǎo, qǐng shuō xiaqu.", vi: "Bạn nói hay lắm, mời nói tiếp." },
        { zh: "我听出来了，是小王的声音。", pinyin: "Wǒ tīng chulai le, shì Xiǎo Wáng de shēngyīn.", vi: "Tôi nghe ra rồi, là giọng của Tiểu Vương." },
      ],
      exercises: [
        { kind: "choice", prompt: "这个蛋糕看___很好吃。", options: ["起来", "下去", "出来"], answer: 0 },
        { kind: "choice", prompt: "学汉语不容易，但是我要学___。", options: ["起来", "下去", "出来"], answer: 1 },
      ],
    },
    {
      slug: "ket-qua-dao-zhu", category: "句子成分 · 结果补语（到/住/上/走）", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ kết quả: 到, 住, 上, 走", pattern: "V + 到/住/上/走 (+ 了)",
      summary: "Thêm các kết quả hay gặp: đạt được, giữ chặt, khép lại/thêm vào, rời đi.",
      explanation: [
        "到: đạt mục đích — 找到了 (tìm thấy rồi), 买到票了. 住: cố định lại — 记住 (nhớ kỹ), 站住 (đứng lại).",
        "上: khép/đóng hoặc gắn vào — 关上门, 写上名字. 走: mang đi, rời khỏi — 拿走, 借走.",
      ],
      examples: [
        { zh: "我终于找到我的手机了。", pinyin: "Wǒ zhōngyú zhǎodào wǒ de shǒujī le.", vi: "Cuối cùng tôi cũng tìm thấy điện thoại rồi." },
        { zh: "请记住这个电话号码。", pinyin: "Qǐng jìzhù zhège diànhuà hàomǎ.", vi: "Xin hãy nhớ kỹ số điện thoại này." },
      ],
      exercises: [
        { kind: "choice", prompt: "出门的时候，请关___门。", options: ["到", "上", "走"], answer: 1 },
        { kind: "choice", prompt: "我的书被同学借___了。", options: ["住", "走", "上"], answer: 1 },
      ],
    },
    {
      slug: "v-zhe-v", category: "特殊句型 · 连动句（V着V）", categoryVi: "Câu đặc biệt",
      title: "V1 着 V2 — làm việc này trong trạng thái kia", pattern: "Chủ ngữ + V1 + 着 + V2",
      summary: "V1 着 diễn tả tư thế/cách thức đi kèm hành động chính V2.",
      explanation: [
        "他笑着说 = Anh ấy vừa cười vừa nói. 我们走着去吧 = Chúng ta đi bộ đến đó đi.",
        "坐着看书 = ngồi đọc sách, 站着吃饭 = đứng ăn cơm.",
      ],
      examples: [
        { zh: "老师笑着对我们说：“欢迎！”", pinyin: "Lǎoshī xiàozhe duì wǒmen shuō: “Huānyíng!”", vi: "Thầy giáo mỉm cười nói với chúng tôi: “Chào mừng!”" },
        { zh: "学校不远，我们走着去吧。", pinyin: "Xuéxiào bù yuǎn, wǒmen zǒuzhe qù ba.", vi: "Trường không xa, chúng ta đi bộ đến đi." },
      ],
      exercises: [
        { kind: "order", tokens: ["他", "喜欢", "躺", "着", "看", "手机"], vi: "Anh ấy thích nằm xem điện thoại." },
      ],
    },
    {
      slug: "nghi-van-phiem-chi", category: "代词 · 疑问代词的任指用法", categoryVi: "Đại từ",
      title: "谁都 / 什么都 / 哪儿都 — ai cũng, gì cũng", pattern: "Từ để hỏi + 都/也 + (不/没) + V",
      summary: "Từ để hỏi đi với 都/也 không còn là câu hỏi mà mang nghĩa “bất kỳ”.",
      explanation: [
        "谁都知道 = Ai cũng biết. 我什么都不想吃 = Tôi không muốn ăn gì cả. 哪儿都没去 = Chẳng đi đâu cả.",
        "Từ để hỏi phải đứng TRƯỚC 都/也.",
      ],
      examples: [
        { zh: "这件事谁都不知道。", pinyin: "Zhè jiàn shì shéi dōu bù zhīdào.", vi: "Chuyện này không ai biết cả." },
        { zh: "周末我哪儿也没去。", pinyin: "Zhōumò wǒ nǎr yě méi qù.", vi: "Cuối tuần tôi chẳng đi đâu cả." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "什么", "都", "不", "想", "吃"], vi: "Tôi chẳng muốn ăn gì cả." },
        { kind: "choice", prompt: "他很有名，___都认识他。", options: ["谁", "什么", "哪儿"], answer: 0 },
      ],
    },
  ],
};
