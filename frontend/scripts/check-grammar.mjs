// Kiểm tra dữ liệu ngữ pháp: slug duy nhất, đáp án hợp lệ, câu điền có đúng một chỗ trống, ví dụ có đủ ba trường.
// Chạy: npm run check:grammar (biên dịch TS tạm thời bằng tsc vào thư mục tạm của hệ điều hành).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const out = fs.mkdtempSync(path.join(os.tmpdir(), "xueyan-grammar-"));
const tsc = path.resolve("node_modules/typescript/bin/tsc");
const files = fs.readdirSync("lib/grammar").filter(f => f.endsWith(".ts")).map(f => path.join("lib/grammar", f));
execFileSync(process.execPath, [tsc, ...files, "--outDir", out, "--module", "es2022", "--target", "es2022", "--moduleResolution", "bundler", "--skipLibCheck"], { stdio: "inherit" });
for (const f of fs.readdirSync(out)) {
  const file = path.join(out, f);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/from "\.\/([^"]+)"/g, 'from "./$1.js"'));
}
const { grammarLevels } = await import(pathToFileURL(path.join(out, "index.js")).href);

const errors = [];
let points = 0, exercises = 0;
for (const level of grammarLevels) {
  const slugs = new Set();
  for (const p of level.points) {
    points++;
    const where = `HSK ${level.level} / ${p.slug}`;
    if (!/^[a-z0-9-]+$/.test(p.slug)) errors.push(`${where}: slug không hợp lệ`);
    if (slugs.has(p.slug)) errors.push(`${where}: slug trùng`);
    slugs.add(p.slug);
    if (!p.examples.length) errors.push(`${where}: thiếu ví dụ`);
    for (const e of p.examples) if (!e.zh || !e.pinyin || !e.vi) errors.push(`${where}: ví dụ thiếu trường`);
    if (!p.exercises.length) errors.push(`${where}: thiếu bài tập`);
    for (const [i, x] of p.exercises.entries()) {
      exercises++;
      if (x.kind === "choice") {
        const blanks = (x.prompt.match(/___/g) ?? []).length;
        // Hai chỗ trống chỉ hợp lệ khi mọi phương án là một cặp “A…B” (ví dụ 又…又).
        if (!(blanks === 1 || (blanks === 2 && x.options.every(o => o.split("…").length === 2)))) errors.push(`${where} #${i + 1}: chỗ trống ___ không khớp phương án`);
        if (!Number.isInteger(x.answer) || x.answer < 0 || x.answer >= x.options.length) errors.push(`${where} #${i + 1}: đáp án ngoài phạm vi`);
        if (new Set(x.options).size !== x.options.length) errors.push(`${where} #${i + 1}: phương án trùng`);
      } else {
        if (x.tokens.length < 3) errors.push(`${where} #${i + 1}: câu sắp xếp quá ngắn`);
        for (const alt of x.alts ?? []) if ([...alt].sort().join() !== [...x.tokens].sort().join()) errors.push(`${where} #${i + 1}: thứ tự thay thế không dùng đúng các mảnh`);
      }
    }
  }
}
fs.rmSync(out, { recursive: true, force: true });
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Grammar data OK: ${grammarLevels.length} levels, ${points} points, ${exercises} exercises.`);
