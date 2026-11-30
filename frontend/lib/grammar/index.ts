import type { GrammarLevel, GrammarLevelInfo, GrammarPoint } from "./types";
import { hsk1 } from "./hsk1";
import { hsk2 } from "./hsk2";
import { hsk3 } from "./hsk3";
import { hsk4 } from "./hsk4";
import { hsk5 } from "./hsk5";
import { hsk6 } from "./hsk6";
import { hsk79 } from "./hsk7-9";

export type { GrammarLevel, GrammarLevelInfo, GrammarPoint } from "./types";

export const grammarLevels: GrammarLevelInfo[] = [hsk1, hsk2, hsk3, hsk4, hsk5, hsk6, hsk79];

// Nguồn chính: đề cương thi HSK 3.0 mà bộ 《新HSK教程》 (FLTRP × CTI, 2026) bám theo.
// Phân loại (category) giữ cách gọi của chuẩn nền GF0025-2021.
export const GRAMMAR_SOURCE = {
  name: "《新版HSK考试大纲》 · 语法大纲 (11/2025)",
  publisher: "Trung tâm Khảo thí Hán ngữ Quốc tế (CTI) — đơn vị tổ chức thi HSK",
  url: "https://www.chinesetest.cn/syllabus",
  textbook: "《新HSK教程》 New HSK Course (Ngoại ngữ Giáo dục & Nghiên cứu FLTRP × CTI, 2026)",
  standard: { name: "《国际中文教育中文水平等级标准》GF0025-2021", url: "http://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/t20210329_523304.html" },
};

export function grammarLevel(level: string) {
  return grammarLevels.find(l => l.level === level);
}

export function grammarPoint(level: string, slug: string): { info: GrammarLevelInfo; point: GrammarPoint; index: number } | undefined {
  const info = grammarLevel(level);
  const index = info?.points.findIndex(p => p.slug === slug) ?? -1;
  return info && index >= 0 ? { info, point: info.points[index], index } : undefined;
}

/** Nhóm điểm ngữ pháp theo tên nhóm tiếng Việt, giữ thứ tự xuất hiện. */
export function groupByCategory(points: GrammarPoint[]) {
  const groups = new Map<string, GrammarPoint[]>();
  for (const point of points) groups.set(point.categoryVi, [...(groups.get(point.categoryVi) ?? []), point]);
  return [...groups];
}

export function isGrammarLevel(value: string): value is GrammarLevel {
  return grammarLevels.some(l => l.level === value);
}
