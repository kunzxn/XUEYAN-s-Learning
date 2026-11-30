"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import type { GrammarExercise } from "@/lib/grammar/types";
import g from "./grammar.module.css";

// Tiến độ ngữ pháp chỉ là tiện ích trên thiết bị này (localStorage); không thay cho tiến độ học trên tài khoản.
const KEY = "xueyan-grammar-done-v1";
const listeners = new Set<() => void>();
function readDone(): string {
  try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
function parse(raw: string): Set<string> {
  try { const list = JSON.parse(raw); return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : []); } catch { return new Set(); }
}
function useDone() {
  const raw = useSyncExternalStore(subscribe, readDone, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}
function markDone(id: string) {
  const done = parse(readDone()); if (done.has(id)) return;
  done.add(id);
  try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* chế độ riêng tư: bỏ qua, chỉ mất dấu tick */ }
  listeners.forEach(l => l());
}
const doneId = (level: string, slug: string) => `${level}/${slug}`;

export function GrammarDoneMark({ level, slug }: { level: string; slug: string }) {
  const done = useDone().has(doneId(level, slug));
  return done ? <span className={g.done} title="Đã luyện xong"><Check size={16} aria-hidden="true" /><span className={g.srOnly}>Đã luyện xong</span></span> : <span className={g.donePlaceholder} aria-hidden="true" />;
}

export function GrammarLevelProgress({ level, slugs, detailed = false }: { level: string; slugs: string[]; detailed?: boolean }) {
  const done = useDone();
  const count = slugs.filter(slug => done.has(doneId(level, slug))).length;
  if (!detailed) return count ? <span className={g.levelDone}>Đã luyện {count}/{slugs.length}</span> : null;
  return <div className={g.progress}>
    <progress max={slugs.length} value={count} aria-label="Tiến độ ngữ pháp cấp này" />
    <span>Đã luyện <strong>{count}/{slugs.length}</strong> bài trên thiết bị này</span>
  </div>;
}

