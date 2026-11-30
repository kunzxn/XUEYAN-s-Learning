import type { GrammarLevelInfo } from "./types";

export const hsk79: GrammarLevelInfo = {
  level: "7-9", title: "HSK 7–9", stage: "Cao cấp", officialCount: 148,
  focus: "Văn viết học thuật và tranh luận: lựa chọn, tăng tiến tu từ, giả thiết văn ngôn, so sánh với 于, các cấu trúc kết luận.",
  points: [
    {
      slug: "ningke-yebu", category: "复句 · 选择复句（取舍）", categoryVi: "Câu phức",
      title: "宁可……也不…… / 与其……不如……", pattern: "宁可 A，也不 B　·　与其 A，不如 B",
      summary: "Cân nhắc hai phương án và chọn một.",
      explanation: [
        "宁可 A 也不 B: thà chịu A (bất lợi) chứ không làm B — 我宁可走路，也不坐他的车.",
        "与其 A 不如 B: A không bằng B, nên chọn B — 与其抱怨，不如行动.",
      ],
      examples: [
        { zh: "他宁可饿着，也不吃不健康的东西。", pinyin: "Tā nìngkě èzhe, yě bù chī bú jiànkāng de dōngxi.", vi: "Anh ấy thà nhịn đói chứ không ăn đồ không lành mạnh." },
        { zh: "与其在家等，不如出去找找。", pinyin: "Yǔqí zài jiā děng, bùrú chūqu zhǎozhao.", vi: "Thay vì ở nhà chờ, chi bằng ra ngoài tìm." },
      ],
      exercises: [
        { kind: "choice", prompt: "与其浪费时间，___早点开始。", options: ["不如", "也不", "而且"], answer: 0 },
        { kind: "choice", prompt: "我宁可加班，___把工作留到明天。", options: ["也不", "不如", "而是"], answer: 0 },
      ],
    },
    {
      slug: "shangqie-hekuang", category: "复句 · 递进复句（衬托）", categoryVi: "Câu phức",
      title: "……尚且……，何况…… — … còn…, huống hồ…", pattern: "A 尚且 + Kết luận，(更)何况 B",
      summary: "Lấy trường hợp A để suy ra B càng phải như vậy.",
      explanation: [
        "大人尚且做不到，何况孩子呢？ = Người lớn còn không làm được, huống hồ trẻ con?",
      ],
      examples: [
        { zh: "专家尚且没有把握，何况我们这些外行？", pinyin: "Zhuānjiā shàngqiě méiyǒu bǎwò, hékuàng wǒmen zhèxiē wàiháng?", vi: "Chuyên gia còn không chắc chắn, huống hồ những người ngoại đạo như chúng ta?" },
      ],
      exercises: [
        { kind: "choice", prompt: "这道题老师尚且要想很久，___学生呢？", options: ["何况", "况且", "而且"], answer: 0 },
      ],
    },
    {
      slug: "bieshuo-lian", category: "复句 · 递进复句", categoryVi: "Câu phức",
      title: "别说……，连……都…… — đừng nói…, ngay cả… cũng…", pattern: "别说 A，(就是/连) B 也/都 …",
      summary: "Phủ định cả trường hợp dễ hơn để nhấn mạnh trường hợp khó.",
      explanation: [
        "别说出国了，他连省都没出过 = Đừng nói ra nước ngoài, ngay cả ra khỏi tỉnh anh ấy còn chưa từng.",
        "Biến thể: ……，更不用说……了.",
      ],
      examples: [
        { zh: "别说英语了，他连中文报纸都看不懂。", pinyin: "Biéshuō Yīngyǔ le, tā lián Zhōngwén bàozhǐ dōu kàn bu dǒng.", vi: "Đừng nói tiếng Anh, ngay cả báo tiếng Trung anh ấy còn đọc không hiểu." },
      ],
      exercises: [
        { kind: "choice", prompt: "别说一个月了，他___一天都坚持不了。", options: ["连", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "tangruo-jiashi", category: "复句 · 假设复句（书面）", categoryVi: "Câu phức",
      title: "倘若 / 假使 / 纵使 — nếu như / cho dù (văn viết)", pattern: "倘若/假使 + Giả thiết，(就) …　·　纵使 + Giả thiết，也 …",
      summary: "Các từ giả thiết, nhượng bộ mang phong cách văn viết.",
      explanation: [
        "倘若 = 假使 ≈ 如果 (trang trọng). 纵使 ≈ 即使 (văn chương).",
      ],
      examples: [
        { zh: "倘若有任何问题，请及时与我们联系。", pinyin: "Tǎngruò yǒu rènhé wèntí, qǐng jíshí yǔ wǒmen liánxì.", vi: "Nếu có bất kỳ vấn đề gì, xin kịp thời liên hệ với chúng tôi." },
        { zh: "纵使困难重重，我们也绝不放弃。", pinyin: "Zòngshǐ kùnnan chóngchóng, wǒmen yě jué bú fàngqì.", vi: "Cho dù khó khăn chồng chất, chúng ta cũng tuyệt không bỏ cuộc." },
      ],
      exercises: [
        { kind: "choice", prompt: "纵使前路艰难，我们___要走下去。", options: ["也", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "adj-yu-b", category: "特殊句型 · 比较句（A+Adj+于+B）", categoryVi: "Câu so sánh",
      title: "A + Adj + 于 + B — so sánh văn viết", pattern: "A + Tính từ đơn âm + 于 + B",
      summary: "Dạng so sánh trang trọng: 高于, 低于, 大于, 多于.",
      explanation: [
        "今年的收入高于去年 = Thu nhập năm nay cao hơn năm ngoái.",
        "Hay gặp trong báo cáo, số liệu: 不低于百分之五十 = không dưới 50%.",
      ],
      examples: [
        { zh: "人民的利益高于一切。", pinyin: "Rénmín de lìyì gāo yú yíqiè.", vi: "Lợi ích của nhân dân cao hơn tất cả." },
        { zh: "本月销售额略低于预期。", pinyin: "Běn yuè xiāoshòu'é lüè dī yú yùqī.", vi: "Doanh số tháng này hơi thấp hơn dự kiến." },
      ],
      exercises: [
        { kind: "choice", prompt: "报名人数远远多___计划人数。", options: ["于", "比", "过于"], answer: 0 },
      ],
    },
    {
      slug: "wulun-yufou", category: "复句 · 条件复句", categoryVi: "Câu phức",
      title: "无论……与否，都…… — dù … hay không", pattern: "无论 + V/Adj + 与否，都 …",
      summary: "与否 = hay không, dạng văn viết của V不V.",
      explanation: [
        "无论成功与否，我都尽力了 = Dù thành công hay không, tôi đã cố hết sức.",
      ],
      examples: [
        { zh: "无论你同意与否，会议都将按时举行。", pinyin: "Wúlùn nǐ tóngyì yǔfǒu, huìyì dōu jiāng ànshí jǔxíng.", vi: "Dù bạn có đồng ý hay không, cuộc họp vẫn sẽ diễn ra đúng giờ." },
      ],
      exercises: [
        { kind: "choice", prompt: "无论成功___，这都是一次难得的经历。", options: ["与否", "不否", "而已"], answer: 0 },
      ],
    },
    {
      slug: "wufei-eryi", category: "语气助词 · 罢了 / 固定格式 无非……罢了", categoryVi: "Trợ từ ngữ khí",
      title: "无非/不过/只是……罢了/而已 — chỉ là… mà thôi", pattern: "无非/不过/只是 + … + 罢了/而已",
      summary: "Hạ thấp mức độ, coi điều gì đó là không đáng kể.",
      explanation: [
        "我只是开个玩笑罢了 = Tôi chỉ đùa thôi mà.",
        "他说这些，无非是想让你帮忙 = Anh ta nói vậy chẳng qua là muốn bạn giúp mà thôi.",
      ],
      examples: [
        { zh: "这不过是个小问题而已。", pinyin: "Zhè búguò shì ge xiǎo wèntí éryǐ.", vi: "Đây chẳng qua chỉ là vấn đề nhỏ thôi." },
      ],
      exercises: [
        { kind: "choice", prompt: "我不过随便说说___，你别当真。", options: ["罢了", "似的", "的话"], answer: 0 },
      ],
    },
    {
      slug: "moguo-yu", category: "固定格式 · 莫过于 / 不亚于", categoryVi: "Cấu trúc cố định",
      title: "莫过于 / 不亚于 — không gì bằng / không kém", pattern: "…最…的，莫过于 + N　·　A + 不亚于 + B",
      summary: "So sánh cực cấp và ngang hàng kiểu văn viết.",
      explanation: [
        "人生最大的快乐，莫过于做自己喜欢的事 = Niềm vui lớn nhất đời người không gì bằng làm việc mình thích.",
        "他的水平不亚于专业选手 = Trình độ của anh ấy không kém vận động viên chuyên nghiệp.",
      ],
      examples: [
        { zh: "学习语言最好的方法，莫过于多听多说。", pinyin: "Xuéxí yǔyán zuì hǎo de fāngfǎ, mòguò yú duō tīng duō shuō.", vi: "Cách học ngoại ngữ tốt nhất không gì bằng nghe nhiều nói nhiều." },
      ],
      exercises: [
        { kind: "choice", prompt: "这位业余画家的作品___专业画家。", options: ["不亚于", "莫过于", "不如于"], answer: 0 },
      ],
    },
    {
      slug: "yizhiyu", category: "复句 · 因果复句（结果）", categoryVi: "Câu phức",
      title: "以至(于) — đến nỗi", pattern: "Nguyên nhân / mức độ，以至(于) + Kết quả",
      summary: "Mức độ của vế trước dẫn đến một kết quả (thường không mong muốn).",
      explanation: [
        "他太专心了，以至于没听见有人叫他 = Anh ấy quá chăm chú đến nỗi không nghe thấy có người gọi.",
      ],
      examples: [
        { zh: "雨下得很大，以至于很多航班被取消了。", pinyin: "Yǔ xià de hěn dà, yǐzhìyú hěn duō hángbān bèi qǔxiāo le.", vi: "Mưa to đến nỗi nhiều chuyến bay bị hủy." },
      ],
      exercises: [
        { kind: "choice", prompt: "他工作太投入，___忘了吃午饭。", options: ["以至于", "以便", "以免"], answer: 0 },
      ],
    },
  ],
};
