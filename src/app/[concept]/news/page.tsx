import type { Metadata } from "next";
import { CONCEPTS, type Concept } from "@/lib/site";
import PageShell from "@/components/shared/PageShell";
import { ChannelIcons } from "@/components/shared/Footer";
import { NewsIndex } from "@/components/views/MiscViews";

export const dynamicParams = false;
export function generateStaticParams() {
  return CONCEPTS.map((concept) => ({ concept }));
}
export const metadata: Metadata = { title: "홍보센터" };

export default async function Page({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  return (
    <PageShell concept={concept as Concept} section="news" title="홍보센터" visual="visual/hero-press-261214.jpg" visualBelow={<ChannelIcons concept={concept as Concept} />} lead={"JP이노베이션의 새소식과 장비\u00a0이야기를 확인하실\u00a0수\u00a0있습니다."}>
      <NewsIndex concept={concept as Concept} />
    </PageShell>
  );
}
