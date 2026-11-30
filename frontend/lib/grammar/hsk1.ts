import type { GrammarLevelInfo } from "./types";

export const hsk1: GrammarLevelInfo = {
  level: "1", title: "HSK 1", stage: "Sơ cấp", syllabusCount: 70, textbook: "新HSK教程 1",
  focus: "Giới thiệu bản thân, hỏi đáp thông tin cơ bản: câu chữ 是, chữ 有, câu hỏi, phủ định và lượng từ.",
  points: [
    {
      slug: "cau-chu-shi", category: "特殊句型 · “是”字句", categoryVi: "Câu đặc biệt",
      title: "Câu chữ 是 — “A là B”", pattern: "A + 是 + B",
      summary: "Nối hai danh từ để nói A là ai, là cái gì.",
      explanation: [
        "是 (shì) nối chủ ngữ với một danh từ, giống “là” trong tiếng Việt: 我是学生 = Tôi là học sinh.",
        "Phủ định đặt 不 trước 是: 不是 (bú shì). Không dùng 没 với 是.",
      ],
      notes: ["Không dùng 是 trước tính từ: nói 他很高 chứ không nói “他是高”."],
      examples: [
        { zh: "我是学生。", pinyin: "Wǒ shì xuésheng.", vi: "Tôi là học sinh." },
        { zh: "她是我妈妈。", pinyin: "Tā shì wǒ māma.", vi: "Bà ấy là mẹ tôi." },
        { zh: "他不是老师。", pinyin: "Tā bú shì lǎoshī.", vi: "Anh ấy không phải là giáo viên." },
      ],
      exercises: [
        { kind: "choice", prompt: "我___中国人。", options: ["是", "有", "很"], answer: 0 },
        { kind: "choice", prompt: "他___是医生。", options: ["没", "不", "很"], answer: 1, explain: "Phủ định của 是 luôn là 不是." },
        { kind: "order", tokens: ["我", "不是", "老师"], vi: "Tôi không phải là giáo viên." },
      ],
    },
    {
      slug: "cau-chu-you", category: "特殊句型 · “有”字句", categoryVi: "Câu đặc biệt",
      title: "Câu chữ 有 — “có”", pattern: "A + 有 + B　/　A + 没有 + B",
      summary: "Nói ai đó sở hữu cái gì; phủ định là 没有.",
      explanation: [
        "有 (yǒu) = có. 我有一个哥哥 = Tôi có một người anh trai.",
        "Phủ định của 有 luôn là 没有 (méi yǒu), không bao giờ là “不有”.",
      ],
      examples: [
        { zh: "我有一本书。", pinyin: "Wǒ yǒu yì běn shū.", vi: "Tôi có một quyển sách." },
        { zh: "他没有钱。", pinyin: "Tā méiyǒu qián.", vi: "Anh ấy không có tiền." },
        { zh: "你有中国朋友吗？", pinyin: "Nǐ yǒu Zhōngguó péngyou ma?", vi: "Bạn có bạn người Trung Quốc không?" },
      ],
      exercises: [
        { kind: "choice", prompt: "我___有猫。", options: ["不", "没", "是"], answer: 1, explain: "有 chỉ đi với 没 để phủ định." },
        { kind: "order", tokens: ["她", "有", "两个", "孩子"], vi: "Cô ấy có hai đứa con." },
      ],
    },
    {
      slug: "phu-dinh-bu-mei", category: "副词 · 否定副词", categoryVi: "Phó từ phủ định",
      title: "Phủ định với 不 và 没", pattern: "不 + V/Adj　·　没(有) + V",
      summary: "不 phủ định ý muốn, thói quen, hiện tại/tương lai; 没 phủ định việc đã xảy ra.",
      explanation: [
        "不 (bù): không muốn, không thường làm, hoặc sẽ không làm. 我不喝咖啡 = Tôi không uống cà phê (thói quen).",
        "没 / 没有 (méi / méiyǒu): việc chưa / đã không xảy ra. 我没喝咖啡 = Tôi (đã) không uống cà phê.",
        "Tính từ dùng 不: 不忙, 不好. 不 đọc thành bú khi đứng trước thanh 4: 不是 bú shì, 不去 bú qù.",
      ],
      examples: [
        { zh: "我明天不去学校。", pinyin: "Wǒ míngtiān bú qù xuéxiào.", vi: "Ngày mai tôi không đến trường." },
        { zh: "昨天他没来。", pinyin: "Zuótiān tā méi lái.", vi: "Hôm qua anh ấy không đến." },
        { zh: "今天不冷。", pinyin: "Jīntiān bù lěng.", vi: "Hôm nay không lạnh." },
      ],
      exercises: [
        { kind: "choice", prompt: "昨天我___看电视。", options: ["不", "没"], answer: 1, explain: "“Hôm qua” là việc đã qua → 没." },
        { kind: "choice", prompt: "我___喜欢喝茶。", options: ["不", "没"], answer: 0, explain: "Sở thích (喜欢) phủ định bằng 不." },
        { kind: "choice", prompt: "他今天很___忙。", options: ["没", "不"], answer: 1 },
      ],
    },
    {
      slug: "cau-hoi-ma", category: "句类 · 疑问句（是非问句）", categoryVi: "Câu hỏi",
      title: "Câu hỏi có/không với 吗", pattern: "Câu trần thuật + 吗？",
      summary: "Thêm 吗 vào cuối câu để biến thành câu hỏi có/không.",
      explanation: [
        "Giữ nguyên trật tự câu, chỉ thêm 吗 (ma) ở cuối: 你是老师 → 你是老师吗？",
        "Trả lời bằng cách lặp lại động từ/tính từ: 是 / 不是, 有 / 没有, 好 / 不好.",
      ],
      notes: ["Câu đã có từ để hỏi (什么, 谁, 哪儿…) thì không thêm 吗."],
      examples: [
        { zh: "你是中国人吗？", pinyin: "Nǐ shì Zhōngguó rén ma?", vi: "Bạn là người Trung Quốc phải không?" },
        { zh: "你喝茶吗？", pinyin: "Nǐ hē chá ma?", vi: "Bạn uống trà không?" },
        { zh: "他忙吗？——他很忙。", pinyin: "Tā máng ma? — Tā hěn máng.", vi: "Anh ấy bận không? — Anh ấy rất bận." },
      ],
      exercises: [
        { kind: "choice", prompt: "你有哥哥___？", options: ["吗", "呢", "的"], answer: 0 },
        { kind: "choice", prompt: "你叫什么名字___？", options: ["吗", "（không cần thêm）"], answer: 1, explain: "Đã có 什么 nên không thêm 吗." },
        { kind: "order", tokens: ["你", "是", "学生", "吗"], vi: "Bạn là học sinh phải không?" },
      ],
    },
    {
      slug: "dai-tu-nghi-van", category: "代词 · 疑问代词 / 特指问句", categoryVi: "Câu hỏi",
      title: "Từ để hỏi: 什么, 谁, 哪儿, 几, 多少", pattern: "Từ để hỏi đứng đúng vị trí của câu trả lời",
      summary: "Trong tiếng Trung, từ để hỏi không chuyển lên đầu câu.",
      explanation: [
        "Đặt từ để hỏi vào chỗ của thông tin cần hỏi: 你去哪儿？→ 我去学校。",
        "几 (jǐ) hỏi số lượng nhỏ (thường dưới 10) và cần lượng từ: 几个人？ 多少 (duōshao) hỏi số lớn hoặc chưa biết, thường không cần lượng từ: 多少钱？",
        "谁 (shéi) = ai, 什么 (shénme) = cái gì, 哪儿 (nǎr) = ở đâu, 怎么 (zěnme) = thế nào/làm sao.",
      ],
      examples: [
        { zh: "这是什么？", pinyin: "Zhè shì shénme?", vi: "Đây là cái gì?" },
        { zh: "他是谁？", pinyin: "Tā shì shéi?", vi: "Anh ấy là ai?" },
        { zh: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?" },
        { zh: "这个多少钱？", pinyin: "Zhège duōshao qián?", vi: "Cái này bao nhiêu tiền?" },
      ],
      exercises: [
        { kind: "choice", prompt: "你去___？——我去商店。", options: ["哪儿", "谁", "几"], answer: 0 },
        { kind: "choice", prompt: "你有___个弟弟？", options: ["多少", "几", "什么"], answer: 1, explain: "Số lượng nhỏ, có lượng từ 个 → 几." },
        { kind: "order", tokens: ["你", "叫", "什么", "名字"], vi: "Bạn tên là gì?" },
      ],
    },
    {
      slug: "cau-hoi-chinh-phan", category: "句类 · 疑问句（正反问句）", categoryVi: "Câu hỏi",
      title: "Câu hỏi chính phản: V 不 V", pattern: "V/Adj + 不 + V/Adj？",
      summary: "Ghép dạng khẳng định và phủ định để hỏi, không cần 吗.",
      explanation: [
        "你去不去？ = 你去吗？ Với 有 dùng 有没有: 你有没有时间？",
        "Không thêm 吗 vào câu chính phản. 不 ở giữa thường đọc nhẹ: qù bu qù.",
      ],
      examples: [
        { zh: "你是不是老师？", pinyin: "Nǐ shì bu shì lǎoshī?", vi: "Bạn có phải giáo viên không?" },
        { zh: "明天你忙不忙？", pinyin: "Míngtiān nǐ máng bu máng?", vi: "Ngày mai bạn có bận không?" },
        { zh: "你有没有中文书？", pinyin: "Nǐ yǒu méiyǒu Zhōngwén shū?", vi: "Bạn có sách tiếng Trung không?" },
      ],
      exercises: [
        { kind: "choice", prompt: "你喝不喝咖啡___？", options: ["吗", "（không cần thêm）"], answer: 1 },
        { kind: "choice", prompt: "你有___有时间？", options: ["不", "没"], answer: 1, explain: "有 → 有没有." },
        { kind: "order", tokens: ["你", "去", "不", "去", "北京"], vi: "Bạn có đi Bắc Kinh không?" },
      ],
    },
    {
      slug: "tro-tu-de", category: "助词 · 结构助词“的”", categoryVi: "Trợ từ",
      title: "的 — sở hữu và định ngữ", pattern: "Định ngữ + 的 + Danh từ",
      summary: "的 nối phần bổ nghĩa với danh từ, trật tự ngược với tiếng Việt.",
      explanation: [
        "Phần bổ nghĩa đứng TRƯỚC danh từ: 我的书 = sách của tôi, 漂亮的衣服 = quần áo đẹp.",
        "Với người thân hoặc tổ chức gần gũi có thể bỏ 的: 我妈妈, 我们学校.",
      ],
      examples: [
        { zh: "这是我的手机。", pinyin: "Zhè shì wǒ de shǒujī.", vi: "Đây là điện thoại của tôi." },
        { zh: "他是我朋友。", pinyin: "Tā shì wǒ péngyou.", vi: "Anh ấy là bạn tôi." },
        { zh: "老师的名字很好听。", pinyin: "Lǎoshī de míngzi hěn hǎotīng.", vi: "Tên của cô giáo rất hay." },
      ],
      exercises: [
        { kind: "order", tokens: ["这", "是", "老师", "的", "书"], vi: "Đây là sách của thầy giáo." },
        { kind: "choice", prompt: "那是谁___杯子？", options: ["的", "了", "吗"], answer: 0 },
      ],
    },
    {
      slug: "luong-tu", category: "量词 · 名量词 / 数量短语", categoryVi: "Lượng từ",
      title: "Số + lượng từ + danh từ", pattern: "Số / 这 / 那 / 几 + Lượng từ + Danh từ",
      summary: "Giữa số đếm và danh từ phải có lượng từ, giống “cái, con, quyển” trong tiếng Việt.",
      explanation: [
        "个 (gè) dùng chung nhiều nhất; 本 (běn) cho sách, 口 (kǒu) cho số người trong nhà, 杯 (bēi) cho cốc/ly, 块 (kuài) cho tiền tệ.",
        "Đếm “hai” trước lượng từ dùng 两 (liǎng), không dùng 二: 两个人.",
        "这/那 + lượng từ: 这个, 那本 = cái này, quyển kia.",
      ],
      examples: [
        { zh: "我买了三本书。", pinyin: "Wǒ mǎile sān běn shū.", vi: "Tôi đã mua ba quyển sách." },
        { zh: "我要一杯水。", pinyin: "Wǒ yào yì bēi shuǐ.", vi: "Tôi muốn một cốc nước." },
        { zh: "我家有四口人。", pinyin: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người." },
      ],
      exercises: [
        { kind: "choice", prompt: "我有___个姐姐。", options: ["二", "两"], answer: 1 },
        { kind: "choice", prompt: "桌子上有一___书。", options: ["个", "本", "口"], answer: 1 },
        { kind: "order", tokens: ["我", "想", "喝", "一杯", "茶"], vi: "Tôi muốn uống một tách trà." },
      ],
    },
    {
      slug: "gioi-tu-zai", category: "介词 · 引出处所", categoryVi: "Giới từ",
      title: "在 + nơi chốn + động từ", pattern: "Chủ ngữ + 在 + Nơi chốn + Động từ",
      summary: "Nơi diễn ra hành động đứng TRƯỚC động từ.",
      explanation: [
        "Tiếng Việt nói “Tôi ăn cơm ở nhà”, tiếng Trung nói 我在家吃饭 (Tôi ở nhà ăn cơm).",
        "在 cũng có thể làm động từ chính: 他在学校 = Anh ấy ở trường.",
      ],
      examples: [
        { zh: "我在家吃饭。", pinyin: "Wǒ zài jiā chī fàn.", vi: "Tôi ăn cơm ở nhà." },
        { zh: "他在医院工作。", pinyin: "Tā zài yīyuàn gōngzuò.", vi: "Anh ấy làm việc ở bệnh viện." },
        { zh: "你在哪儿？", pinyin: "Nǐ zài nǎr?", vi: "Bạn đang ở đâu?" },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "在", "学校", "学习", "汉语"], vi: "Tôi học tiếng Trung ở trường." },
        { kind: "order", tokens: ["她", "在", "商店", "买", "东西"], vi: "Cô ấy mua đồ ở cửa hàng." },
      ],
    },
    {
      slug: "le-hoan-thanh", category: "动态助词 · 了¹（实现）", categoryVi: "Thể của động từ",
      title: "了 sau động từ — hành động đã xảy ra", pattern: "V + 了 + (Số lượng) + Tân ngữ",
      summary: "了 đặt ngay sau động từ cho biết hành động đã hoàn thành.",
      explanation: [
        "我买了一本书 = Tôi đã mua một quyển sách. Tân ngữ thường có số lượng hoặc bổ nghĩa đi kèm.",
        "Phủ định dùng 没 và bỏ 了: 我没买书 (không nói “没买了”).",
      ],
      examples: [
        { zh: "我喝了两杯咖啡。", pinyin: "Wǒ hēle liǎng bēi kāfēi.", vi: "Tôi đã uống hai cốc cà phê." },
        { zh: "他去了医院。", pinyin: "Tā qùle yīyuàn.", vi: "Anh ấy đã đi bệnh viện." },
        { zh: "我昨天没去。", pinyin: "Wǒ zuótiān méi qù.", vi: "Hôm qua tôi không đi." },
      ],
      exercises: [
        { kind: "choice", prompt: "昨天我买___一件衣服。", options: ["了", "的", "吗"], answer: 0 },
        { kind: "choice", prompt: "他没来___。", options: ["了", "（không thêm gì）"], answer: 1, explain: "Câu phủ định với 没 không dùng 了." },
      ],
    },
    {
      slug: "le-thay-doi", category: "语气助词 · 了²（变化）", categoryVi: "Trợ từ ngữ khí",
      title: "了 cuối câu — tình huống đã thay đổi", pattern: "Câu + 了",
      summary: "了 ở cuối câu báo hiệu một trạng thái mới so với trước.",
      explanation: [
        "下雨了 = Trời mưa rồi (trước đó không mưa). 我二十岁了 = Tôi hai mươi tuổi rồi.",
        "不…了 = không … nữa: 我不去了 = Tôi không đi nữa (đổi ý).",
      ],
      examples: [
        { zh: "下雨了。", pinyin: "Xià yǔ le.", vi: "Trời mưa rồi." },
        { zh: "我饿了。", pinyin: "Wǒ è le.", vi: "Tôi đói rồi." },
        { zh: "他不喝酒了。", pinyin: "Tā bù hē jiǔ le.", vi: "Anh ấy không uống rượu nữa." },
      ],
      exercises: [
        { kind: "choice", prompt: "天冷___，多穿衣服吧。", options: ["了", "吗", "的"], answer: 0 },
        { kind: "order", tokens: ["我", "不", "想", "去", "了"], vi: "Tôi không muốn đi nữa." },
      ],
    },
    {
      slug: "dong-tu-nang-nguyen", category: "动词 · 能愿动词", categoryVi: "Động từ năng nguyện",
      title: "会, 能, 想, 要, 可以", pattern: "Chủ ngữ + 会/能/想/要/可以 + Động từ",
      summary: "Đứng trước động từ để nói khả năng, mong muốn, sự cho phép.",
      explanation: [
        "会 (huì): biết làm nhờ học/luyện tập — 我会说汉语. 能 (néng): có thể (điều kiện, năng lực cụ thể) — 我今天能来.",
        "想 (xiǎng): muốn (nhẹ nhàng); 要 (yào): muốn/sẽ (mạnh, dứt khoát). 可以 (kěyǐ): được phép — 这儿可以坐吗？",
        "Phủ định: 不会, 不能, 不想. Phủ định của 要 (muốn) thường là 不想.",
      ],
      examples: [
        { zh: "我会说一点儿汉语。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Trung." },
        { zh: "我想喝水。", pinyin: "Wǒ xiǎng hē shuǐ.", vi: "Tôi muốn uống nước." },
        { zh: "这儿可以坐吗？", pinyin: "Zhèr kěyǐ zuò ma?", vi: "Chỗ này ngồi được không?" },
      ],
      exercises: [
        { kind: "choice", prompt: "我___开车，我学过。", options: ["会", "想", "可以"], answer: 0, explain: "Kỹ năng có được nhờ học → 会." },
        { kind: "choice", prompt: "我很累，___回家。", options: ["会", "想", "能"], answer: 1 },
        { kind: "order", tokens: ["你", "会", "做", "中国菜", "吗"], vi: "Bạn có biết nấu món Trung Quốc không?" },
      ],
    },
    {
      slug: "cau-ton-tai", category: "特殊句型 · 存现句", categoryVi: "Câu đặc biệt",
      title: "Nơi chốn + 有 + vật — “ở đâu có gì”", pattern: "Nơi chốn + 有 + (Số lượng) + Danh từ",
      summary: "Nói ở một chỗ nào đó có người/vật gì, nơi chốn đứng đầu câu.",
      explanation: [
        "桌子上有一本书 = Trên bàn có một quyển sách. Nơi chốn thường kèm từ phương vị: 上 (trên), 里 (trong), 前 (trước).",
        "So sánh: 书在桌子上 = Quyển sách (đã biết) ở trên bàn. Vật đã xác định dùng 在, vật mới nhắc tới dùng 有.",
      ],
      examples: [
        { zh: "桌子上有一个杯子。", pinyin: "Zhuōzi shang yǒu yí ge bēizi.", vi: "Trên bàn có một cái cốc." },
        { zh: "学校里有很多人。", pinyin: "Xuéxiào li yǒu hěn duō rén.", vi: "Trong trường có rất nhiều người." },
        { zh: "我的书在桌子上。", pinyin: "Wǒ de shū zài zhuōzi shang.", vi: "Sách của tôi ở trên bàn." },
      ],
      exercises: [
        { kind: "order", tokens: ["椅子", "下", "有", "一只", "猫"], vi: "Dưới ghế có một con mèo." },
        { kind: "choice", prompt: "我的手机___桌子上。", options: ["有", "在"], answer: 1, explain: "Vật đã xác định (điện thoại của tôi) → 在." },
      ],
    },
    {
      slug: "cau-lien-dong", category: "特殊句型 · 连动句", categoryVi: "Câu đặc biệt",
      title: "Câu liên động: 去 + nơi + làm gì", pattern: "Chủ ngữ + 去/来 + Nơi chốn + Động từ 2",
      summary: "Hai động từ nối tiếp theo thứ tự thời gian/mục đích.",
      explanation: [
        "我去商店买东西 = Tôi đến cửa hàng (để) mua đồ. Động từ sau là mục đích của động từ trước.",
        "Phương tiện cũng đứng trước: 我坐飞机去北京 = Tôi đi Bắc Kinh bằng máy bay.",
      ],
      examples: [
        { zh: "我去饭店吃饭。", pinyin: "Wǒ qù fàndiàn chī fàn.", vi: "Tôi đi nhà hàng ăn cơm." },
        { zh: "他来中国学习汉语。", pinyin: "Tā lái Zhōngguó xuéxí Hànyǔ.", vi: "Anh ấy đến Trung Quốc học tiếng Trung." },
        { zh: "我们坐出租车去机场。", pinyin: "Wǒmen zuò chūzūchē qù jīchǎng.", vi: "Chúng tôi đi taxi ra sân bay." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "去", "医院", "看", "医生"], vi: "Tôi đi bệnh viện khám bác sĩ." },
        { kind: "order", tokens: ["他", "坐", "飞机", "去", "上海"], vi: "Anh ấy đi Thượng Hải bằng máy bay." },
      ],
    },
    {
      slug: "cau-vi-ngu-tinh-tu", category: "单句 · 形容词谓语句", categoryVi: "Câu đơn",
      title: "Tính từ làm vị ngữ: 很 + tính từ", pattern: "Chủ ngữ + 很/太/非常 + Tính từ",
      summary: "Tính từ làm vị ngữ trực tiếp, không cần 是, thường có phó từ chỉ mức độ.",
      explanation: [
        "我很忙 = Tôi bận. 很 ở đây thường chỉ để câu tự nhiên, nghĩa “rất” rất nhẹ.",
        "太…了 = quá…: 太好了！ 非常 = vô cùng, mạnh hơn 很.",
      ],
      examples: [
        { zh: "今天天气很好。", pinyin: "Jīntiān tiānqì hěn hǎo.", vi: "Hôm nay thời tiết đẹp." },
        { zh: "这个太贵了！", pinyin: "Zhège tài guì le!", vi: "Cái này đắt quá!" },
        { zh: "她非常漂亮。", pinyin: "Tā fēicháng piàoliang.", vi: "Cô ấy vô cùng xinh đẹp." },
      ],
      exercises: [
        { kind: "choice", prompt: "我___高兴。", options: ["是", "很", "有"], answer: 1, explain: "Tính từ làm vị ngữ không dùng 是." },
        { kind: "choice", prompt: "太好___！", options: ["了", "的", "吗"], answer: 0 },
      ],
    },
    {
      slug: "thoi-gian-truoc-dong-tu", category: "句子成分 · 状语（时间）", categoryVi: "Thành phần câu",
      title: "Thời gian đứng trước động từ", pattern: "Chủ ngữ + Thời gian + (在 + Nơi) + Động từ",
      summary: "Từ chỉ thời gian đứng trước động từ (trước hoặc sau chủ ngữ), không đặt cuối câu.",
      explanation: [
        "我明天去北京 hoặc 明天我去北京 đều đúng; không nói “我去北京明天”.",
        "Khi có cả thời gian và nơi chốn: thời gian trước, nơi chốn sau — 我明天在家看书.",
        "Ngày tháng viết từ lớn đến nhỏ: 2025年3月8日 星期六 上午九点.",
      ],
      examples: [
        { zh: "我每天八点上课。", pinyin: "Wǒ měi tiān bā diǎn shàng kè.", vi: "Mỗi ngày tôi vào học lúc tám giờ." },
        { zh: "明天我在家休息。", pinyin: "Míngtiān wǒ zài jiā xiūxi.", vi: "Ngày mai tôi nghỉ ở nhà." },
        { zh: "今天是三月八号，星期六。", pinyin: "Jīntiān shì sān yuè bā hào, xīngqīliù.", vi: "Hôm nay là ngày 8 tháng 3, thứ Bảy." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "下午", "在", "家", "看书"], vi: "Buổi chiều tôi đọc sách ở nhà.", alts: [["下午", "我", "在", "家", "看书"]] },
        { kind: "order", tokens: ["他", "明天", "去", "北京"], vi: "Ngày mai anh ấy đi Bắc Kinh.", alts: [["明天", "他", "去", "北京"]] },
      ],
    },
    {
      slug: "dang-lam-zai-ne", category: "动作的态 · 进行（在/正在……呢）", categoryVi: "Thể của động từ",
      title: "在 / 正在 …… 呢 — đang làm gì", pattern: "Chủ ngữ + (正)在 + V (+ Tân ngữ) (+ 呢)",
      summary: "Diễn tả hành động đang diễn ra tại thời điểm nói.",
      explanation: [
        "他在看书 = Anh ấy đang đọc sách. 正在 nhấn mạnh “ngay lúc này”; 呢 cuối câu làm câu tự nhiên hơn, có thể dùng một mình: 他看书呢.",
        "Phủ định: 没(在) + V — 他没在看书, không nói “不在看书” với nghĩa “không đang”.",
      ],
      examples: [
        { zh: "妈妈正在做饭呢。", pinyin: "Māma zhèngzài zuò fàn ne.", vi: "Mẹ đang nấu cơm." },
        { zh: "你在做什么？——我在上网。", pinyin: "Nǐ zài zuò shénme? — Wǒ zài shàng wǎng.", vi: "Bạn đang làm gì? — Tôi đang lên mạng." },
        { zh: "他没在睡觉，他在学习。", pinyin: "Tā méi zài shuì jiào, tā zài xuéxí.", vi: "Anh ấy không ngủ, anh ấy đang học." },
      ],
      exercises: [
        { kind: "order", tokens: ["我们", "正在", "上课", "呢"], vi: "Chúng tôi đang học." },
        { kind: "choice", prompt: "他___在打电话，他在看电视。", options: ["不", "没"], answer: 1 },
      ],
    },
    {
      slug: "pho-tu-ye-dou", category: "副词 · 也 / 都", categoryVi: "Phó từ",
      title: "也 và 都 — cũng, đều", pattern: "Chủ ngữ + 也/都 + V/Adj　·　也都",
      summary: "也, 都 luôn đứng sau chủ ngữ, trước động từ/tính từ — không đứng đầu câu.",
      explanation: [
        "我也是学生 = Tôi cũng là học sinh. Không nói “也我是学生”.",
        "都 = đều, tổng hợp những gì đứng TRƯỚC nó: 我们都喜欢 = Chúng tôi đều thích. Có cả hai thì 也 đứng trước 都: 他们也都来了.",
        "都不 = đều không (phủ định toàn bộ); 不都 = không phải tất cả.",
      ],
      examples: [
        { zh: "他是老师，我也是老师。", pinyin: "Tā shì lǎoshī, wǒ yě shì lǎoshī.", vi: "Anh ấy là giáo viên, tôi cũng là giáo viên." },
        { zh: "我们都是中国人。", pinyin: "Wǒmen dōu shì Zhōngguó rén.", vi: "Chúng tôi đều là người Trung Quốc." },
        { zh: "他们不都喝咖啡。", pinyin: "Tāmen bù dōu hē kāfēi.", vi: "Họ không phải ai cũng uống cà phê." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "也", "喜欢", "喝茶"], vi: "Tôi cũng thích uống trà." },
        { kind: "order", tokens: ["我们", "也", "都", "去", "了"], vi: "Chúng tôi cũng đều đi rồi." },
        { kind: "choice", prompt: "他们___不是学生，都是老师。", options: ["都", "也"], answer: 0, explain: "“Đều không phải” → 都不." },
      ],
    },
    {
      slug: "cau-hai-tan-ngu", category: "特殊句型 · 双宾语句", categoryVi: "Câu đặc biệt",
      title: "Câu hai tân ngữ: cho ai cái gì", pattern: "Chủ ngữ + V + Người (O1) + Vật (O2)",
      summary: "Một số động từ (给, 教, 问, 送, 告诉) mang hai tân ngữ: người trước, vật sau.",
      explanation: [
        "我给你一本书 = Tôi đưa bạn một quyển sách. Người nhận đứng ngay sau động từ, vật đứng sau cùng.",
        "老师教我们汉语 = Thầy dạy chúng tôi tiếng Trung. 我问你一个问题 = Tôi hỏi bạn một câu.",
      ],
      examples: [
        { zh: "妈妈给我一百块钱。", pinyin: "Māma gěi wǒ yìbǎi kuài qián.", vi: "Mẹ cho tôi một trăm đồng." },
        { zh: "王老师教我们汉语。", pinyin: "Wáng lǎoshī jiāo wǒmen Hànyǔ.", vi: "Thầy Vương dạy chúng tôi tiếng Trung." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "给", "你", "一杯", "茶"], vi: "Tôi đưa bạn một tách trà." },
        { kind: "order", tokens: ["我", "想", "问", "你", "一个", "问题"], vi: "Tôi muốn hỏi bạn một câu hỏi." },
      ],
    },
    {
      slug: "tro-tu-ba-ne", category: "语气助词 · 吧 / 呢", categoryVi: "Trợ từ ngữ khí",
      title: "吧 và 呢 cuối câu", pattern: "Câu + 吧（đề nghị/đoán）　·　N + 呢？（còn… thì sao）",
      summary: "吧 làm câu thành lời rủ, đề nghị hoặc đoán; 呢 hỏi ngược lại “còn … thì sao?”.",
      explanation: [
        "我们走吧 = Chúng ta đi thôi (rủ rê). 你是学生吧？ = Bạn là học sinh phải không? (đoán, gần chắc).",
        "我很好，你呢？ = Tôi khỏe, còn bạn? 我的书呢？ = Sách của tôi đâu rồi?",
      ],
      examples: [
        { zh: "太晚了，我们回家吧。", pinyin: "Tài wǎn le, wǒmen huí jiā ba.", vi: "Muộn quá rồi, chúng ta về nhà thôi." },
        { zh: "我喝茶，你呢？", pinyin: "Wǒ hē chá, nǐ ne?", vi: "Tôi uống trà, còn bạn?" },
        { zh: "你是新来的同学吧？", pinyin: "Nǐ shì xīn lái de tóngxué ba?", vi: "Bạn là bạn học mới đến phải không?" },
      ],
      exercises: [
        { kind: "choice", prompt: "我是越南人，你___？", options: ["呢", "吧", "吗"], answer: 0 },
        { kind: "choice", prompt: "我们一起去吃饭___！", options: ["呢", "吧", "的"], answer: 1 },
      ],
    },
    {
      slug: "cau-vi-ngu-danh-tu", category: "单句 · 名词谓语句", categoryVi: "Câu đơn",
      title: "Danh từ làm vị ngữ: tuổi, ngày, giá", pattern: "Chủ ngữ + Danh từ/Số lượng (không cần 是)",
      summary: "Khi nói tuổi, ngày tháng, thứ, giá tiền, quê quán, có thể bỏ 是.",
      explanation: [
        "今天星期一 = Hôm nay thứ Hai. 我二十岁 = Tôi hai mươi tuổi. 这个十块 = Cái này mười đồng.",
        "Phủ định phải thêm 不是: 今天不是星期一 (không nói “今天不星期一”).",
      ],
      examples: [
        { zh: "明天十月一号。", pinyin: "Míngtiān shí yuè yī hào.", vi: "Ngày mai là mùng 1 tháng 10." },
        { zh: "我妹妹八岁。", pinyin: "Wǒ mèimei bā suì.", vi: "Em gái tôi tám tuổi." },
        { zh: "今天不是星期天。", pinyin: "Jīntiān bú shì xīngqītiān.", vi: "Hôm nay không phải Chủ nhật." },
      ],
      exercises: [
        { kind: "choice", prompt: "他今年___二十五岁。", options: ["不", "不是"], answer: 1, explain: "Phủ định câu vị ngữ danh từ cần 不是." },
        { kind: "order", tokens: ["今天", "星期", "几"], vi: "Hôm nay thứ mấy?" },
      ],
    },
    {
      slug: "gioi-tu-he-dui", category: "介词 · 和 / 对", categoryVi: "Giới từ",
      title: "和 (cùng với) và 对 (đối với)", pattern: "A + 和 + B + 一起 + V　·　A + 对 + B + Adj/V",
      summary: "和 nối người cùng làm; 对 chỉ đối tượng mà thái độ, tác động hướng tới.",
      explanation: [
        "我和朋友一起去 = Tôi đi cùng bạn. 和 cũng nối hai danh từ: 爸爸和妈妈.",
        "他对我很好 = Anh ấy đối xử tốt với tôi. 运动对身体好 = Vận động tốt cho cơ thể.",
        "和 không nối hai động từ hay hai câu (không nói “我吃饭和看书”).",
      ],
      examples: [
        { zh: "我和妈妈一起去商店。", pinyin: "Wǒ hé māma yìqǐ qù shāngdiàn.", vi: "Tôi cùng mẹ đi cửa hàng." },
        { zh: "老师对学生非常好。", pinyin: "Lǎoshī duì xuésheng fēicháng hǎo.", vi: "Thầy giáo đối xử với học sinh rất tốt." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "和", "同学", "一起", "学习"], vi: "Tôi học cùng bạn học." },
        { kind: "choice", prompt: "喝水___身体好。", options: ["和", "对", "在"], answer: 1 },
      ],
    },
    {
      slug: "dong-luong-yixia", category: "句子成分 · 数量补语（动量）", categoryVi: "Bổ ngữ",
      title: "V + 一下 / V + số lần", pattern: "V + 一下　·　V + 了 + Số + 次",
      summary: "一下 làm hành động nhẹ nhàng, ngắn; 次 đếm số lần.",
      explanation: [
        "你看一下 = Bạn xem qua một chút. 请等一下 = Xin đợi một chút.",
        "我去了两次 = Tôi đã đi hai lần. Với người/địa điểm, số lần thường đứng sau: 我去过北京一次.",
      ],
      examples: [
        { zh: "请你介绍一下。", pinyin: "Qǐng nǐ jièshào yíxià.", vi: "Mời bạn giới thiệu một chút." },
        { zh: "这个电影我看了三次。", pinyin: "Zhège diànyǐng wǒ kànle sān cì.", vi: "Bộ phim này tôi đã xem ba lần." },
      ],
      exercises: [
        { kind: "choice", prompt: "请等___，我马上来。", options: ["一下", "一次", "一个"], answer: 0 },
        { kind: "order", tokens: ["我", "来", "了", "两次"], vi: "Tôi đã đến hai lần." },
      ],
    },
    {
      slug: "youdianr-yidianr", category: "副词 · 有（一）点儿", categoryVi: "Phó từ",
      title: "有点儿 và 一点儿 — hơi, một chút", pattern: "有点儿 + Adj（hơi…, thường không hài lòng）　·　Adj/V + 一点儿",
      summary: "有点儿 đứng TRƯỚC tính từ; 一点儿 đứng SAU tính từ/động từ.",
      explanation: [
        "今天有点儿冷 = Hôm nay hơi lạnh (than phiền nhẹ).",
        "便宜一点儿吧 = Rẻ hơn một chút đi. 我会说一点儿汉语 = Tôi biết nói một chút tiếng Trung.",
      ],
      examples: [
        { zh: "这件衣服有点儿贵。", pinyin: "Zhè jiàn yīfu yǒudiǎnr guì.", vi: "Cái áo này hơi đắt." },
        { zh: "请说慢一点儿。", pinyin: "Qǐng shuō màn yìdiǎnr.", vi: "Làm ơn nói chậm một chút." },
      ],
      exercises: [
        { kind: "choice", prompt: "我今天___累。", options: ["有点儿", "一点儿"], answer: 0 },
        { kind: "choice", prompt: "能便宜___吗？", options: ["有点儿", "一点儿"], answer: 1 },
      ],
    },
    {
      slug: "noi-gia-tien", category: "特殊表达法 · 钱数表示法", categoryVi: "Cách diễn đạt",
      title: "Nói giá tiền: 块, 毛, 元", pattern: "Số + 块/元 (+ Số + 毛/角)　·　多少钱？",
      summary: "Khẩu ngữ dùng 块 và 毛; văn viết, bảng giá dùng 元 và 角.",
      explanation: [
        "一块 = 1 tệ, 一毛 = 0,1 tệ. 五块五(毛) = 5,5 tệ. Trước 块 nói 两 chứ không nói 二: 两块.",
        "Hỏi giá: 这个多少钱？ — Trả lời: 十块.",
      ],
      examples: [
        { zh: "这个苹果多少钱？——三块五。", pinyin: "Zhège píngguǒ duōshao qián? — Sān kuài wǔ.", vi: "Quả táo này bao nhiêu tiền? — Ba tệ rưỡi." },
        { zh: "一杯咖啡二十八元。", pinyin: "Yì bēi kāfēi èrshíbā yuán.", vi: "Một cốc cà phê 28 tệ." },
      ],
      exercises: [
        { kind: "choice", prompt: "这本书___块钱。", options: ["二", "两"], answer: 1 },
        { kind: "order", tokens: ["这件", "衣服", "多少", "钱"], vi: "Cái áo này bao nhiêu tiền?" },
      ],
    },
  ],
};
