"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/content/ko/common";
import { homeUrl, href, type Concept } from "@/lib/site";
import { ChevronDown } from "@/components/shared/Icons";

const C: Concept = "concept-a";

type Item = { key: string; label: string; path: string };

/** 위치 표시줄 한 칸: 현재 항목 + 같은 단계 형제 목록(드롭다운) */
function Drop({ label, items, current, name }: { label: string; items: Item[]; current?: string; name: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div
      ref={ref}
      className="relative h-full border-l border-white/15 last:border-r"
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${name}: ${label}, 다른 메뉴 보기`}
        onClick={() => setOpen(!open)}
        className="flex h-full w-[148px] items-center justify-between gap-3 px-4 text-left text-[14px] font-medium text-white sm:w-[200px] sm:px-5 sm:text-[15px] lg:w-[240px]"
      >
        <span className="truncate">{label}</span>
        <ChevronDown className={`size-4 shrink-0 opacity-80 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul className={`absolute left-0 top-full z-10 w-full border border-t-0 border-line bg-white py-2 shadow-[0_14px_24px_-16px_rgba(20,23,43,.35)] ${open ? "block" : "hidden"}`}>
        {items.map((it) => (
          <li key={it.key}>
            <Link
              href={href(C, it.path)}
              onClick={() => setOpen(false)}
              aria-current={it.key === current ? "page" : undefined}
              className={`block px-5 py-2.5 text-[14.5px] transition-colors hover:bg-mist hover:text-navy ${it.key === current ? "font-semibold text-navy" : "text-ink/75"}`}
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** IPS 세부 페이지 방식: 홈 › 1단 ▾ › 2단 ▾. 헤더는 스크롤과 함께 올라가고 이 줄만 화면 맨 위에 고정 */
export default function LocationBarA({ section, current }: { section: string; current?: string }) {
  const menu = NAV.find((m) => m.key === section);
  const tabs = (menu?.children ?? []) as Item[];
  const cur = tabs.find((t) => t.key === current);
  const home = homeUrl(C);
  return (
    <nav aria-label="현재 위치" className="sticky top-0 z-40 bg-navy">
      <div className="wrap flex h-[52px] items-stretch lg:h-[60px]">
        {home ? (
          <a href={home} aria-label="홈" className="flex w-[52px] shrink-0 items-center justify-center text-white lg:w-[60px]">
            <HomeIcon />
          </a>
        ) : (
          <Link href={href(C)} aria-label="홈" className="flex w-[52px] shrink-0 items-center justify-center text-white lg:w-[60px]">
            <HomeIcon />
          </Link>
        )}
        {menu && <Drop name="1단 메뉴" label={menu.label} items={NAV.map((m) => ({ key: m.key, label: m.label, path: m.path }))} current={menu.key} />}
        {menu && tabs.length > 1 && <Drop name="2단 메뉴" label={cur?.label ?? tabs[0].label} items={tabs} current={current} />}
      </div>
    </nav>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M12 3.2 2.5 11h2.7v9.3h5.3v-6h3v6h5.3V11h2.7z" />
    </svg>
  );
}
