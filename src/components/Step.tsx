"use client";
import { useEffect } from "react";
import { PAGES, set, useBook, type PageId } from "@/engine/state";
/** One opening of the book: words at the top, tabs along the bottom, and the paper scene showing through between them. */
export function Step({ id, title, blurb, children, as: H = "h2" }: { id: PageId; title: React.ReactNode; blurb: React.ReactNode; children?: React.ReactNode; as?: "h1" | "h2" }) {
  const eve = useBook((s) => s.eve), dark = id === "room" || (id === "street" && eve);
  return (
    <section data-step={id} data-touch className={`step ${dark ? "on-dark" : ""}`}>
      <div data-head><H className="huge max-w-[8em]">{title}</H></div>
      <div data-dock><div className="blurb">{blurb}</div>{children}</div>
    </section>
  );
}
/** Turns the book to a page when its address opens. */
export function TurnTo({ id }: { id: PageId }) { useEffect(() => { set({ page: PAGES.indexOf(id), scrub: false, end: 0, shut: false, fold: null }); }, [id]); return null; }
