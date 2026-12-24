"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { links } from "@/lib/links";
export function Header() {
  const path = usePathname(), [solid, setSolid] = useState(false), menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { const f = () => { const c = document.querySelector("[data-sheet]"); setSolid(!!c && c.getBoundingClientRect().top < 60); }; f(); addEventListener("scroll", f, { passive: true }); const o = new ResizeObserver(f); o.observe(document.body); return () => { removeEventListener("scroll", f); o.disconnect(); }; }, [path]);
  useEffect(() => menu.current?.close(), [path]);
  const here = (h: string) => (path === h ? "page" : undefined);
  return (
    <header className="head" data-solid={solid} data-book={path === "/book"}>
      <div className="flex h-[var(--head)] items-center gap-x-9 px-[max(3vw,18px)]">
        <Link href="/" aria-label="Foldaway home" className="mr-auto"><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-9 font-bold min-[861px]:flex">{links.map(([h, t]) => <Link key={h} href={h} aria-current={here(h)}>{t}</Link>)}</nav>
        <Link href="/book" data-cta className="btn !min-h-[46px] !px-5">Book<span className="max-[420px]:sr-only">&nbsp;a table</span></Link>
        <button type="button" className="-ml-5 grid size-11 place-items-center min-[861px]:hidden" aria-label="Open menu" onClick={() => menu.current?.showModal()}><svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden="true"><path d="M2 5l10 3 10-3v4l-10 3L2 9zM2 13l10 3 10-3v4l-10 3-10-3z" /></svg></button>
      </div>
      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-sun p-[18px] text-ink" onClick={(e) => { if ((e.target as Element).closest("a")) menu.current?.close(); }}>
        <div className="flex items-center justify-between"><Logo /><button type="button" className="btn btn-paper !min-h-[46px]" onClick={() => menu.current?.close()}>Close</button></div>
        <nav aria-label="Pages" className="cut mt-10 grid text-[2.7rem]">{[["/", "Home"], ...links, ["/book", "Book a table"], ["/how-it-folds", "How it folds"]].map(([h, t]) => <Link key={h} href={h} aria-current={here(h)} className="py-2">{t}</Link>)}</nav>
      </dialog>
    </header>
  );
}