// Xáo trộn ổn định theo chuỗi khóa: server và trình duyệt cho cùng kết quả, không lệch khi hydrate.
function seededShuffle<T>(items: T[], seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const list = items.map((item, i) => ({ item, i }));
  for (let i = list.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

type Result = { correct: boolean } | null;

// “（…）” nghĩa là để trống; “A…B” điền vào hai chỗ trống lần lượt.
const pieces = (option: string) => option.startsWith("（") ? [""] : option.split("…");
function fillBlank(prompt: string, option: string) {
  const parts = pieces(option);
  let i = 0;
  return prompt.replace(/___/g, () => parts[Math.min(i++, parts.length - 1)]);
}

function ChoiceExercise({ exercise, id, onResult }: { exercise: Extract<GrammarExercise, { kind: "choice" }>; id: string; onResult: (r: Result) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const segments = exercise.prompt.split("___");
  return <div className={g.exercise}>
    <p className={g.prompt} lang="zh-Hans">
      {segments.map((seg, i) => <span key={i}>{seg}{i < segments.length - 1 && <span className={g.blank} data-state={answered ? (picked === exercise.answer ? "right" : "wrong") : undefined}>{answered ? (pieces(exercise.options[exercise.answer])[i] || "∅") : "＿＿"}</span>}</span>)}
    </p>
    <div className={g.options} role="group" aria-label="Chọn đáp án">
      {exercise.options.map((option, i) => <button key={`${id}-${i}`} type="button" className={g.option} disabled={answered} lang={option.startsWith("（") ? "vi" : "zh-Hans"}
        data-state={!answered ? undefined : i === exercise.answer ? "right" : i === picked ? "wrong" : "idle"}
        onClick={() => { setPicked(i); onResult({ correct: i === exercise.answer }); }}>{option}</button>)}
    </div>
    {answered && <p className={g.feedback} role="status" data-state={picked === exercise.answer ? "right" : "wrong"}>
      {picked === exercise.answer ? "Chính xác!" : <>Chưa đúng. Câu đúng: <span lang="zh-Hans">{fillBlank(exercise.prompt, exercise.options[exercise.answer])}</span></>}
      {exercise.explain && <small>{exercise.explain}</small>}
    </p>}
  </div>;
}

function OrderExercise({ exercise, id, onResult }: { exercise: Extract<GrammarExercise, { kind: "order" }>; id: string; onResult: (r: Result) => void }) {
  const pool = useMemo(() => {
    const shuffled = seededShuffle(exercise.tokens, id);
    // Không bao giờ hiện sẵn đúng thứ tự.
    return shuffled.every((x, i) => x.i === i) ? [...shuffled.slice(1), shuffled[0]] : shuffled;
  }, [exercise.tokens, id]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [result, setResult] = useState<Result>(null);
  const sentence = chosen.map(i => exercise.tokens[i]);
  const valid = [exercise.tokens, ...(exercise.alts ?? [])].some(order => order.join("") === sentence.join(""));
  function check() { const r = { correct: valid }; setResult(r); onResult(r); }
  function reset() { setChosen([]); setResult(null); onResult(null); }
  return <div className={g.exercise}>
    <p className={g.vi}>“{exercise.vi}”</p>
    <div className={g.answerLine} data-state={result ? (result.correct ? "right" : "wrong") : undefined} aria-live="polite" lang="zh-Hans">
      {sentence.length ? chosen.map((tokenIndex, i) => <button key={`${tokenIndex}`} type="button" className={g.token} disabled={!!result} onClick={() => setChosen(chosen.filter((_, k) => k !== i))} aria-label={`Bỏ ${exercise.tokens[tokenIndex]}`}>{exercise.tokens[tokenIndex]}</button>) : <span className={g.placeholder}>Chạm các mảnh bên dưới theo đúng thứ tự</span>}
    </div>
    <div className={g.tokens} role="group" aria-label="Các mảnh câu" lang="zh-Hans">
      {pool.map(({ item, i }) => <button key={`${id}-${i}`} type="button" className={g.token} disabled={chosen.includes(i) || !!result} onClick={() => setChosen([...chosen, i])}>{item}</button>)}
    </div>
    <div className={g.row}>
      {!result ? <Button disabled={chosen.length !== exercise.tokens.length} onClick={check}>Kiểm tra</Button> : <Button secondary onClick={reset}><RotateCcw size={16} aria-hidden="true" /> Làm lại</Button>}
      {!result && chosen.length > 0 && <Button secondary onClick={() => setChosen([])}>Xóa</Button>}
    </div>
    {result && <p className={g.feedback} role="status" data-state={result.correct ? "right" : "wrong"}>
      {result.correct ? "Chính xác!" : <>Chưa đúng. Câu đúng: <span lang="zh-Hans">{exercise.tokens.join("")}。</span></>}
    </p>}
  </div>;
}

export function GrammarPractice({ level, slug, exercises }: { level: string; slug: string; exercises: GrammarExercise[] }) {
  const [results, setResults] = useState<Result[]>(() => exercises.map(() => null));
  const answered = results.filter(Boolean).length, correct = results.filter(r => r?.correct).length;
  function record(i: number, r: Result) {
    const next = results.map((x, k) => k === i ? r : x);
    setResults(next);
    // Hoàn thành = làm hết các câu và đúng ít nhất 2/3.
    const done = next.filter(Boolean).length, right = next.filter(x => x?.correct).length;
    if (done === exercises.length && right / exercises.length >= 2 / 3) markDone(doneId(level, slug));
  }
  return <div className={g.practice}>
    <ol className={g.exerciseList}>
      {exercises.map((exercise, i) => <li key={`${slug}-${i}`}>
        <span className={g.exerciseKind}>{exercise.kind === "choice" ? "Chọn từ điền vào chỗ trống" : "Sắp xếp thành câu"}</span>
        {exercise.kind === "choice"
          ? <ChoiceExercise exercise={exercise} id={`${slug}-${i}`} onResult={r => record(i, r)} />
          : <OrderExercise exercise={exercise} id={`${slug}-${i}`} onResult={r => record(i, r)} />}
      </li>)}
    </ol>
    {answered === exercises.length && <p className={g.score} role="status" data-state={correct / exercises.length >= 2 / 3 ? "right" : "wrong"}>
      {correct / exercises.length >= 2 / 3 ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
      Đúng {correct}/{exercises.length} câu. {correct / exercises.length >= 2 / 3 ? "Đã đánh dấu hoàn thành bài này." : "Đọc lại phần giải thích rồi thử lại các câu sai nhé."}
    </p>}
  </div>;
}
