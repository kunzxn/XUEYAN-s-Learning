import type { GrammarLevelInfo } from "./types";

export const hsk1: GrammarLevelInfo = {
  level: "1", title: "HSK 1", stage: "Sơ cấp", officialCount: 48,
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
  ],
};
