import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GrammarPointScreen } from "@/components/screens/GrammarScreens";
import { grammarLevels, grammarPoint } from "@/lib/grammar";

type Props = { params: Promise<{ level: string; slug: string }> };
const find = async (params: Props["params"]) => { const { level, slug } = await params; return grammarPoint(decodeURIComponent(level).replace(/^hsk-/, ""), slug); };

export const dynamicParams = false;
export function generateStaticParams() {
  return grammarLevels.flatMap(l => l.points.map(p => ({ level: `hsk-${l.level}`, slug: p.slug })));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  return found ? { title: `${found.point.title} · Ngữ pháp ${found.info.title} | XUEYAN`, description: `${found.point.pattern} — ${found.point.summary}` } : {};
}
export default async function Page({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  return <GrammarPointScreen {...found} />;
}
