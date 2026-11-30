import type { GrammarLevelInfo } from "./types";

export const hsk5: GrammarLevelInfo = {
  level: "5", title: "HSK 5", stage: "Trung cấp",
  focus: "Diễn đạt sắc thái: giả thiết bất ngờ, nhượng bộ cực đoan, kết quả trái ngược, so sánh ví von và mốc thời gian.",
  points: [
    {
      slug: "yidan-jiu", category: "复句 · 假设复句", categoryVi: "Câu phức",
      title: "一旦……就…… — một khi… thì…", pattern: "一旦 + Sự việc (chưa chắc xảy ra)，就 + Hệ quả",
      summary: "Khi một việc (thường quan trọng, khó đảo ngược) xảy ra thì sẽ dẫn đến hệ quả.",
      explanation: [
        "一旦失去，就很难再找回来 = Một khi đã mất thì rất khó tìm lại.",
        "Hệ quả thường nghiêm trọng hoặc lâu dài, sắc thái trang trọng hơn 如果.",
      ],
      examples: [
        { zh: "一旦养成习惯，就很难改。", pinyin: "Yídàn yǎngchéng xíguàn, jiù hěn nán gǎi.", vi: "Một khi đã thành thói quen thì rất khó sửa." },
        { zh: "一旦发生火灾，请马上离开。", pinyin: "Yídàn fāshēng huǒzāi, qǐng mǎshàng líkāi.", vi: "Một khi xảy ra hỏa hoạn, xin hãy rời đi ngay." },
      ],
      exercises: [
        { kind: "choice", prompt: "___决定了，就不要后悔。", options: ["一旦", "虽然", "除非"], answer: 0 },
      ],
    },
    {
      slug: "napa-ye", category: "复句 · 让步复句", categoryVi: "Câu phức",
      title: "哪怕……也…… — cho dù… (thậm chí) cũng…", pattern: "哪怕 + Tình huống cực đoan，也 + Quyết tâm",
      summary: "Giống 即使 nhưng nhấn tình huống rất cực đoan, giọng khẩu ngữ, quyết tâm.",
      explanation: [
        "哪怕只有一点希望，我们也不放弃 = Dù chỉ còn chút hy vọng, chúng ta cũng không bỏ cuộc.",
      ],
      examples: [
        { zh: "哪怕再忙，他也会给妈妈打电话。", pinyin: "Nǎpà zài máng, tā yě huì gěi māma dǎ diànhuà.", vi: "Dù bận đến đâu, anh ấy cũng gọi điện cho mẹ." },
        { zh: "哪怕只有一个人支持我，我也要做。", pinyin: "Nǎpà zhǐ yǒu yí ge rén zhīchí wǒ, wǒ yě yào zuò.", vi: "Dù chỉ một người ủng hộ, tôi cũng sẽ làm." },
      ],
      exercises: [
        { kind: "choice", prompt: "哪怕下再大的雨，比赛___照常进行。", options: ["也", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "budan-bu-faner", category: "复句 · 递进复句（反递）", categoryVi: "Câu phức",
      title: "不但不/没……反而…… — chẳng những không… ngược lại còn…", pattern: "不但不/没 + A，反而 + B (trái kỳ vọng)",
      summary: "Kết quả đi ngược điều người ta mong đợi.",
      explanation: [
        "吃了药，病不但没好，反而更重了 = Uống thuốc rồi, bệnh chẳng những không khỏi mà còn nặng hơn.",
        "反而 cũng dùng một mình: 他没生气，反而笑了.",
      ],
      examples: [
        { zh: "他不但没生气，反而笑了。", pinyin: "Tā búdàn méi shēngqì, fǎn'ér xiào le.", vi: "Anh ấy chẳng những không giận, ngược lại còn cười." },
        { zh: "风不但没停，反而越来越大了。", pinyin: "Fēng búdàn méi tíng, fǎn'ér yuè lái yuè dà le.", vi: "Gió chẳng những không ngừng, trái lại càng lúc càng mạnh." },
      ],
      exercises: [
        { kind: "choice", prompt: "我帮了他，他不但不感谢，___怪我。", options: ["而且", "反而", "所以"], answer: 1 },
      ],
    },
    {
      slug: "yaoburan", category: "复句 · 假设复句（否定）", categoryVi: "Câu phức",
      title: "要不然 / 不然 — nếu không thì", pattern: "Vế 1 (lời khuyên)，要不然/不然 + Hậu quả",
      summary: "Nêu hậu quả xấu nếu không làm theo vế trước.",
      explanation: [
        "快走吧，要不然就迟到了 = Đi nhanh lên, không thì muộn mất.",
        "否则 cùng nghĩa, trang trọng hơn (HSK 4–6).",
      ],
      examples: [
        { zh: "多穿点儿，不然会感冒的。", pinyin: "Duō chuān diǎnr, bùrán huì gǎnmào de.", vi: "Mặc thêm chút đi, không thì sẽ bị cảm đấy." },
        { zh: "幸亏你提醒我，要不然我就忘了。", pinyin: "Xìngkuī nǐ tíxǐng wǒ, yàoburán wǒ jiù wàng le.", vi: "May mà bạn nhắc, không thì tôi quên mất rồi." },
      ],
      exercises: [
        { kind: "choice", prompt: "你得早点出发，___赶不上飞机。", options: ["要不然", "既然", "而且"], answer: 0 },
      ],
    },
    {
      slug: "yiner-kejian", category: "复句 · 因果复句（书面）", categoryVi: "Câu phức",
      title: "因而 / 可见 — vì vậy / có thể thấy", pattern: "Nguyên nhân，因而 + Kết quả　·　Sự thật，可见 + Kết luận",
      summary: "Từ nối nhân quả và suy luận dùng trong văn viết.",
      explanation: [
        "因而 ≈ 所以 nhưng trang trọng: 他平时不努力，因而没考好.",
        "可见 = từ đó có thể thấy, dùng để rút ra kết luận: 大家都来了，可见这个活动很受欢迎.",
      ],
      examples: [
        { zh: "这里交通方便，因而房价很高。", pinyin: "Zhèlǐ jiāotōng fāngbiàn, yīn'ér fángjià hěn gāo.", vi: "Giao thông ở đây thuận tiện, vì vậy giá nhà rất cao." },
        { zh: "他连饭都没吃，可见有多忙。", pinyin: "Tā lián fàn dōu méi chī, kějiàn yǒu duō máng.", vi: "Anh ấy ngay cả cơm cũng chưa ăn, đủ thấy bận thế nào." },
      ],
      exercises: [
        { kind: "choice", prompt: "他每次都提前到，___他是个很守时的人。", options: ["可见", "因为", "虽然"], answer: 0 },
      ],
    },
    {
      slug: "bude-liao", category: "句子成分 · 程度补语", categoryVi: "Bổ ngữ",
      title: "Adj + 得不得了 — … hết sức", pattern: "Adj/Động từ tâm lý + 得不得了",
      summary: "Mức độ cực cao, đậm chất khẩu ngữ; nâng cấp từ 死了/得厉害 (HSK 4).",
      explanation: [
        "他高兴得不得了 = Anh ấy vui hết sức. 急得不得了 = sốt ruột vô cùng.",
        "So với 死了 (HSK 4, thường tiêu cực), 得不得了 dùng được cho cả cảm xúc tích cực lẫn tiêu cực.",
      ],
      examples: [
        { zh: "听说要放假，孩子们高兴得不得了。", pinyin: "Tīngshuō yào fàng jià, háizimen gāoxìng de bùdéliǎo.", vi: "Nghe nói sắp được nghỉ, bọn trẻ vui hết sức." },
        { zh: "孩子找不到了，妈妈急得不得了。", pinyin: "Háizi zhǎo bu dào le, māma jí de bùdéliǎo.", vi: "Không tìm thấy con, người mẹ sốt ruột vô cùng." },
      ],
      exercises: [
        { kind: "choice", prompt: "考试通过了，她激动___。", options: ["得不得了", "不得了得", "得很不"], answer: 0 },
      ],
    },
    {
      slug: "xiang-shide", category: "助词 · 似的", categoryVi: "Trợ từ",
      title: "像……似的 — giống như là…", pattern: "(像/好像) + N/V + 似的",
      summary: "So sánh ví von hoặc phỏng đoán.",
      explanation: [
        "他高兴得像个孩子似的 = Anh ấy vui như một đứa trẻ.",
        "好像……似的 diễn tả phỏng đoán: 他好像生病了似的.",
      ],
      examples: [
        { zh: "她的脸红得像苹果似的。", pinyin: "Tā de liǎn hóng de xiàng píngguǒ shìde.", vi: "Mặt cô ấy đỏ như quả táo." },
        { zh: "他好像什么都知道似的。", pinyin: "Tā hǎoxiàng shénme dōu zhīdào shìde.", vi: "Anh ta làm như cái gì cũng biết vậy." },
      ],
      exercises: [
        { kind: "choice", prompt: "雪下得那么大，地上像铺了一层白布___。", options: ["似的", "的话", "而已"], answer: 0 },
      ],
    },
    {
      slug: "zicong-yilai", category: "介词 · 自从 / 固定格式 ……以来", categoryVi: "Giới từ",
      title: "自从……以来 / 以后 — kể từ khi…", pattern: "自从 + Mốc thời gian/Sự việc + (以来/以后)，…",
      summary: "Từ một mốc trong quá khứ đến nay.",
      explanation: [
        "自从来到中国以后，我的汉语进步很快 = Kể từ khi đến Trung Quốc, tiếng Trung của tôi tiến bộ nhanh.",
        "自从 chỉ dùng với mốc quá khứ; tương lai dùng 从……起: 从明天起.",
      ],
      examples: [
        { zh: "自从开始跑步以来，他的身体好多了。", pinyin: "Zìcóng kāishǐ pǎo bù yǐlái, tā de shēntǐ hǎo duō le.", vi: "Kể từ khi bắt đầu chạy bộ, sức khỏe anh ấy tốt hơn nhiều." },
      ],
      exercises: [
        { kind: "choice", prompt: "___明天起，我每天六点起床。", options: ["自从", "从"], answer: 1, explain: "Mốc tương lai → 从……起." },
      ],
    },
    {
      slug: "ba-yi-dong", category: "特殊句型 · “把”字句（把+O+一+V）", categoryVi: "Câu đặc biệt",
      title: "把 + O + 一 + V — động tác nhanh, dứt khoát", pattern: "Chủ ngữ + 把 + O + 一 + V，(Vế sau)",
      summary: "Miêu tả một động tác ngắn, đột ngột, thường kéo theo hành động/tình huống kế tiếp.",
      explanation: [
        "他把门一关，就走了 = Anh ấy đóng sập cửa một cái rồi bỏ đi.",
        "Thường dùng trong văn kể chuyện để tạo nhịp nhanh.",
      ],
      examples: [
        { zh: "她把书一放，就跑出去了。", pinyin: "Tā bǎ shū yí fàng, jiù pǎo chuqu le.", vi: "Cô ấy đặt sách xuống một cái là chạy ra ngoài." },
      ],
      exercises: [
        { kind: "order", tokens: ["他", "把", "手", "一", "挥", "就", "走", "了"], vi: "Anh ấy vẫy tay một cái rồi đi." },
      ],
    },
  ],
};
