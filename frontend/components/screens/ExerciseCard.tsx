"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Volume2 } from "lucide-react";
import { AudioButton, Button } from "@/components/ui/Primitives";
import type { CatalogWord } from "./HskScreens";
import { EXERCISE_LABELS, meaningOf, ratingFor, speak, type Exercise, type ExerciseAnswer, type ExerciseType } from "@/lib/exercises";
import { gradePinyin, toneVariants } from "@/lib/pinyin";
import e from "./exercise.module.css";

type Choice = { key: string; label: string; lang: string };
type Plan = { type: ExerciseType; choices: Choice[]; correctKey: string };

function shuffle<T>(items: T[]) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}
function firstReading(pinyin: string) { return pinyin.split(/[\/,;|]/)[0].trim().normalize("NFC"); }

// Dạng bài thực tế có thể khác dạng server gợi ý khi thiếu dữ liệu (ví dụ từ không có dấu thanh → không làm bài thanh điệu).
function makePlan(word: CatalogWord, exercise: Exercise): Plan {
  const id = String(word.id);
  if (exercise.type === "tone-choice") {
    const target = firstReading(word.pinyin), variants = toneVariants(word.pinyin);
    if (variants.length >= 2) return { type: "tone-choice", correctKey: target, choices: shuffle([target, ...variants]).map(p => ({ key: p, label: p, lang: "zh-Latn-pinyin" })) };
  }
  if ((exercise.type === "meaning-choice" || exercise.type === "hanzi-choice" || exercise.type === "listen-choice") && exercise.options.length >= 2 && exercise.options.some(o => o.id === word.id)) {
    const meaning = exercise.type === "meaning-choice";
    return { type: exercise.type, correctKey: id, choices: exercise.options.map(o => ({ key: String(o.id), label: meaning ? meaningOf(o) : o.simplified, lang: meaning ? (o.meaningVi ? "vi" : "en") : "zh-Hans" })) };
  }
  return { type: "pinyin-input", correctKey: id, choices: [] };
}

const PROMPTS: Record<ExerciseType, string> = {
  "flashcard": "",
  "meaning-choice": "Chọn nghĩa đúng của từ này",
  "hanzi-choice": "Chọn chữ Hán đúng với nghĩa",
  "listen-choice": "Nghe và chọn chữ Hán đúng",
  "pinyin-input": "Gõ pinyin của từ này",
  "tone-choice": "Chọn cách đọc đúng thanh điệu",
};

