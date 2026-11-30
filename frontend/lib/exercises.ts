import type { CatalogWord } from "@/components/screens/HskScreens";

export type ExerciseType = "flashcard" | "meaning-choice" | "hanzi-choice" | "listen-choice" | "pinyin-input" | "tone-choice";
export type ExerciseOption = CatalogWord;
export type Exercise = { wordId: number; type: ExerciseType; isNew: boolean; options: ExerciseOption[] };
export type ExerciseAnswer = { exercise: ExerciseType; correct: boolean; rating: number; durationMs: number; chosen?: string; toneless?: boolean; hinted?: boolean };

export const EXERCISE_LABELS: Record<ExerciseType, string> = {
  "flashcard": "Thẻ lật",
  "meaning-choice": "Chọn nghĩa",
  "hanzi-choice": "Nhớ chữ Hán",
  "listen-choice": "Nghe chọn chữ",
  "pinyin-input": "Gõ pinyin",
  "tone-choice": "Thanh điệu",
};

export function meaningOf(word: Pick<CatalogWord, "meaningVi" | "meaningEn">) {
  return word.meaningVi ?? word.meaningEn ?? "Chưa có nghĩa";
}

/**
 * Đổi kết quả tự chấm thành mức 1–4 cho lịch ôn: sai → Quên; đúng nhưng cần gợi ý hoặc thiếu thanh điệu → Khó;
 * đúng nhanh → Dễ; còn lại → Nhớ. Bài gõ được thêm thời gian vì gõ chậm hơn bấm chọn.
 */
export function ratingFor(correct: boolean, durationMs: number, { typed = false, hinted = false, toneless = false } = {}) {
  if (!correct) return 1;
  if (hinted || toneless) return 2;
  return durationMs <= (typed ? 9000 : 5000) ? 4 : 3;
}

export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "zh-CN"; utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
  return true;
}
