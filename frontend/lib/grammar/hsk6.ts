import type { GrammarLevelInfo } from "./types";

export const hsk6: GrammarLevelInfo = {
  level: "6", title: "HSK 6", stage: "Trung cấp", officialCount: 67,
  focus: "Lập luận chặt chẽ và văn viết: điều kiện loại trừ, khái quát, lựa chọn bắt buộc, mục đích, chuyển đề tài.",
  points: [
    {
      slug: "chufei-fouze", category: "复句 · 条件复句（排除）", categoryVi: "Câu phức",
      title: "除非……否则/才…… — trừ phi…", pattern: "除非 + Điều kiện duy nhất，否则/不然 + Hậu quả　·　除非 A，才 B",
      summary: "Chỉ khi có điều kiện này; nếu không sẽ có hậu quả.",
      explanation: [
        "除非你道歉，否则我不原谅你 = Trừ phi bạn xin lỗi, nếu không tôi không tha thứ.",
        "除非……才…… ≈ 只有……才……: 除非下大雨，比赛才会取消.",
      ],
      examples: [
        { zh: "除非他亲自来，否则这件事办不成。", pinyin: "Chúfēi tā qīnzì lái, fǒuzé zhè jiàn shì bàn bu chéng.", vi: "Trừ phi anh ấy đích thân đến, nếu không việc này không xong." },
      ],
      exercises: [
        { kind: "choice", prompt: "除非你答应我，___我不走。", options: ["否则", "而且", "因此"], answer: 0 },
      ],
    },
    {
      slug: "fanshi-dou", category: "复句 · 条件复句（周遍）", categoryVi: "Câu phức",
      title: "凡是……都…… — hễ là… đều…", pattern: "凡是 + Phạm vi，都 + Kết luận",
      summary: "Khái quát: mọi đối tượng thuộc phạm vi đều như nhau.",
      explanation: [
        "凡是参加比赛的人，都有礼物 = Hễ là người tham gia thi đều có quà.",
        "Phong cách viết, thông báo, quy định.",
      ],
      examples: [
        { zh: "凡是他说过的话，他都会做到。", pinyin: "Fánshì tā shuōguo de huà, tā dōu huì zuòdào.", vi: "Hễ là điều anh ấy đã nói, anh ấy đều làm được." },
      ],
      exercises: [
        { kind: "choice", prompt: "凡是年满十八岁的公民，___有选举权。", options: ["都", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "jiusuan-ye", category: "复句 · 让步复句", categoryVi: "Câu phức",
      title: "就算……也…… — cho dù… cũng…", pattern: "就算 + Giả thiết，也 + Kết quả",
      summary: "Như 即使 nhưng mang khẩu khí khẩu ngữ, mạnh.",
      explanation: [
        "就算你说得再好听，我也不信 = Cho dù bạn nói hay đến đâu, tôi cũng không tin.",
      ],
      examples: [
        { zh: "就算明天下雨，运动会也照常举行。", pinyin: "Jiùsuàn míngtiān xià yǔ, yùndònghuì yě zhàocháng jǔxíng.", vi: "Cho dù mai mưa, đại hội thể thao vẫn diễn ra bình thường." },
      ],
      exercises: [
        { kind: "choice", prompt: "就算失败了，___是一次宝贵的经验。", options: ["也", "就", "才"], answer: 0 },
      ],
    },
    {
      slug: "yaome-yaome", category: "复句 · 选择复句", categoryVi: "Câu phức",
      title: "要么……要么…… — hoặc là… hoặc là…", pattern: "要么 A，要么 B",
      summary: "Bắt buộc chọn một trong hai, không có lựa chọn thứ ba.",
      explanation: [
        "要么你去，要么我去 = Hoặc bạn đi, hoặc tôi đi (phải có một người).",
      ],
      examples: [
        { zh: "要么现在就出发，要么明天再说。", pinyin: "Yàome xiànzài jiù chūfā, yàome míngtiān zài shuō.", vi: "Hoặc xuất phát ngay bây giờ, hoặc để mai hãy tính." },
      ],
      exercises: [
        { kind: "choice", prompt: "___接受，要么拒绝，你得做个决定。", options: ["要么", "或者是", "不是"], answer: 0 },
      ],
    },
    {
      slug: "yibian-muc-dich", category: "复句 · 目的复句", categoryVi: "Câu phức",
      title: "以便 — để tiện cho, nhằm", pattern: "Hành động，以便 + Mục đích",
      summary: "Làm việc ở vế trước để vế sau dễ thực hiện; văn viết.",
      explanation: [
        "请留下电话，以便我们联系您 = Xin để lại số điện thoại để chúng tôi tiện liên hệ.",
        "Phân biệt 以免 (để tránh): 带上伞，以免淋雨.",
      ],
      examples: [
        { zh: "他每天记笔记，以便复习。", pinyin: "Tā měi tiān jì bǐjì, yǐbiàn fùxí.", vi: "Mỗi ngày anh ấy ghi chép để tiện ôn tập." },
      ],
      exercises: [
        { kind: "choice", prompt: "出门前检查一下门窗，___发生意外。", options: ["以便", "以免"], answer: 1, explain: "Mục đích là tránh điều xấu → 以免." },
      ],
    },
    {
      slug: "zhiyu", category: "介词 · 至于", categoryVi: "Giới từ",
      title: "至于 — còn về", pattern: "…，至于 + Chủ đề mới，…",
      summary: "Chuyển sang một chủ đề liên quan nhưng khác.",
      explanation: [
        "我们先定时间，至于地点，以后再说 = Ta chốt thời gian trước, còn địa điểm thì để sau.",
        "不至于 = chưa đến mức: 他不至于这么生气吧.",
      ],
      examples: [
        { zh: "我只负责翻译，至于内容，请问作者。", pinyin: "Wǒ zhǐ fùzé fānyì, zhìyú nèiróng, qǐng wèn zuòzhě.", vi: "Tôi chỉ phụ trách dịch, còn về nội dung xin hỏi tác giả." },
      ],
      exercises: [
        { kind: "choice", prompt: "我同意这个计划，___具体怎么做，大家再讨论。", options: ["至于", "关于", "对于"], answer: 0 },
      ],
    },
    {
      slug: "x-gui-x", category: "固定格式 · X归X，Y归Y", categoryVi: "Cấu trúc cố định",
      title: "X 归 X，Y 归 Y — chuyện nào ra chuyện nấy", pattern: "X + 归 + X，Y + 归 + Y",
      summary: "Tách bạch hai việc không nên lẫn lộn.",
      explanation: [
        "朋友归朋友，生意归生意 = Bạn bè là bạn bè, làm ăn là làm ăn.",
        "Biến thể gần nghĩa: X是X，Y是Y.",
      ],
      examples: [
        { zh: "玩笑归玩笑，工作还是要认真。", pinyin: "Wánxiào guī wánxiào, gōngzuò háishi yào rènzhēn.", vi: "Đùa thì đùa, công việc vẫn phải nghiêm túc." },
      ],
      exercises: [
        { kind: "order", tokens: ["感情", "归", "感情", "原则", "归", "原则"], vi: "Tình cảm là tình cảm, nguyên tắc là nguyên tắc." },
      ],
    },
    {
      slug: "tou-le", category: "句子成分 · 程度补语（透）", categoryVi: "Bổ ngữ",
      title: "V/Adj + 透了 — … thấu, hoàn toàn", pattern: "V/Adj + 透 + 了",
      summary: "Mức độ triệt để, thường với nghĩa tiêu cực.",
      explanation: [
        "这个人坏透了 = Người này xấu xa hết mức. 衣服湿透了 = quần áo ướt sũng.",
        "看透 / 想透 = nhìn thấu / nghĩ thấu (hiểu rõ bản chất).",
      ],
      examples: [
        { zh: "下了一场大雨，我全身都湿透了。", pinyin: "Xiàle yì cháng dà yǔ, wǒ quánshēn dōu shītòu le.", vi: "Một trận mưa to, tôi ướt sũng cả người." },
      ],
      exercises: [
        { kind: "choice", prompt: "这件事真让人失望___了。", options: ["透", "完", "好"], answer: 0 },
      ],
    },
    {
      slug: "suo-v-de", category: "助词 · 所", categoryVi: "Trợ từ",
      title: "所 + V + 的 — điều mà…", pattern: "(Chủ ngữ) + 所 + V + 的 (+ N)",
      summary: "Danh từ hóa động từ, văn viết trang trọng.",
      explanation: [
        "这正是我所希望的 = Đây chính là điều tôi mong muốn.",
        "我们所知道的情况 = Tình hình mà chúng ta biết.",
      ],
      examples: [
        { zh: "这不是大家所期待的结果。", pinyin: "Zhè bú shì dàjiā suǒ qīdài de jiéguǒ.", vi: "Đây không phải kết quả mà mọi người mong đợi." },
      ],
      exercises: [
        { kind: "order", tokens: ["这", "就是", "我", "所", "想", "的"], vi: "Đây chính là điều tôi nghĩ." },
      ],
    },
  ],
};
