import type { Metadata } from "next";
import { CONCEPTS, type Concept } from "@/lib/site";
import PageShell from "@/components/shared/PageShell";
import { Certifications } from "@/components/views/TechViews";

export const dynamicParams = false;
export function generateStaticParams() {
  return CONCEPTS.map((concept) => ({ concept }));
}
export const metadata: Metadata = { title: "인증 및 특허" };

export default async function Page({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  return (
    <PageShell concept={concept as Concept} section="tech" current="certifications" title="인증 및 특허" visual="visual/hero-cert.jpg" lead={"JP이노베이션의 품질 인증과 특허를 통해\n장비 제조 기준과 기술 개발 성과를\n확인하실 수 있습니다."}>
      <Certifications />
    </PageShell>
  );
}
