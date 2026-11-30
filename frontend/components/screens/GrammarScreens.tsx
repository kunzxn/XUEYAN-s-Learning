import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { PublicLayout } from "@/components/ui/Layouts";
import { AudioButton, PageTitle, s } from "@/components/ui/Primitives";
import { GRAMMAR_SOURCE, grammarLevels, groupByCategory, type GrammarLevelInfo, type GrammarPoint } from "@/lib/grammar";
import { GrammarDoneMark, GrammarLevelProgress, GrammarPractice } from "./GrammarPractice";
import hsk from "./hsk.module.css";
import g from "./grammar.module.css";

const numerals: Record<string, string> = { "1": "一", "2": "二", "3": "三", "4": "四", "5": "五", "6": "六", "7-9": "高" };
export const grammarHref = (level: string, slug?: string) => `/grammar/hsk-${level}${slug ? `/${slug}` : ""}`;

function SourceNote() {
  return <details className={s.note}>
    <summary>Nguồn và phạm vi</summary>
    <p>Điểm ngữ pháp và cấp độ đối chiếu theo {GRAMMAR_SOURCE.name} của {GRAMMAR_SOURCE.publisher} — cũng là đề cương mà bộ {GRAMMAR_SOURCE.textbook} bám theo. Cách phân loại theo {GRAMMAR_SOURCE.standard.name}. Giải thích, câu ví dụ và bài tập do XUEYAN tự biên soạn bằng tiếng Việt, không sao chép giáo trình. Mỗi cấp hiện chọn các điểm cốt lõi, chưa phủ toàn bộ đề cương.</p>
    <a href={GRAMMAR_SOURCE.url} target="_blank" rel="noreferrer">Đề cương thi HSK 3.0 (chinesetest.cn)</a>
  </details>;
}

export function GrammarCatalog() {
  return <PublicLayout>
    <PageTitle title="Ngữ pháp HSK" description="Học cấu trúc câu theo đề cương thi HSK 3.0 và bộ giáo trình 新HSK教程: giải thích bằng tiếng Việt, ví dụ có phát âm và bài luyện ngay sau mỗi điểm." />
    <ol className={hsk.path}>
      {grammarLevels.map((level, i) => <li key={level.level} className={hsk.step} style={{ "--i": i } as React.CSSProperties}>
        <Link className={hsk.level} data-first={i === 0 || undefined} href={grammarHref(level.level)} aria-label={`Ngữ pháp ${level.title}`}>
          <span className={hsk.numeral} aria-hidden="true" lang="zh-Hans">{numerals[level.level]}</span>
          <span className={hsk.levelBody}>
            <strong>{level.title} · {level.stage}</strong>
            <span className={hsk.count}>{level.points.length} bài{level.syllabusCount ? ` · đề cương có ${level.syllabusCount} điểm` : ""}{level.textbook ? ` · theo ${level.textbook}` : ""}</span>
            {i === 0 && <span className={hsk.start}>Bắt đầu từ đây</span>}
            <GrammarLevelProgress level={level.level} slugs={level.points.map(p => p.slug)} />
          </span>
          <span className={hsk.go} aria-hidden="true"><ArrowRight size={20} /></span>
        </Link>
      </li>)}
    </ol>
    <SourceNote />
  </PublicLayout>;
}

