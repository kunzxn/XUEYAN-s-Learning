// Chuẩn hóa và chấm pinyin cho bài tập. Chấp nhận cả dấu thanh (nǐhǎo) lẫn số (ni3hao3, nv3 → nǚ).
// Làm việc ở dạng NFD: dấu thanh là ký tự tổ hợp đứng sau nguyên âm, nên đổi/xóa thanh không cần bảng tra.
const TONE_MARKS = ["̄", "́", "̌", "̀"] as const; // thanh 1–4
const TONE_RE = /[̄́̌̀]/g;
const UMLAUT = "ü";

function clean(text: string) {
  return text.normalize("NFD").toLowerCase().replace(/u:|v/g, UMLAUT).replace(/[\s'’\-·.,]/g, "");
}

// "pai2" → "pái": dấu đặt trên a/e nếu có, trên o của "ou", còn lại trên nguyên âm cuối.
function markSyllable(syllable: string, tone: number) {
  if (tone < 1 || tone > 4) return syllable;
  const mark = TONE_MARKS[tone - 1];
  let at = syllable.search(/[ae]/);
  if (at < 0) at = syllable.indexOf("ou");
  if (at < 0) { for (let i = syllable.length - 1; i >= 0; i--) if ("aeiou".includes(syllable[i])) { at = i; break; } }
  if (at < 0) return syllable;
  // Giữ dấu hai chấm của ü ngay sau u, rồi mới đặt dấu thanh.
  const end = syllable[at + 1] === "̈" ? at + 2 : at + 1;
  return syllable.slice(0, end) + mark + syllable.slice(end);
}

export function normalizePinyin(text: string) {
  const numbered = clean(text).replace(/([a-z̈]+?)([0-5])/g, (_, syllable: string, tone: string) => markSyllable(syllable, Number(tone)));
  return numbered.normalize("NFC");
}

export function stripTones(text: string) {
  return normalizePinyin(text).normalize("NFD").replace(TONE_RE, "").normalize("NFC");
}

export type PinyinGrade = "exact" | "toneless" | "wrong";

/** So khớp câu trả lời với pinyin đúng; từ có nhiều cách đọc (a/b) chấp nhận bất kỳ cách nào. */
export function gradePinyin(answer: string, target: string): PinyinGrade {
  const given = normalizePinyin(answer);
  if (!given) return "wrong";
  const readings = target.split(/[\/,;|]/).map(r => r.trim()).filter(Boolean);
  if (readings.some(r => normalizePinyin(r) === given)) return "exact";
  const bare = stripTones(answer);
  if (readings.some(r => stripTones(r) === bare)) return "toneless";
  return "wrong";
}

/** Các cách đọc sai thanh điệu của `target`, đổi thanh của từng âm tiết một; không trùng với đáp án. */
export function toneVariants(target: string, count = 3, random: () => number = Math.random) {
  const base = target.split(/[\/,;|]/)[0].trim().normalize("NFD");
  const correct = base.normalize("NFC");
  const variants = new Set<string>();
  [...base].forEach((char, i) => {
    const tone = TONE_MARKS.indexOf(char as typeof TONE_MARKS[number]);
    if (tone < 0) return;
    TONE_MARKS.forEach((mark, other) => {
      if (other === tone) return;
      const variant = (base.slice(0, i) + mark + base.slice(i + 1)).normalize("NFC");
      if (variant !== correct) variants.add(variant);
    });
  });
  const list = [...variants];
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list.slice(0, count);
}
