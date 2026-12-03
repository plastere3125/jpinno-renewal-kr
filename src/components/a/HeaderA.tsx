"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV } from "@/content/ko/common";
import { homeUrl, href, type Concept } from "@/lib/site";
import Logo from "@/components/shared/Logo";
import { ChevronDown, CloseIcon, MenuIcon } from "@/components/shared/Icons";
import { isActivePath, useMenuState } from "@/components/shared/useMenuState";

const C: Concept = "concept-a";

export default function HeaderA() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const closeDrawer = useCallback(() => setDrawer(false), []);
  useMenuState(drawer, closeDrawer);
  const navRef = useRef<HTMLDivElement>(null);
  const sectionKey = pathname.split("/")[2] ?? "";
  // 메인(PC·모바일): 화면 맨 위에서는 영상 위에 투명 메뉴, 스크롤하거나 메가 메뉴를 열면 흰 바탕
  // 디자인 1·3안, 새 홈 미리보기(/concept-a/new-home/)도 메인과 같은 투명 메뉴
  const home = [`/${C}`, `/${C}/design-1`, `/${C}/design-3`, `/${C}/new-home`].includes(pathname.replace(/\/$/, ""));
  // 디자인 4·5안 미리보기: 흰 헤더가 첫 화면과 같은 면으로 이어지도록 스크롤 전에는 아래 구분선 없음
  const plain = [`/${C}/design-4`, `/${C}/design-5`].includes(pathname.replace(/\/$/, ""));
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    if (!home && !plain) return;
    const on = () => setAtTop(window.scrollY < 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home, plain]);
  const overlay = home && atTop && !mega;

  return (
    <>
    <header className={`top-0 z-50 border-b transition-colors duration-300 ${home ? "fixed inset-x-0" : "relative"} ${overlay ? "border-transparent bg-transparent" : plain && atTop && !mega ? "border-transparent bg-white" : "border-line bg-white"}`}>
      <div
        ref={navRef}
        onMouseLeave={() => setMega(false)}
        onBlur={(e) => {
          if (!navRef.current?.contains(e.relatedTarget as Node)) setMega(false);
        }}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          {homeUrl(C) ? (
            <a href={homeUrl(C)} className="shrink-0" aria-label="JP이노베이션 홈">
              {overlay ? <Logo variant="white" className="h-8 w-auto lg:h-[52px]" /> : <Logo className="h-8 w-auto lg:h-[52px]" />}
            </a>
          ) : (
            <Link href={href(C)} className="shrink-0" aria-label="JP이노베이션 홈">
              {overlay ? <Logo variant="white" className="h-8 w-auto lg:h-[52px]" /> : <Logo className="h-8 w-auto lg:h-[52px]" />}
            </Link>
          )}

          <nav aria-label="주 메뉴" className="hidden h-full lg:block">
            <ul className="flex h-full">
              {NAV.map((m) => {
                const active = sectionKey === m.key;
                return (
                  <li key={m.key} className="h-full">
                    <Link
                      href={href(C, m.path)}
                      onMouseEnter={() => setMega(true)}
                      onFocus={() => setMega(true)}
                      aria-current={active ? "true" : undefined}
                      className={`relative flex h-full w-[104px] items-center justify-center text-[17px] font-bold tracking-[-0.01em] xl:text-[19px] transition-colors xl:w-[128px] ${
                        overlay ? "text-white/90 hover:text-white" : active ? "text-navy" : "text-ink hover:text-navy"
                      }`}
                    >
                      {m.label}
                      <span className={`absolute inset-x-7 bottom-0 h-[2px] bg-navy transition-opacity ${active ? "opacity-100" : "opacity-0"}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={href(C, "support/inquiry")}
              className={`hidden h-11 items-center whitespace-nowrap rounded-full border px-5 text-[15px] font-semibold transition-colors lg:inline-flex ${overlay ? "border-white/50 text-white hover:border-white" : "border-navy bg-navy text-white hover:bg-navy-700"}`}
            >
              사업⁠·⁠제품 문의
            </Link>
            <button
              type="button"
              className={`-mr-2 inline-flex size-11 items-center justify-center lg:hidden ${overlay ? "text-white" : "text-ink"}`}
              aria-label="전체 메뉴 열기"
              aria-expanded={drawer}
              aria-controls="drawer-a"
              onClick={() => setDrawer(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* PC 메가 메뉴: 전 메뉴를 한 번에 펼침 */}
        <div
          className={`absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_18px_30px_-20px_rgba(20,23,43,0.25)] transition-[opacity,visibility] duration-150 lg:block ${
            mega ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          <div className="wrap flex justify-between gap-6">
            <div className="w-[212px] shrink-0 py-8">
              <p className="eyebrow">Precision &amp; Trust</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">정밀한 기술,
                <br />
                신뢰할 수 있는 파트너</p>
            </div>
            <ul className="flex">
              {NAV.map((m) => (
                <li key={m.key} className="w-[104px] py-8 xl:w-[128px]">
                  <ul className="space-y-1">
                    {(m.children ?? []).map((c) => (
                      <li key={c.key}>
                        {/* 하위 링크: 칸 한 줄 전체가 클릭 영역. hover(마우스가 있는 기기에서만 — Tailwind 4 hover 변형)·키보드 포커스는
                            옅은 블루 면 + 진한 네이비 글자, 현재 페이지는 네이비 글자·굵기(aria-current="page"). 굵기는 hover에서 바뀌지 않아 위치 고정 */}
                        <Link
                          href={href(C, c.path)}
                          onClick={() => setMega(false)}
                          aria-current={isActivePath(pathname, C, c.path) ? "page" : undefined}
                          className={`block rounded-[2px] px-2 py-1.5 text-center text-[14px] transition-colors hover:bg-sky/10 hover:text-navy-700 focus-visible:bg-sky/10 focus-visible:text-navy-700 focus-visible:outline-2! focus-visible:outline-offset-[-2px]! focus-visible:outline-navy! ${
                            isActivePath(pathname, C, c.path) ? "font-medium text-navy" : "text-muted"
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="hidden w-[150px] shrink-0 xl:block" />
          </div>
        </div>
      </div>
    </header>

      {/* 모바일 드로어 (header 밖에 둠: fixed 기준 박스 문제 방지) */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <div className={`absolute inset-0 bg-ink/40 transition-opacity ${drawer ? "opacity-100" : "opacity-0"}`} onClick={closeDrawer} />
        <div
          id="drawer-a"
          role="dialog"
          aria-modal="true"
          aria-label="전체 메뉴"
          className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-white transition-transform duration-200 ${
            drawer ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-4">
            <Logo className="h-8 w-auto" />
            <button type="button" className="-mr-2 inline-flex size-11 items-center justify-center" aria-label="전체 메뉴 닫기" onClick={closeDrawer} tabIndex={drawer ? 0 : -1}>
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="모바일 메뉴" className="flex-1 overflow-y-auto">
            <ul>
              {NAV.map((m) => {
                const single = (m.children?.length ?? 0) <= 1;
                const open = openKey === m.key;
                return (
                  <li key={m.key} className="border-b border-line">
                    {single ? (
                      <Link href={href(C, m.path)} onClick={closeDrawer} tabIndex={drawer ? 0 : -1} className="flex h-14 items-center px-5 text-[17px] font-medium">
                        {m.label}
                      </Link>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="flex h-14 w-full items-center justify-between px-5 text-left text-[17px] font-medium"
                          aria-expanded={open}
                          tabIndex={drawer ? 0 : -1}
                          onClick={() => setOpenKey(open ? null : m.key)}
                        >
                          {m.label}
                          <ChevronDown className={`size-5 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
                        </button>
                        <ul className={`bg-mist px-5 py-2 ${open ? "block" : "hidden"}`}>
                          {m.children!.map((c) => (
                            <li key={c.key}>
                              <Link
                                href={href(C, c.path)}
                                onClick={closeDrawer}
                                className={`block py-2.5 text-[15px] ${isActivePath(pathname, C, c.path) ? "font-semibold text-navy" : "text-muted"}`}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="shrink-0 border-t border-line p-4">
            <Link href={href(C, "support/inquiry")} onClick={closeDrawer} tabIndex={drawer ? 0 : -1} className="flex h-12 items-center justify-center rounded-[2px] bg-navy text-[15px] font-medium text-white">
              사업⁠·⁠제품 문의
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
