import Link from "next/link";
import { CHANNELS, COMPANY, NAV, UTIL_NAV } from "@/content/ko/common";
import { href, type Concept } from "@/lib/site";
import Logo from "./Logo";
import { ChannelIcon } from "./Icons";

export default function Footer({ concept }: { concept: Concept }) {
  const dark = concept === "concept-b";
  const t = dark
    ? { bg: "bg-deep text-white/65", head: "text-white", line: "border-white/12", link: "hover:text-white", strong: "text-white" }
    : { bg: "bg-mist text-muted", head: "text-ink", line: "border-line", link: "hover:text-navy", strong: "text-ink" };

  return (
    <footer className={`${t.bg} text-[14px]`}>
      <div className="wrap py-14 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-[420px]">
            <Logo variant={dark ? "white" : "color"} className="h-8 w-auto" />
            <ChannelIcons concept={concept} className="mt-8" />
          </div>
          <nav aria-label="푸터 메뉴" className="hidden lg:block">
            <ul className="grid grid-cols-6 gap-8">
              {NAV.map((m) => (
                <li key={m.key} className="min-w-[96px]">
                  <Link href={href(concept, m.path)} className={`font-medium ${t.head} ${t.link}`}>
                    {m.label}
                  </Link>
                  {(m.children?.length ?? 0) > 1 && (
                    <ul className="mt-3 space-y-1.5 text-[13.5px]">
                      {m.children!.map((c) => (
                        <li key={c.key}>
                          <Link href={href(concept, c.path)} className={t.link}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={`mt-12 grid gap-6 border-t pt-8 md:grid-cols-2 ${t.line}`}>
          {COMPANY.sites.map((s) => (
            <address key={s.key} className="not-italic leading-[1.8]">
              <strong className={`block font-semibold ${t.strong}`}>{s.fullName}</strong>
              {s.address}
              <br />
              T. <a href={`tel:${s.tel}`} className={t.link}>{s.tel}</a> · F. {s.fax}
            </address>
          ))}
        </div>

        <div className={`mt-8 flex flex-col gap-4 border-t pt-6 text-[13px] md:flex-row md:items-center md:justify-between ${t.line}`}>
          <p className="leading-relaxed">
            {COMPANY.name} · 대표이사 {COMPANY.ceo} · <span className="whitespace-nowrap">사업자등록번호 {COMPANY.bizNo}</span> · E-mail{" "}
            <a href={`mailto:${COMPANY.email}`} className={t.link}>{COMPANY.email}</a>
            <br />© COPYRIGHT JP INNOVATION. ALL RIGHTS RESERVED.
          </p>
          <ul className="flex shrink-0 gap-5">
            {UTIL_NAV.map((u) => (
              <li key={u.key}>
                <Link href={href(concept, u.path)} className={`${u.key === "privacy" ? `font-semibold ${t.strong}` : ""} ${t.link}`}>
                  {u.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** 공식 채널 아이콘(44px 원형) — 푸터와 홍보센터 대표 사진 아래에서 같이 씀 */
export function ChannelIcons({ concept, className = "" }: { concept: Concept; className?: string }) {
  const dark = concept === "concept-b";
  return (
    <ul className={`flex gap-2.5 ${className}`} aria-label="JP이노베이션 공식 채널">
      {CHANNELS.map((ch) => (
        <li key={ch.key}>
          <a
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            title={ch.label}
            className={`group inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-200 ${
              dark
                ? "border-white/20 text-white/80 [--channel-ink:var(--color-deep)] hover:border-white hover:bg-white hover:text-deep"
                : "border-line bg-white text-ink/75 [--channel-ink:#fff] hover:border-navy hover:bg-navy hover:text-white hover:[--channel-ink:var(--color-navy)]"
            }`}
          >
            <ChannelIcon k={ch.key} />
            <span className="sr-only">{ch.label} (새 창)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
