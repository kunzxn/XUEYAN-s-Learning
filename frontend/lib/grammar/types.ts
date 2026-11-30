// Điểm ngữ pháp theo khung 《国际中文教育中文水平等级标准》(GF0025-2021), Phụ lục A “语法等级大纲”.
// Danh mục và phân loại (category) lấy theo chuẩn; giải thích, ví dụ và bài tập do XUEYAN tự biên soạn bằng tiếng Việt.
export type GrammarLevel = "1" | "2" | "3" | "4" | "5" | "6" | "7-9";

export type GrammarExample = { zh: string; pinyin: string; vi: string };

export type GrammarExercise =
  /** Chọn từ điền vào chỗ trống “___” trong câu. */
  | { kind: "choice"; prompt: string; options: string[]; answer: number; explain?: string }
  /** Sắp xếp các cụm từ thành câu đúng. `tokens` là thứ tự đúng; `alts` là các thứ tự khác cũng đúng. */
  | { kind: "order"; tokens: string[]; vi: string; alts?: string[][] };

export type GrammarPoint = {
  slug: string;
  /** Nhóm theo chuẩn, ví dụ “复句 · 转折” → hiển thị cùng tên Việt. */
  category: string;
  categoryVi: string;
  title: string;
  /** Công thức cấu trúc, ví dụ “A 比 B + Tính từ”. */
  pattern: string;
  summary: string;
  explanation: string[];
  notes?: string[];
  examples: GrammarExample[];
  exercises: GrammarExercise[];
};

export type GrammarLevelInfo = {
  level: GrammarLevel;
  title: string;
  stage: string;
  /** Số điểm ngữ pháp của cấp trong đề cương thi HSK 3.0 (CTI, 11/2025); để trống khi chưa đối chiếu được. */
  syllabusCount?: number;
  /** Tập giáo trình 《新HSK教程》 (FLTRP × CTI, 2026) tương ứng, nếu đã phát hành. */
  textbook?: string;
  focus: string;
  points: GrammarPoint[];
};
