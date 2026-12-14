import type { Metadata } from "next";
import { CONCEPTS, type Concept } from "@/lib/site";
import PageShell from "@/components/shared/PageShell";
import { Inquiry } from "@/components/views/MiscViews";

export const dynamicParams = false;
export function generateStaticParams() {
  return CONCEPTS.map((concept) => ({ concept }));
}
export const metadata: Metadata = { title: "사업·제품 문의" };

export default async function Page({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  return (
    <PageShell concept={concept as Concept} section="support" current="inquiry" title="사업⁠·⁠제품 문의" visual="visual/hero-inquiry-261214.jpg" lead={"엔지니어링, 장비, 건설 관련 문의를 상담해\u00a0드립니다."}>
      <Inquiry />
    </PageShell>
  );
}
