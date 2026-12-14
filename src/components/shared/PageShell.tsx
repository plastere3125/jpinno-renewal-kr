import Link from "next/link";
import { NAV } from "@/content/ko/common";
import { homeUrl, href, img, type Concept } from "@/lib/site";
import { ChevronRight } from "./Icons";
import Lines from "./Lines";
import LocationBarA from "@/components/a/LocationBarA";

const SECTION_EN: Record<string, string> = {
  company: "Company",
  business: "Business",
  products: "Products",
  tech: "Technology & Projects",
  news: "Newsroom",
  support: "Support",
  privacy: "Privacy",
  sitemap: "Sitemap",
};

/** 기존 사이트 섹션 슬로건(원문) */
const SECTION_SLOGAN: Record<string, string> = {
  company: "산업의 심장을 설계합니다.",
  business: "정밀함으로 완성하는 산업 솔루션.",
  products: "산업의 심장을 움직이는 기술.",
};

const SECTION_VISUAL: Record<string, string> = {
  company: "equipment/greeting-fixed-img.jpg",
  products: "visual/real-plant.jpg",
  tech: "visual/real-epc.jpg",
  news: "visual/real-office.jpg",
  support: "visual/real-lab-entrance.jpg",
  privacy: "visual/real-lab-entrance.jpg",
  sitemap: "visual/real-lab-entrance.jpg",
};

type Props = {
  concept: Concept;
  section: string;
  /** 현재 하위 메뉴 key (탭 활성) */
  current?: string;
  title: string;
  /** 탭/브레드크럼에 없는 하위 단계(상세 등) */
  trail?: { label: string; path?: string }[];
  lead?: string;
  visual?: string;
  /** 장비 누끼 사진처럼 잘리면 안 되는 이미지: 밝은 배경 위에 전체가 보이게 */
  visualFit?: "contain";
  /** 대표 사진 바로 아래에 붙는 요소(홍보센터: 공식 채널 아이콘) */
  visualBelow?: React.ReactNode;
  children: React.ReactNode;
};

