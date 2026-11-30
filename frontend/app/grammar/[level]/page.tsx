import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GrammarLevelScreen } from "@/components/screens/GrammarScreens";
import { grammarLevel, grammarLevels } from "@/lib/grammar";

type Props = { params: Promise<{ level: string }> };
const parse = (level: string) => grammarLevel(decodeURIComponent(level).replace(/^hsk-/, ""));

export const dynamicParams = false;
export function generateStaticParams() { return grammarLevels.map(l => ({ level: `hsk-${l.level}` })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const info = parse((await params).level);
  return info ? { title: `Ngữ pháp ${info.title} | XUEYAN`, description: `${info.points.length} điểm ngữ pháp ${info.title}: ${info.focus}` } : {};
}
export default async function Page({ params }: Props) {
  const info = parse((await params).level);
  if (!info) notFound();
  return <GrammarLevelScreen info={info} />;
}
