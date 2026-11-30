import type { Metadata } from "next";
import { CONCEPTS, type Concept } from "@/lib/site";
import PageShell from "@/components/shared/PageShell";
import { Projects } from "@/components/views/TechViews";

export const dynamicParams = false;
export function generateStaticParams() {
  return CONCEPTS.map((concept) => ({ concept }));
}
export const metadata: Metadata = { title: "주요 수행실적" };

export default async function Page({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  return (
    <PageShell concept={concept as Concept} section="tech" current="projects" title="주요 수행실적" visual="visual/hero-projects.jpg" lead={"플랜트 구축과 공정 장비 납품 사례를 확인하실\u00a0수\u00a0있습니다."}>
      <Projects concept={concept as Concept} />
    </PageShell>
  );
}
