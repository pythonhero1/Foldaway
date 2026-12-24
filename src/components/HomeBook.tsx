"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { set } from "@/engine/state";
import { CookTabs, CookText, DinnerTabs, DinnerText, MonthSlider, PeopleTabs, PersonText, SeasonTabs, TableTabs, TableText } from "./Controls";
import { Step } from "./Step";
/** Six openings of the book. Each one holds still for a while, then the page turns with the scroll bar. */
export function HomeBook() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let from = true;
    const show = (k: HTMLElement, o: number) => k.style.setProperty("--o", String(Math.min(1, Math.max(0, o))));
    const f = () => {
      const el = ref.current; if (!el) return; const h = innerHeight, kids = [...el.querySelectorAll<HTMLElement>("[data-leaf]")], y = scrollY - el.offsetTop; let page = 0, was = 1;
      kids.forEach((k, i) => { const end = k.offsetTop + k.offsetHeight; if (i < kids.length - 1) { const q = Math.min(1, Math.max(0, (y - (end - h)) / h)); page += q; show(k, Math.min(1 - q * 3, i ? (was - 0.55) * 3 : 1)); was = q; } else show(k, (was - 0.55) * 3); });
      const last = kids[kids.length - 1], stop = last.offsetTop + last.offsetHeight - h, e = Math.min(1, Math.max(0, (y - stop) / (h * 0.9))); if (e) show(last, 1 - e * 3); set({ page, scrub: !from, end: e }); from = false;
    };
    set({ shut: false, fold: null }); f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  const leaf = (n: React.ReactNode, k: string) => <div key={k} data-leaf className="relative h-[190svh]"><div className="sticky top-0">{n}</div></div>;
  return (
    <div ref={ref} data-story className="relative">
      {leaf(<Step as="h1" id="street" title="Dinner unfolds here" blurb={<p>A restaurant inside a pop-up book. Drag the page to fold it, pull a tab, or scroll to turn over.</p>}><SeasonTabs /></Step>, "street")}
      {leaf(<Step id="table" title="Fold up your supper" blurb={<DinnerText />}><DinnerTabs /></Step>, "table")}
      {leaf(<Step id="kitchen" title="Lift every lid" blurb={<><CookText /><Link href="/kitchen" className="link mt-2 inline-block">Read the recipes</Link></>}><CookTabs /></Step>, "kitchen")}
      {leaf(<Step id="garden" title="Turn the year" blurb={<><p>Move through the year and see what comes up behind the kitchen.</p><Link href="/garden" className="link mt-2 inline-block">See what’s growing</Link></>}><MonthSlider /></Step>, "garden")}
      {leaf(<Step id="room" title="Pick your table" blurb={<TableText />}><TableTabs /></Step>, "room")}
      {leaf(<Step id="people" title="Meet the cast" blurb={<><PersonText /><Link href="/people" className="link mt-2 inline-block">Meet everyone</Link></>}><PeopleTabs /></Step>, "people")}
      <div className="relative h-[170svh]"><section className="step !sticky top-0" data-touch aria-label="The end"><div data-head><h2 className="huge max-w-[7em]">The end. Now come and eat.</h2></div><div data-dock className="pb-10"><p className="blurb !pb-0">1 Crease Corner, Paperton. Closed on Mondays.</p><Link href="/book" className="btn">Book a table</Link></div></section></div>
    </div>
  );
}
