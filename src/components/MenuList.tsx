"use client";
import Link from "next/link";
import { useState } from "react";
import { bill, courses, inMonth, pick, pounds } from "@/data/menu";
import { months } from "@/data/garden";
import { setDish, useBook } from "@/engine/state";
import { Paper } from "./Paper";
const colours = ["bg-sun", "bg-paper", "bg-pink"];
/** The whole menu as words. Choosing here changes the table at the top of the page too. */
export function MenuList() {
  const d = useBook((s) => s.dinner), m = useBook((s) => s.month), [veg, setVeg] = useState(false), [now, setNow] = useState(false);
  return (
    <>
      <section data-sheet className="sheet bg-paper !pb-10"><h2 className="big max-w-[9em]">Three courses, nine ways to do it</h2><div role="group" aria-label="Show" className="mt-8 flex flex-wrap gap-2.5"><button type="button" className="chip" aria-pressed={veg} onClick={() => setVeg(!veg)}>Vegetarian only</button><button type="button" className="chip" aria-pressed={now} onClick={() => setNow(!now)}>Growing in {months[m - 1]}</button></div></section>
      {courses.map((c, i) => <section key={c.name} aria-labelledby={`m-${i}`} className={`${colours[i]} px-[max(4.4vw,18px)] py-[clamp(34px,4vw,64px)]`}><div className="grid gap-x-16 gap-y-6 min-[960px]:grid-cols-[1fr_2.6fr]"><h3 id={`m-${i}`} className="text-[clamp(1.9rem,3.2vw,3.2rem)]">{c.name}</h3><ul>{c.dishes.map((x, j) => { const out = (veg && !x.veg) || (now && !inMonth(x.months, m)), on = d[i] === j; return <li key={x.id} data-out={out} className={`flex flex-wrap items-center gap-x-6 gap-y-3 border-b-[3px] border-ink/90 py-5 transition-opacity last:border-0 ${out ? "opacity-35" : ""}`}><Paper name={`dish-${x.id}`} w={760} h={550} className={`fold w-[clamp(140px,15vw,230px)] shrink-0 ${on ? "scale-110 -rotate-3" : ""} transition-[scale,rotate] duration-300`} /><div className="min-w-[210px] flex-1"><p className="cut mid">{x.name}</p><p className="mt-1.5">{x.note}.{x.veg ? " Vegetarian." : ""}</p></div><span className="cut mid">{pounds(x.price)}</span><button type="button" className="chip min-w-[132px]" disabled={out} aria-pressed={on} aria-label={`${on ? "On the table:" : "Choose"} ${x.name}`} onClick={() => setDish(i, j)}>{on ? "On the table" : "Choose"}</button></li>; })}</ul></div></section>)}
      <section className="bg-red px-[max(4.4vw,18px)] py-[clamp(44px,5vw,84px)] text-white on-dark"><div className="flex flex-wrap items-end justify-between gap-8"><div aria-live="polite"><h2 className="big">Dinner is {pounds(bill(d))}</h2><p className="mt-4 max-w-[36em]">{pick(d).map((x) => x.name).join(", ")}. Service is included, and tap water comes in a jug shaped like a fish.</p></div><Link href="/book" className="btn btn-paper">Book a table for it</Link></div><div className="mt-10 grid max-w-[1000px] grid-cols-3 gap-4">{pick(d).map((x) => <Paper key={x.id} name={`dish-${x.id}`} w={760} h={550} className="w-full" />)}</div></section>
    </>
  );
}