export function ExerciseCard({ word, exercise, answer: savedAnswer, saved, busy, keysOn, showPinyin, onAnswer, onContinue }: {
  word: CatalogWord; exercise: Exercise; answer?: ExerciseAnswer; saved: boolean; busy: boolean; keysOn: boolean; showPinyin: boolean;
  onAnswer: (answer: ExerciseAnswer) => void; onContinue: () => void;
}) {
  const [plan] = useState(() => makePlan(word, exercise));
  const [localAnswer, setLocalAnswer] = useState<ExerciseAnswer>();
  const [introDone, setIntroDone] = useState(!exercise.isNew);
  const [hinted, setHinted] = useState(false);
  const [typed, setTyped] = useState("");
  const answer = localAnswer ?? savedAnswer;
  const phase = answer ? "feedback" : introDone ? "question" : "intro";
  const stage = useRef<HTMLDivElement>(null);
  const started = useRef(0);
  const { type, choices, correctKey } = plan;

  useEffect(() => {
    started.current = Date.now();
    if (phase === "feedback") {
      // Trên màn hình thấp, phần phản hồi nằm dưới các phương án: cuộn tới để thấy ngay đáp án đúng.
      stage.current?.querySelector("[data-verdict]")?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    } else {
      // Danh sách selector trả về phần tử đầu tiên theo thứ tự DOM (nút phát âm đứng trước), nên tìm data-autofocus riêng.
      const target = stage.current?.querySelector<HTMLElement>("[data-autofocus]") ?? stage.current?.querySelector<HTMLElement>("button:not(:disabled), input:not(:disabled)");
      target?.focus({ preventScroll: true });
    }
    if (phase === "question" && type === "listen-choice") speak(word.simplified);
  }, [phase, type, word.simplified]);
  // Nút Tiếp tục chỉ bật sau khi lưu xong; khi đó mới chuyển focus để Enter đi tiếp (không phát lại âm thanh).
  useEffect(() => { if (phase === "feedback" && saved) stage.current?.querySelector<HTMLElement>("[data-continue]")?.focus({ preventScroll: true }); }, [phase, saved]);

  function finish(result: Omit<ExerciseAnswer, "exercise" | "durationMs" | "rating">, typedAnswer = false) {
    if (answer || busy) return;
    const durationMs = Math.min(3600000, Math.max(0, Date.now() - started.current));
    const rating = ratingFor(result.correct, durationMs, { typed: typedAnswer, hinted: result.hinted, toneless: result.toneless });
    const next: ExerciseAnswer = { ...result, exercise: type, durationMs, rating };
    setLocalAnswer(next); onAnswer(next);
  }
  function choose(key: string) { finish({ correct: key === correctKey, chosen: key, hinted }); }
  function submitTyped(event: FormEvent) {
    event.preventDefault();
    const grade = gradePinyin(typed, word.pinyin);
    finish({ correct: grade !== "wrong", toneless: grade === "toneless", chosen: typed, hinted }, true);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = event.target instanceof HTMLElement ? event.target : null;
      if (!keysOn || (el && el !== document.body && !stage.current?.contains(el))) return;
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || document.querySelector("dialog[open]")) return;
      if (el?.closest("input,textarea,select")) return; // ô gõ pinyin tự xử lý Enter qua form
      if (phase === "question" && choices.length && /^[1-9]$/.test(event.key)) {
        const choice = choices[Number(event.key) - 1];
        if (choice) { event.preventDefault(); choose(choice.key); }
      } else if (event.key === "Enter" && !el?.closest("button,a")) {
        if (phase === "intro") { event.preventDefault(); setIntroDone(true); }
        else if (phase === "feedback" && saved && !busy) { event.preventDefault(); onContinue(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const meaning = meaningOf(word), meaningLang = word.meaningVi ? "vi" : "en";
  const wordDetails = <div className={e.details}>
    <p className={e.han} lang="zh-Hans">{word.simplified}</p>
    <p className={e.pinyin} lang="zh-Latn-pinyin">{word.pinyin}</p>
    {word.hanViet && <p className={e.hanViet}>Hán Việt: <strong>{word.hanViet}</strong></p>}
    <p className={e.meaning} lang={meaningLang}>{meaning}</p>
    <AudioButton text={word.simplified} />
  </div>;

  if (phase === "intro") return <div ref={stage} className={e.stage}>
    <section className={e.card} aria-label={`Từ mới ${word.simplified}`}>
      <span className={e.tag}>Từ mới</span>
      {wordDetails}
    </section>
    <Button className={e.primary} data-autofocus onClick={() => setIntroDone(true)}>Đã nhớ, kiểm tra ngay →</Button>
    {keysOn && <p className={e.keys}><kbd>Enter</kbd> để làm bài</p>}
  </div>;

  const verdict = !answer ? "" : !answer.correct ? "wrong" : answer.toneless || answer.hinted ? "close" : "right";
  const promptBody = (() => {
    switch (type) {
      case "meaning-choice": return <><p className={e.han} lang="zh-Hans">{word.simplified}</p>{showPinyin && <p className={e.pinyin} lang="zh-Latn-pinyin">{word.pinyin}</p>}<AudioButton text={word.simplified} /></>;
      case "hanzi-choice": return <><p className={e.prompt} lang={meaningLang}>{meaning}</p>{word.hanViet && (hinted || answer ? <p className={e.hanViet}>Hán Việt: <strong>{word.hanViet}</strong></p> : <button type="button" className={e.hint} onClick={() => setHinted(true)}>Gợi ý Hán Việt</button>)}</>;
      case "listen-choice": return <><button type="button" className={e.listen} onClick={() => speak(word.simplified)} aria-label="Nghe lại phát âm"><Volume2 size={36} aria-hidden="true" /></button>{hinted || answer ? <p className={e.pinyin} lang="zh-Latn-pinyin">{word.pinyin}</p> : <button type="button" className={e.hint} onClick={() => setHinted(true)}>Không nghe được? Hiện pinyin</button>}</>;
      case "tone-choice": return <><p className={e.han} lang="zh-Hans">{word.simplified}</p><p className={e.sub} lang={meaningLang}>{meaning}</p><AudioButton text={word.simplified} /></>;
      default: return <><p className={e.han} lang="zh-Hans">{word.simplified}</p><p className={e.sub} lang={meaningLang}>{meaning}</p></>;
    }
  })();

  return <div ref={stage} className={e.stage}>
    <section className={e.card} aria-label={`${EXERCISE_LABELS[type]}: ${PROMPTS[type]}`}>
      <span className={e.tag}>{EXERCISE_LABELS[type]}</span>
      <h2 className={e.question}>{PROMPTS[type]}</h2>
      {promptBody}
    </section>

    {choices.length > 0 && <div className={e.choices} role="group" aria-label="Các phương án" data-kind={type === "meaning-choice" ? "text" : "han"}>
      {choices.map((choice, i) => {
        const state = !answer ? undefined : choice.key === correctKey ? "correct" : choice.key === answer.chosen ? "wrong" : "idle";
        return <button key={choice.key} type="button" className={e.choice} data-state={state} disabled={!!answer || busy} onClick={() => choose(choice.key)} lang={choice.lang}>
          {keysOn && <kbd aria-hidden="true">{i + 1}</kbd>}<span>{choice.label}</span>
        </button>;
      })}
    </div>}

    {type === "pinyin-input" && <form className={e.typing} onSubmit={submitTyped}>
      <label htmlFor={`pinyin-${word.id}`}>Pinyin <small>(gõ dấu hoặc số thanh: ni3hao3)</small></label>
      <div className={e.typingRow}>
        <input id={`pinyin-${word.id}`} value={answer ? answer.chosen ?? "" : typed} onChange={ev => setTyped(ev.target.value)} disabled={!!answer || busy} autoComplete="off" autoCapitalize="off" spellCheck={false} lang="zh-Latn-pinyin" data-state={verdict || undefined} maxLength={80} />
        {!answer && <Button type="submit" disabled={busy || !typed.trim()}>Kiểm tra</Button>}
      </div>
      {!answer && <button type="button" className={e.hint} disabled={busy} onClick={() => finish({ correct: false, chosen: "" }, true)}>Không nhớ — xem đáp án</button>}
    </form>}

    {answer && <section className={e.feedback} data-verdict={verdict} aria-labelledby={`verdict-${word.id}`}>
      <p id={`verdict-${word.id}`} role="status" className={e.verdict}>
        {verdict === "right" ? "Chính xác!" : verdict === "close" ? (answer.toneless ? "Đúng âm, nhưng sai hoặc thiếu thanh điệu" : "Đúng, nhưng có dùng gợi ý") : "Chưa đúng"}
        <small>{answer.rating === 1 ? "Từ này sẽ quay lại sớm để ôn." : answer.rating === 2 ? "Tính là “Khó”: lịch ôn sẽ gần hơn." : answer.rating === 4 ? "Nhanh và chính xác: tính là “Dễ”." : "Tính là “Nhớ”."}</small>
      </p>
      {wordDetails}
      <Button className={e.primary} data-continue disabled={!saved || busy} onClick={onContinue}>{saved ? "Tiếp tục →" : "Đang lưu kết quả…"}</Button>
      {keysOn && saved && <p className={e.keys}><kbd>Enter</kbd> để tiếp tục</p>}
    </section>}

    {!answer && keysOn && choices.length > 0 && <p className={e.keys}>Phím <kbd>1</kbd>–<kbd>{choices.length}</kbd> để chọn</p>}
  </div>;
}