export function GrammarLevelScreen({ info }: { info: GrammarLevelInfo }) {
  const index = grammarLevels.indexOf(info);
  const next = grammarLevels[index + 1];
  let order = 0;
  return <PublicLayout>
    <Link href="/grammar" className={g.back}><ArrowLeft size={16} aria-hidden="true" /> Các cấp ngữ pháp</Link>
    <PageTitle title={`Ngữ pháp ${info.title}`} description={info.focus}>
      <Link className={`${s.button} ${s.secondary}`} href={`/vocabulary/hsk-${info.level}`}><BookOpen size={16} aria-hidden="true" /> Từ vựng {info.title}</Link>
    </PageTitle>
    <GrammarLevelProgress level={info.level} slugs={info.points.map(p => p.slug)} detailed />
    {groupByCategory(info.points).map(([category, points]) => <section key={category} className={g.group} aria-labelledby={`group-${category}`}>
      <h2 id={`group-${category}`} className={g.groupTitle}>{category}</h2>
      <ol className={g.list}>
        {points.map(point => { order++; return <li key={point.slug}>
          <Link className={g.item} href={grammarHref(info.level, point.slug)}>
            <span className={g.order} aria-hidden="true">{order}</span>
            <span className={g.itemBody}>
              <strong>{point.title}</strong>
              <code className={g.patternInline} lang="zh-Hans">{point.pattern}</code>
              <span className={g.summary}>{point.summary}</span>
            </span>
            <GrammarDoneMark level={info.level} slug={point.slug} />
          </Link>
        </li>; })}
      </ol>
    </section>)}
    {next && <Link className={`${s.button} ${s.ghost}`} href={grammarHref(next.level)}>Tiếp: ngữ pháp {next.title} <ArrowRight size={16} aria-hidden="true" /></Link>}
    <SourceNote />
  </PublicLayout>;
}

export function GrammarPointScreen({ info, point, index }: { info: GrammarLevelInfo; point: GrammarPoint; index: number }) {
  const prev = info.points[index - 1], next = info.points[index + 1];
  return <PublicLayout>
    <nav className={g.crumbs} aria-label="Đường dẫn">
      <Link href="/grammar">Ngữ pháp</Link><span aria-hidden="true">/</span><Link href={grammarHref(info.level)}>{info.title}</Link>
    </nav>
    <article className={g.article}>
      <header className={g.head}>
        <span className={g.category}><span lang="zh-Hans">{point.category}</span> · {point.categoryVi}</span>
        <h1>{point.title}</h1>
        <p className={g.lead}>{point.summary}</p>
        <div className={g.pattern} aria-label="Cấu trúc"><span>Cấu trúc</span><code lang="zh-Hans">{point.pattern}</code></div>
      </header>

      <section aria-labelledby="explain" className={g.section}>
        <h2 id="explain">Giải thích</h2>
        <ul className={g.explain}>{point.explanation.map((line, i) => <li key={i}>{line}</li>)}</ul>
        {point.notes?.map((note, i) => <p key={i} className={g.warn}><strong>Lưu ý:</strong> {note}</p>)}
      </section>

      <section aria-labelledby="examples" className={g.section}>
        <h2 id="examples">Ví dụ</h2>
        <ol className={g.examples}>
          {point.examples.map((ex, i) => <li key={i}>
            <div>
              <p className={g.zh} lang="zh-Hans">{ex.zh}</p>
              <p className={g.py} lang="zh-Latn-pinyin">{ex.pinyin}</p>
              <p className={g.vi}>{ex.vi}</p>
            </div>
            <AudioButton text={ex.zh} />
          </li>)}
        </ol>
      </section>

      <section aria-labelledby="practice" className={g.section}>
        <h2 id="practice">Luyện tập</h2>
        <GrammarPractice level={info.level} slug={point.slug} exercises={point.exercises} />
      </section>
    </article>
    <nav className={g.pager} aria-label="Bài ngữ pháp khác">
      {prev ? <Link href={grammarHref(info.level, prev.slug)} className={g.pagerLink} aria-label={`Bài trước: ${prev.title}`}><ArrowLeft size={16} aria-hidden="true" /><span><small>Bài trước</small>{prev.title}</span></Link> : <span />}
      {next ? <Link href={grammarHref(info.level, next.slug)} className={`${g.pagerLink} ${g.pagerNext}`} aria-label={`Bài tiếp: ${next.title}`}><span><small>Bài tiếp</small>{next.title}</span><ArrowRight size={16} aria-hidden="true" /></Link> : <Link href={grammarHref(info.level)} className={`${g.pagerLink} ${g.pagerNext}`} aria-label={`Về danh sách ngữ pháp ${info.title}`}><span><small>Hết cấp</small>Về danh sách {info.title}</span><ArrowRight size={16} aria-hidden="true" /></Link>}
    </nav>
  </PublicLayout>;
}