export default function PageShell({ concept, section, current, title, trail = [], lead, visual, visualFit, visualBelow, children }: Props) {
  const menu = NAV.find((m) => m.key === section);
  const tabs = menu?.children && menu.children.length > 1 ? menu.children : [];
  const crumbs = [
    { label: "홈", path: "" },
    ...(menu ? [{ label: menu.label, path: menu.path }] : []),
    ...(menu && current && tabs.length ? [{ label: tabs.find((t) => t.key === current)?.label ?? "", path: tabs.find((t) => t.key === current)?.path }] : []),
    ...trail,
  ];
  const en = SECTION_EN[section] ?? "";

  const renderCrumbs = (dark?: boolean) => (
    <nav aria-label="현재 위치" className={`text-[13px] ${dark ? "text-white/60" : "text-muted"}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {crumbs.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3 opacity-60" />}
            {i === 0 && homeUrl(concept) ? (
              <a href={homeUrl(concept)} className={dark ? "hover:text-white" : "hover:text-navy"}>
                {c.label}
              </a>
            ) : i < crumbs.length - 1 && c.path !== undefined ? (
              <Link href={href(concept, c.path)} className={dark ? "hover:text-white" : "hover:text-navy"}>
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? "page" : undefined} className={dark ? "text-white/90" : "text-ink"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );

  const renderTabs = (dark?: boolean) =>
    tabs.length ? (
      <nav aria-label={`${menu!.label} 하위 메뉴`} className={dark ? "border-b border-white/10 bg-deep" : "bg-white"}>
        <ul className={`wrap no-scrollbar flex gap-7 overflow-x-auto lg:gap-10 ${dark ? "" : "border-b border-line"}`}>
          {tabs.map((t) => {
            const on = t.key === current;
            return (
              <li key={t.key} className="shrink-0">
                <Link
                  href={href(concept, t.path)}
                  aria-current={on ? "page" : undefined}
                  className={
                    dark
                      ? `relative flex h-14 items-center text-[14.5px] transition-colors ${on ? "font-medium text-white" : "text-white/45 hover:text-white"}`
                      : `relative flex h-14 items-center text-[14.5px] transition-colors ${on ? "font-medium text-ink" : "text-muted hover:text-ink"}`
                  }
                >
                  {t.label}
                  {on && <span className={`absolute inset-x-0 bottom-0 h-[2px] ${dark ? "bg-sky" : "bg-navy"}`} />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    ) : null;

  const v = visual ?? SECTION_VISUAL[section] ?? "visual/real-lab-entrance.jpg";
  const slogan = lead ?? SECTION_SLOGAN[section];

  if (concept === "concept-b") {
    return (
      <>
        <section className="relative isolate overflow-hidden bg-deep text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(v)} alt="" className="absolute inset-0 -z-10 size-full scale-[1.02] object-cover opacity-75" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,17,36,0.92)_0%,rgba(13,17,36,0.6)_50%,rgba(13,17,36,0.2)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-deep to-transparent" />
          <div className="wrap flex min-h-[420px] flex-col justify-end pb-14 pt-[calc(var(--header-h)+48px)] lg:min-h-[560px] lg:pb-20">
            {renderCrumbs(true)}
            <p className="eyebrow mt-10" data-reveal>
              {en}
            </p>
            <h1 className="t-display mt-4 text-[40px] lg:text-[68px]" data-reveal style={{ ["--d" as string]: "80ms" }}>
              {title}
            </h1>
            {slogan && (
              <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-white/75 lg:text-[20px]" data-reveal style={{ ["--d" as string]: "160ms" }}>
                <Lines text={slogan} />
              </p>
            )}
          </div>
        </section>
        {renderTabs(true)}
        <main id="main">{children}</main>
      </>
    );
  }

  // A안(2026-12-03): IPS 세부 페이지 방식 — 배너 없이 위치 표시줄(고정) + 가운데 제목·설명 한 줄, 본문이 첫 화면에서 바로 시작
  return (
    <>
      <LocationBarA section={section} current={current} />
      <section className="bg-white">
        <div className="wrap pb-12 pt-14 text-center lg:pb-16 lg:pt-20">
          <h1 className="text-[30px] font-bold leading-[1.2] tracking-[-0.035em] text-ink [word-break:keep-all] lg:text-[38px]" data-reveal>
            {title}
          </h1>
          {slogan && (
            <p className="mx-auto mt-4 max-w-[760px] text-[16px] leading-[1.75] text-muted [word-break:keep-all] lg:mt-5 lg:text-[19px]" data-reveal style={{ ["--d" as string]: "100ms" }}>
              {slogan.split("\n").map((t, i) => (
                <span key={i} className="block">
                  {t}
                </span>
              ))}
            </p>
          )}
        </div>
        {/* IPS처럼 제목 바로 아래 넓은 대표 사진 1장 — 페이지별 사진이 지정된 곳만(장비 누끼는 본문 카드로 보여 줌) */}
        {visual && visualFit !== "contain" && (
          <div className="wrap pb-14 lg:pb-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(visual)} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:max-h-[760px]" data-reveal style={{ ["--d" as string]: "160ms" }} />
            {visualBelow && <div className="mt-6 flex justify-center lg:mt-8">{visualBelow}</div>}
          </div>
        )}
        {/* 대표 사진 없는 페이지(홍보센터: 원익·웰크론처럼 목록을 바로 보여 줌)는 채널 아이콘만 제목 아래에 */}
        {!visual && visualBelow && <div className="wrap -mt-4 flex justify-center pb-8 lg:-mt-6 lg:pb-10">{visualBelow}</div>}
      </section>
      <main id="main">{children}</main>
    </>
  );
}

/** 섹션 제목 (시안별 톤은 data-concept 토큰으로) */
export function SectionTitle({ eyebrow, title, desc, center, dup }: { eyebrow?: string; title: string; desc?: string; center?: boolean; /** 페이지 제목과 같은 제목: A안은 숨김 */ dup?: boolean }) {
  return (
    <div className={`${dup ? "dup-title " : ""}${center ? "mx-auto max-w-[760px] text-center" : "max-w-[760px]"}`}>
      {eyebrow && <p className="eyebrow sub-eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-[24px] font-semibold leading-snug tracking-[-0.03em] text-[var(--c-heading)] lg:text-[32px]">{title}</h2>
      {desc && <p className="t-lead mt-4">{desc}</p>}
    </div>
  );
}
