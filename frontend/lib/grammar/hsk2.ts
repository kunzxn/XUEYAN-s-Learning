import type { GrammarLevelInfo } from "./types";

export const hsk2: GrammarLevelInfo = {
  level: "2", title: "HSK 2", stage: "Sơ cấp", syllabusCount: 78, textbook: "新HSK教程 2",
  focus: "Kể lại việc đã làm, so sánh, nêu lý do: 比, 过, 着, bổ ngữ kết quả/xu hướng/trạng thái và các câu phức đầu tiên.",
  points: [
    {
      slug: "so-sanh-bi", category: "特殊句型 · 比较句", categoryVi: "Câu so sánh",
      title: "So sánh hơn với 比", pattern: "A + 比 + B + Tính từ (+ Số lượng)",
      summary: "A hơn B về một tính chất; số lượng chênh lệch đặt sau tính từ.",
      explanation: [
        "他比我高 = Anh ấy cao hơn tôi. 他比我高五厘米 = cao hơn tôi 5 cm.",
        "Không dùng 很/非常 trong câu 比; muốn nhấn mạnh dùng 更 hoặc 还: 他比我更高.",
        "Phủ định thường dùng 没有: 我没有他高 = Tôi không cao bằng anh ấy.",
      ],
      examples: [
        { zh: "今天比昨天冷。", pinyin: "Jīntiān bǐ zuótiān lěng.", vi: "Hôm nay lạnh hơn hôm qua." },
        { zh: "哥哥比我大三岁。", pinyin: "Gēge bǐ wǒ dà sān suì.", vi: "Anh trai lớn hơn tôi ba tuổi." },
        { zh: "我没有他那么忙。", pinyin: "Wǒ méiyǒu tā nàme máng.", vi: "Tôi không bận bằng anh ấy." },
      ],
      exercises: [
        { kind: "choice", prompt: "这件衣服比那件___贵。", options: ["很", "更", "非常"], answer: 1, explain: "Câu 比 không dùng 很/非常." },
        { kind: "order", tokens: ["我", "比", "姐姐", "小", "两岁"], vi: "Tôi nhỏ hơn chị gái hai tuổi." },
        { kind: "choice", prompt: "北京___上海那么热。", options: ["没有", "不", "很"], answer: 0, explain: "“A không … bằng B” → A 没有 B (那么) + tính từ." },
      ],
    },
    {
      slug: "guo-trai-nghiem", category: "动态助词 · 过（经历）", categoryVi: "Thể của động từ",
      title: "过 — đã từng", pattern: "V + 过 (+ Tân ngữ)　·　没 + V + 过",
      summary: "Nói về trải nghiệm đã từng có trong quá khứ.",
      explanation: [
        "我去过中国 = Tôi đã từng đến Trung Quốc (có trải nghiệm này).",
        "Phủ định: 没(有) + V + 过 — 我没吃过北京烤鸭. Lưu ý: giữ 过, khác với 了.",
        "Có thể thêm số lần: 我去过两次.",
      ],
      examples: [
        { zh: "你去过长城吗？", pinyin: "Nǐ qùguo Chángchéng ma?", vi: "Bạn đã từng đến Vạn Lý Trường Thành chưa?" },
        { zh: "我没看过这个电影。", pinyin: "Wǒ méi kànguo zhège diànyǐng.", vi: "Tôi chưa từng xem bộ phim này." },
        { zh: "他学过两年汉语。", pinyin: "Tā xuéguo liǎng nián Hànyǔ.", vi: "Anh ấy từng học tiếng Trung hai năm." },
      ],
      exercises: [
        { kind: "choice", prompt: "我没吃___中国菜。", options: ["了", "过", "着"], answer: 1 },
        { kind: "order", tokens: ["你", "见", "过", "他", "吗"], vi: "Bạn đã từng gặp anh ấy chưa?" },
      ],
    },
    {
      slug: "zhe-tiep-dien", category: "动态助词 · 着（持续）", categoryVi: "Thể của động từ",
      title: "着 — trạng thái kéo dài", pattern: "V + 着",
      summary: "Diễn tả trạng thái đang duy trì: cửa đang mở, đang mặc áo đỏ.",
      explanation: [
        "门开着 = Cửa đang mở. 她穿着一件红衣服 = Cô ấy đang mặc một chiếc áo đỏ.",
        "Khác 在: 在 nhấn hành động đang diễn ra (他在开门 = anh ấy đang mở cửa), 着 nhấn trạng thái còn lại.",
        "Phủ định: 没 + V + 着 — 门没开着.",
      ],
      examples: [
        { zh: "窗户开着。", pinyin: "Chuānghu kāizhe.", vi: "Cửa sổ đang mở." },
        { zh: "他手里拿着一本书。", pinyin: "Tā shǒu li názhe yì běn shū.", vi: "Trong tay anh ấy đang cầm một quyển sách." },
        { zh: "墙上挂着一张地图。", pinyin: "Qiáng shang guàzhe yì zhāng dìtú.", vi: "Trên tường treo một tấm bản đồ." },
      ],
      exercises: [
        { kind: "choice", prompt: "灯还开___呢。", options: ["过", "着", "了"], answer: 1 },
        { kind: "order", tokens: ["她", "穿", "着", "一件", "白衬衫"], vi: "Cô ấy đang mặc một chiếc áo sơ mi trắng." },
      ],
    },
    {
      slug: "bo-ngu-ket-qua", category: "句子成分 · 结果补语", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ kết quả: 完, 懂, 好, 错, 见", pattern: "V + Bổ ngữ kết quả (+ 了)",
      summary: "Từ đứng sau động từ cho biết kết quả của hành động.",
      explanation: [
        "看完 = xem xong, 听懂 = nghe hiểu, 做好 = làm xong (tốt), 写错 = viết sai, 看见 = nhìn thấy.",
        "Phủ định dùng 没: 我没听懂 = Tôi nghe không hiểu (đã nghe nhưng không hiểu).",
      ],
      examples: [
        { zh: "我做完作业了。", pinyin: "Wǒ zuòwán zuòyè le.", vi: "Tôi làm xong bài tập rồi." },
        { zh: "你听懂了吗？", pinyin: "Nǐ tīngdǒng le ma?", vi: "Bạn nghe hiểu chưa?" },
        { zh: "对不起，我写错了。", pinyin: "Duìbuqǐ, wǒ xiěcuò le.", vi: "Xin lỗi, tôi viết sai rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "老师说得太快，我没听___。", options: ["完", "懂", "见"], answer: 1 },
        { kind: "choice", prompt: "饭做___了，快来吃吧！", options: ["好", "错", "懂"], answer: 0 },
        { kind: "order", tokens: ["我", "还", "没", "看完", "这本书"], vi: "Tôi vẫn chưa đọc xong quyển sách này." },
      ],
    },
    {
      slug: "bo-ngu-xu-huong-don", category: "句子成分 · 趋向补语", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ xu hướng đơn: V + 来 / 去", pattern: "V + 来/去　·　V + Nơi chốn + 来/去",
      summary: "来 = hướng về phía người nói, 去 = hướng ra xa người nói.",
      explanation: [
        "进来 = vào đây (về phía tôi), 进去 = vào đó (rời xa tôi). 上来 / 下去, 回来 / 回去 tương tự.",
        "Có nơi chốn thì đặt giữa động từ và 来/去: 回家去, 进教室来.",
      ],
      examples: [
        { zh: "请进来！", pinyin: "Qǐng jìnlai!", vi: "Mời vào!" },
        { zh: "他回家去了。", pinyin: "Tā huí jiā qù le.", vi: "Anh ấy về nhà rồi." },
        { zh: "你快下来吧。", pinyin: "Nǐ kuài xiàlai ba.", vi: "Bạn mau xuống đây đi." },
      ],
      exercises: [
        { kind: "choice", prompt: "我在楼下等你，你快下___。", options: ["来", "去"], answer: 0, explain: "Người nói ở dưới, người kia đi về phía người nói → 来." },
        { kind: "order", tokens: ["他", "回", "学校", "去", "了"], vi: "Anh ấy đã quay về trường." },
      ],
    },
    {
      slug: "bo-ngu-trang-thai", category: "句子成分 · 状态补语", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ trạng thái: V + 得 + nhận xét", pattern: "(V + Tân ngữ) + V + 得 + (很) + Tính từ",
      summary: "Đánh giá cách thực hiện hành động: chạy nhanh, nói hay.",
      explanation: [
        "他跑得很快 = Anh ấy chạy rất nhanh. Phủ định đặt 不 sau 得: 他跑得不快.",
        "Có tân ngữ thì lặp lại động từ: 他说汉语说得很好; hoặc đưa tân ngữ lên trước: 他汉语说得很好.",
      ],
      examples: [
        { zh: "她唱得很好听。", pinyin: "Tā chàng de hěn hǎotīng.", vi: "Cô ấy hát rất hay." },
        { zh: "你汉字写得真漂亮。", pinyin: "Nǐ Hànzì xiě de zhēn piàoliang.", vi: "Bạn viết chữ Hán đẹp thật." },
        { zh: "我今天起得不早。", pinyin: "Wǒ jīntiān qǐ de bù zǎo.", vi: "Hôm nay tôi dậy không sớm." },
      ],
      exercises: [
        { kind: "choice", prompt: "他跑___很快。", options: ["的", "得", "地"], answer: 1 },
        { kind: "order", tokens: ["他", "说", "汉语", "说", "得", "很好"], vi: "Anh ấy nói tiếng Trung rất giỏi." },
      ],
    },
    {
      slug: "shi-de-nhan-manh", category: "特殊句型 · “是……的”句", categoryVi: "Câu đặc biệt",
      title: "是……的 — nhấn mạnh thời gian, nơi chốn, cách thức", pattern: "Chủ ngữ + 是 + (thông tin nhấn mạnh) + V + 的",
      summary: "Dùng khi hành động đã xảy ra, muốn hỏi/nói rõ khi nào, ở đâu, bằng cách nào, với ai.",
      explanation: [
        "我是昨天来的 = Tôi đến (là) hôm qua. Việc “đến” đã biết, câu nhấn vào “hôm qua”.",
        "Trong khẩu ngữ khẳng định có thể bỏ 是: 我昨天来的. Phủ định không bỏ: 我不是坐飞机来的.",
      ],
      examples: [
        { zh: "你是什么时候来的？", pinyin: "Nǐ shì shénme shíhou lái de?", vi: "Bạn đến lúc nào vậy?" },
        { zh: "我是坐火车来的。", pinyin: "Wǒ shì zuò huǒchē lái de.", vi: "Tôi đến bằng tàu hỏa." },
        { zh: "这本书是在北京买的。", pinyin: "Zhè běn shū shì zài Běijīng mǎi de.", vi: "Quyển sách này mua ở Bắc Kinh." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "是", "跟", "朋友", "一起", "来", "的"], vi: "Tôi đến cùng với bạn." },
        { kind: "choice", prompt: "你是在哪儿学汉语___？", options: ["了", "的", "过"], answer: 1 },
      ],
    },
    {
      slug: "suiran-danshi", category: "复句 · 转折复句", categoryVi: "Câu phức",
      title: "虽然……但是…… — tuy… nhưng…", pattern: "虽然 + Vế 1，但是/可是 + Vế 2",
      summary: "Vế sau trái với điều vế trước khiến ta nghĩ tới.",
      explanation: [
        "Khác tiếng Việt, tiếng Trung thường dùng CẢ HAI từ nối 虽然 và 但是 trong một câu.",
        "虽然 có thể đứng trước hoặc sau chủ ngữ vế 1: 虽然他很忙 / 他虽然很忙.",
      ],
      examples: [
        { zh: "虽然很累，但是我很高兴。", pinyin: "Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.", vi: "Tuy rất mệt nhưng tôi rất vui." },
        { zh: "他虽然是外国人，但是汉语说得很好。", pinyin: "Tā suīrán shì wàiguó rén, dànshì Hànyǔ shuō de hěn hǎo.", vi: "Anh ấy tuy là người nước ngoài nhưng nói tiếng Trung rất giỏi." },
      ],
      exercises: [
        { kind: "choice", prompt: "虽然下雨了，___我们还是去了。", options: ["所以", "但是", "因为"], answer: 1 },
        { kind: "order", tokens: ["虽然", "这件衣服", "很贵", "但是", "很漂亮"], vi: "Tuy cái áo này đắt nhưng rất đẹp." },
      ],
    },
    {
      slug: "yinwei-suoyi", category: "复句 · 因果复句", categoryVi: "Câu phức",
      title: "因为……所以…… — vì… nên…", pattern: "因为 + Nguyên nhân，所以 + Kết quả",
      summary: "Nêu nguyên nhân và kết quả; có thể dùng một hoặc cả hai từ nối.",
      explanation: [
        "因为下雨，所以我没去 = Vì trời mưa nên tôi không đi.",
        "Hỏi lý do dùng 为什么: 你为什么没来？——因为我病了。",
      ],
      examples: [
        { zh: "因为生病了，所以他没来上课。", pinyin: "Yīnwèi shēngbìng le, suǒyǐ tā méi lái shàng kè.", vi: "Vì bị ốm nên anh ấy không đến lớp." },
        { zh: "我喜欢冬天，因为可以滑雪。", pinyin: "Wǒ xǐhuan dōngtiān, yīnwèi kěyǐ huá xuě.", vi: "Tôi thích mùa đông vì có thể trượt tuyết." },
      ],
      exercises: [
        { kind: "choice", prompt: "因为太晚了，___我打车回家。", options: ["但是", "所以", "虽然"], answer: 1 },
        { kind: "choice", prompt: "你___不吃饭？——因为我不饿。", options: ["为什么", "什么", "怎么样"], answer: 0 },
      ],
    },
    {
      slug: "yi-jiu", category: "复句 · 承接复句", categoryVi: "Câu phức",
      title: "一……就…… — hễ… là… / vừa… đã…", pattern: "Chủ ngữ + 一 + V1，(Chủ ngữ) + 就 + V2",
      summary: "Hai việc xảy ra liền nhau, hoặc hễ có điều kiện này là có kết quả kia.",
      explanation: [
        "我一到家就给你打电话 = Tôi vừa về đến nhà là gọi cho bạn ngay.",
        "他一喝酒就脸红 = Hễ uống rượu là anh ấy đỏ mặt (quy luật).",
        "一 và 就 đều đứng sau chủ ngữ của vế mình, trước động từ.",
      ],
      examples: [
        { zh: "我一下课就去食堂。", pinyin: "Wǒ yí xià kè jiù qù shítáng.", vi: "Tôi vừa tan học là đi nhà ăn." },
        { zh: "天一冷，他就感冒。", pinyin: "Tiān yì lěng, tā jiù gǎnmào.", vi: "Trời hễ lạnh là anh ấy bị cảm." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "一", "看", "就", "明白", "了"], vi: "Tôi vừa nhìn là hiểu ngay." },
        { kind: "choice", prompt: "他一回家___睡觉了。", options: ["才", "就", "都"], answer: 1 },
      ],
    },
    {
      slug: "kuai-yao-le", category: "固定格式 · 要/快要/就要……了", categoryVi: "Cấu trúc cố định",
      title: "快要……了 — sắp… rồi", pattern: "(快/就)要 + V/Adj + 了",
      summary: "Việc sắp xảy ra trong thời gian rất gần.",
      explanation: [
        "火车快要开了 = Tàu sắp chạy rồi. 了 ở cuối câu là bắt buộc.",
        "Có từ chỉ thời gian cụ thể thì dùng 就要, không dùng 快要: 明天就要考试了 (không nói “明天快要考试了”).",
      ],
      examples: [
        { zh: "快要下雨了。", pinyin: "Kuài yào xià yǔ le.", vi: "Sắp mưa rồi." },
        { zh: "我们下个月就要毕业了。", pinyin: "Wǒmen xià ge yuè jiù yào bìyè le.", vi: "Tháng sau chúng tôi tốt nghiệp rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "电影快要开始___。", options: ["了", "的", "过"], answer: 0 },
        { kind: "choice", prompt: "明天___要放假了。", options: ["快", "就"], answer: 1, explain: "Có thời gian cụ thể (明天) → 就要." },
      ],
    },
    {
      slug: "haishi-lua-chon", category: "句类 · 选择问句", categoryVi: "Câu hỏi",
      title: "还是 — hỏi lựa chọn “hay là”", pattern: "A + 还是 + B？",
      summary: "Đưa ra hai lựa chọn trong câu hỏi; không thêm 吗.",
      explanation: [
        "你喝茶还是喝咖啡？ = Bạn uống trà hay cà phê?",
        "Trong câu trần thuật “hoặc” dùng 或者 (HSK 3), không dùng 还是.",
      ],
      examples: [
        { zh: "你今天去还是明天去？", pinyin: "Nǐ jīntiān qù háishi míngtiān qù?", vi: "Bạn đi hôm nay hay ngày mai?" },
        { zh: "这是你的还是他的？", pinyin: "Zhè shì nǐ de háishi tā de?", vi: "Cái này của bạn hay của anh ấy?" },
      ],
      exercises: [
        { kind: "choice", prompt: "你要米饭___面条？", options: ["还是", "或者", "和"], answer: 0 },
        { kind: "order", tokens: ["你", "坐", "公共汽车", "还是", "坐", "地铁"], vi: "Bạn đi xe buýt hay tàu điện ngầm?" },
      ],
    },
    {
      slug: "dong-tu-lap-lai", category: "动词 · 动词重叠", categoryVi: "Động từ",
      title: "Động từ lặp lại: 看看, 试一试", pattern: "AA · A一A · ABAB",
      summary: "Làm hành động trong chốc lát, thử làm; giọng nhẹ nhàng, lịch sự.",
      explanation: [
        "你看看 = Bạn xem thử. 尝一尝 = nếm thử. Động từ hai âm tiết lặp ABAB: 休息休息, 介绍介绍.",
        "Không lặp động từ khi hành động đang diễn ra hoặc có 着.",
      ],
      examples: [
        { zh: "我可以试试吗？", pinyin: "Wǒ kěyǐ shìshi ma?", vi: "Tôi thử một chút được không?" },
        { zh: "你休息休息吧。", pinyin: "Nǐ xiūxi xiūxi ba.", vi: "Bạn nghỉ ngơi một chút đi." },
      ],
      exercises: [
        { kind: "choice", prompt: "这个菜很好吃，你尝___吧。", options: ["一尝", "着", "过"], answer: 0 },
        { kind: "choice", prompt: "我给你们介绍___。", options: ["介介绍绍", "介绍介绍"], answer: 1 },
      ],
    },
    {
      slug: "bie-cau-khien", category: "句类 · 祈使句", categoryVi: "Câu cầu khiến",
      title: "别 — đừng", pattern: "别 + V (+ 了)",
      summary: "Khuyên hoặc ra lệnh ai đó không làm gì.",
      explanation: [
        "别说话 = Đừng nói chuyện. 别…了 = đừng… nữa: 别哭了.",
        "不要 cùng nghĩa, nghe trang trọng hơn một chút: 不要迟到.",
      ],
      examples: [
        { zh: "别担心，没问题。", pinyin: "Bié dānxīn, méi wèntí.", vi: "Đừng lo, không vấn đề gì." },
        { zh: "别看手机了，快睡觉吧。", pinyin: "Bié kàn shǒujī le, kuài shuì jiào ba.", vi: "Đừng xem điện thoại nữa, mau ngủ đi." },
      ],
      exercises: [
        { kind: "choice", prompt: "外面很冷，___出去了。", options: ["没", "别", "不是"], answer: 1 },
        { kind: "order", tokens: ["上课", "的时候", "别", "说话"], vi: "Trong giờ học đừng nói chuyện." },
      ],
    },
    {
      slug: "cau-kiem-ngu", category: "特殊句型 · 兼语句", categoryVi: "Câu đặc biệt",
      title: "Câu kiêm ngữ: 让 / 请 / 叫 ai làm gì", pattern: "A + 让/请/叫 + B + V",
      summary: "B vừa là tân ngữ của 让/请/叫, vừa là chủ ngữ của động từ sau.",
      explanation: [
        "妈妈让我买菜 = Mẹ bảo tôi đi mua rau. 请你喝茶 = Mời bạn uống trà.",
        "Phủ định đặt trước 让/叫: 妈妈不让我玩手机 = Mẹ không cho tôi chơi điện thoại.",
      ],
      examples: [
        { zh: "老师让我们读课文。", pinyin: "Lǎoshī ràng wǒmen dú kèwén.", vi: "Thầy giáo bảo chúng tôi đọc bài khóa." },
        { zh: "我请你吃饭。", pinyin: "Wǒ qǐng nǐ chī fàn.", vi: "Tôi mời bạn ăn cơm." },
      ],
      exercises: [
        { kind: "order", tokens: ["医生", "让", "他", "多", "休息"], vi: "Bác sĩ bảo anh ấy nghỉ ngơi nhiều." },
        { kind: "order", tokens: ["爸爸", "不", "让", "我", "晚上", "出去"], vi: "Bố không cho tôi ra ngoài buổi tối." },
      ],
    },
    {
      slug: "bo-ngu-thoi-luong", category: "句子成分 · 数量补语（时量）", categoryVi: "Bổ ngữ",
      title: "Bổ ngữ thời lượng: làm bao lâu", pattern: "V + (了) + Thời lượng (+ 的) + Tân ngữ",
      summary: "Khoảng thời gian hành động kéo dài đứng SAU động từ.",
      explanation: [
        "我等了你一个小时 = Tôi đã đợi bạn một tiếng. 我学了两年汉语 = Tôi học tiếng Trung hai năm.",
        "Khác với thời điểm (đứng trước động từ): 我八点来 (lúc 8 giờ) ≠ 我来了一个小时 (đến được 1 tiếng).",
      ],
      examples: [
        { zh: "我每天跑步半个小时。", pinyin: "Wǒ měi tiān pǎo bù bàn ge xiǎoshí.", vi: "Mỗi ngày tôi chạy bộ nửa tiếng." },
        { zh: "他在北京住了三年。", pinyin: "Tā zài Běijīng zhùle sān nián.", vi: "Anh ấy đã sống ở Bắc Kinh ba năm." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "睡", "了", "八个小时"], vi: "Tôi đã ngủ tám tiếng." },
        { kind: "order", tokens: ["他", "学", "了", "一年", "汉语"], vi: "Anh ấy đã học tiếng Trung một năm." },
      ],
    },
    {
      slug: "de-de-de", category: "助词 · 结构助词 的 / 得 / 地", categoryVi: "Trợ từ",
      title: "Phân biệt 的, 得, 地", pattern: "Định ngữ + 的 + N　·　V + 得 + Bổ ngữ　·　Trạng ngữ + 地 + V",
      summary: "Ba chữ đều đọc “de” nhưng đứng ở ba vị trí khác nhau.",
      explanation: [
        "的 đứng trước DANH TỪ: 漂亮的衣服 (quần áo đẹp).",
        "得 đứng sau ĐỘNG TỪ, nối với lời nhận xét: 跑得很快 (chạy rất nhanh).",
        "地 đứng trước ĐỘNG TỪ, biến từ phía trước thành trạng ngữ chỉ cách thức: 高兴地说 (vui vẻ nói), 认真地学习.",
      ],
      examples: [
        { zh: "她高兴地笑了。", pinyin: "Tā gāoxìng de xiào le.", vi: "Cô ấy cười một cách vui vẻ." },
        { zh: "他写的字很好看。", pinyin: "Tā xiě de zì hěn hǎokàn.", vi: "Chữ anh ấy viết rất đẹp." },
        { zh: "他字写得很好看。", pinyin: "Tā zì xiě de hěn hǎokàn.", vi: "Anh ấy viết chữ rất đẹp." },
      ],
      exercises: [
        { kind: "choice", prompt: "孩子们开心___玩儿。", options: ["的", "得", "地"], answer: 2 },
        { kind: "choice", prompt: "这是我妈妈做___菜。", options: ["的", "得", "地"], answer: 0 },
        { kind: "choice", prompt: "你说___太快了。", options: ["的", "得", "地"], answer: 1 },
      ],
    },
    {
      slug: "zui-hao", category: "副词 · 程度副词 最 / 好 / 多", categoryVi: "Phó từ",
      title: "最 (nhất), 好/多 (… quá!)", pattern: "最 + Adj/V tâm lý　·　好/多 + Adj (+ 啊)",
      summary: "最 so sánh cao nhất; 好 và 多 trước tính từ để cảm thán.",
      explanation: [
        "我最喜欢夏天 = Tôi thích mùa hè nhất. 他是我们班最高的.",
        "今天好冷啊！ = Hôm nay lạnh quá! 多漂亮啊！ = Đẹp biết bao!",
      ],
      examples: [
        { zh: "在家里，我最喜欢我的房间。", pinyin: "Zài jiā li, wǒ zuì xǐhuan wǒ de fángjiān.", vi: "Ở nhà, tôi thích phòng của mình nhất." },
        { zh: "这里的风景多美啊！", pinyin: "Zhèlǐ de fēngjǐng duō měi a!", vi: "Phong cảnh ở đây đẹp biết bao!" },
      ],
      exercises: [
        { kind: "order", tokens: ["他", "是", "我", "最", "好的", "朋友"], vi: "Anh ấy là người bạn thân nhất của tôi." },
        { kind: "choice", prompt: "外面___冷啊，多穿点儿吧。", options: ["最", "好", "比"], answer: 1 },
      ],
    },
    {
      slug: "yijing-le", category: "固定格式 · 已经……了 / 都……了", categoryVi: "Cấu trúc cố định",
      title: "已经……了 / 都……了 — đã… rồi", pattern: "已经 + V/Adj/Thời gian + 了　·　都 + Thời gian/Số lượng + 了",
      summary: "已经 báo việc đã xong/đã đến; 都……了 thêm ý “đã đến mức đó rồi” (thường thấy muộn, nhiều).",
      explanation: [
        "我已经吃饭了 = Tôi ăn cơm rồi. 他已经走了 = Anh ấy đi rồi.",
        "都十二点了，快睡吧 = Đã mười hai giờ rồi đấy, mau ngủ đi (nhấn mạnh muộn).",
        "Phủ định: 还没(有) + V (+ 呢) — 我还没吃呢 = Tôi vẫn chưa ăn.",
      ],
      examples: [
        { zh: "电影已经开始了。", pinyin: "Diànyǐng yǐjīng kāishǐ le.", vi: "Phim đã bắt đầu rồi." },
        { zh: "都八点了，他怎么还没来？", pinyin: "Dōu bā diǎn le, tā zěnme hái méi lái?", vi: "Đã tám giờ rồi, sao anh ấy vẫn chưa đến?" },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "已经", "做完", "作业", "了"], vi: "Tôi đã làm xong bài tập rồi." },
        { kind: "choice", prompt: "我___没看这本书呢。", options: ["已经", "还", "都"], answer: 1 },
      ],
    },
    {
      slug: "haishi-ba", category: "固定格式 · 还是……吧", categoryVi: "Cấu trúc cố định",
      title: "还是……吧 — tốt hơn là…", pattern: "(Chủ ngữ) + 还是 + V… + 吧",
      summary: "Sau khi cân nhắc, đưa ra lựa chọn tốt hơn hoặc lời khuyên.",
      explanation: [
        "外面下雨了，你还是别去了吧 = Ngoài trời mưa rồi, bạn đừng đi thì hơn.",
        "Khác 还是 trong câu hỏi lựa chọn (A还是B？): ở đây là câu trần thuật, kết thúc bằng 吧.",
      ],
      examples: [
        { zh: "太远了，我们还是坐出租车吧。", pinyin: "Tài yuǎn le, wǒmen háishi zuò chūzūchē ba.", vi: "Xa quá, chúng ta vẫn nên đi taxi thì hơn." },
        { zh: "你还是早点儿休息吧。", pinyin: "Nǐ háishi zǎo diǎnr xiūxi ba.", vi: "Bạn nên nghỉ sớm một chút thì hơn." },
      ],
      exercises: [
        { kind: "order", tokens: ["你", "还是", "去", "医院", "吧"], vi: "Bạn nên đi bệnh viện thì hơn." },
      ],
    },
    {
      slug: "vi-ngu-chu-vi", category: "单句 · 主谓谓语句", categoryVi: "Câu đơn",
      title: "Câu vị ngữ chủ-vị: 他身体很好", pattern: "Chủ ngữ lớn + (Chủ ngữ nhỏ + Vị ngữ)",
      summary: "Vị ngữ là một cụm chủ-vị nhỏ, nói về một phương diện của chủ ngữ lớn.",
      explanation: [
        "他身体很好 = Anh ấy sức khỏe rất tốt (về mặt sức khỏe). 我工作很忙 = Tôi công việc rất bận.",
        "Rất hay dùng với 身体, 工作, 学习, 天气, 汉语: 这儿天气很热.",
      ],
      examples: [
        { zh: "爷爷身体很好。", pinyin: "Yéye shēntǐ hěn hǎo.", vi: "Ông nội sức khỏe rất tốt." },
        { zh: "北京冬天很冷。", pinyin: "Běijīng dōngtiān hěn lěng.", vi: "Bắc Kinh mùa đông rất lạnh." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "最近", "工作", "很", "忙"], vi: "Dạo này tôi công việc rất bận.", alts: [["最近", "我", "工作", "很", "忙"]] },
      ],
    },
    {
      slug: "lay-tinh-tu", category: "形容词 · 形容词重叠", categoryVi: "Tính từ",
      title: "Láy tính từ: AA, AABB", pattern: "AA + 的　·　AABB + 的",
      summary: "Lặp tính từ để miêu tả sinh động, mức độ cao; không thêm 很 nữa.",
      explanation: [
        "高高的 = cao cao, 大大的眼睛 = đôi mắt to tròn. Hai âm tiết láy AABB: 干干净净, 高高兴兴.",
        "Tính từ đã láy không đi với 很/不: không nói “很干干净净”.",
      ],
      examples: [
        { zh: "她有一双大大的眼睛。", pinyin: "Tā yǒu yì shuāng dàdà de yǎnjing.", vi: "Cô ấy có đôi mắt to tròn." },
        { zh: "房间打扫得干干净净的。", pinyin: "Fángjiān dǎsǎo de gāngānjìngjìng de.", vi: "Căn phòng được quét dọn sạch sẽ tinh tươm." },
      ],
      exercises: [
        { kind: "choice", prompt: "孩子们___地去上学了。", options: ["很高兴高兴", "高高兴兴"], answer: 1 },
      ],
    },
    {
      slug: "so-uoc-luong", category: "特殊表达法 · 概数表达法", categoryVi: "Cách diễn đạt",
      title: "Số ước lượng: 几, 多", pattern: "几 + Lượng từ　·　Số tròn + 多 + Lượng từ",
      summary: "Nói số lượng khoảng chừng: vài, hơn mười, hơn một trăm.",
      explanation: [
        "几个人 = vài người (trong câu trần thuật 几 = vài). 十几个 = mười mấy.",
        "Số tròn chục/trăm + 多 + lượng từ: 二十多个 = hơn hai mươi cái, 一百多块 = hơn một trăm đồng.",
      ],
      examples: [
        { zh: "教室里有二十多个学生。", pinyin: "Jiàoshì li yǒu èrshí duō ge xuésheng.", vi: "Trong lớp có hơn hai mươi học sinh." },
        { zh: "我想买几本书。", pinyin: "Wǒ xiǎng mǎi jǐ běn shū.", vi: "Tôi muốn mua vài quyển sách." },
      ],
      exercises: [
        { kind: "order", tokens: ["这件", "衣服", "一百", "多", "块"], vi: "Cái áo này hơn một trăm tệ." },
      ],
    },
    {
      slug: "gioi-tu-cong-wang-gei", category: "介词 · 从 / 往 / 给 / 跟", categoryVi: "Giới từ",
      title: "Giới từ 从, 往, 给, 跟", pattern: "从 + Nơi/Thời gian　·　往 + Hướng　·　给 + Người　·　跟 + Người",
      summary: "Cụm giới từ đứng TRƯỚC động từ, khác trật tự tiếng Việt.",
      explanation: [
        "从 = từ: 我从越南来. 往 = về phía: 往前走 (đi thẳng về phía trước).",
        "给 = cho/đến (người nhận): 给妈妈打电话 = gọi điện cho mẹ. 跟 = với/cùng: 跟朋友去.",
      ],
      examples: [
        { zh: "我从八点到十二点上课。", pinyin: "Wǒ cóng bā diǎn dào shí'èr diǎn shàng kè.", vi: "Tôi học từ 8 giờ đến 12 giờ." },
        { zh: "到了学校往左走。", pinyin: "Dàole xuéxiào wǎng zuǒ zǒu.", vi: "Đến trường thì rẽ trái." },
        { zh: "晚上我给你打电话。", pinyin: "Wǎnshang wǒ gěi nǐ dǎ diànhuà.", vi: "Tối nay tôi gọi điện cho bạn." },
      ],
      exercises: [
        { kind: "order", tokens: ["我", "每天", "给", "妈妈", "打电话"], vi: "Mỗi ngày tôi gọi điện cho mẹ.", alts: [["每天", "我", "给", "妈妈", "打电话"]] },
        { kind: "choice", prompt: "他___中国来，是我的新同学。", options: ["往", "从", "给"], answer: 1 },
      ],
    },
  ],
};
