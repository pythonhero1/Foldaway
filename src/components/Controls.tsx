"use client";
import Link from "next/link";
import { bill, courses, pounds } from "@/data/menu";
import { months, seasonOf, type Season } from "@/data/garden";
import { recipes, spices } from "@/data/kitchen";
import { people } from "@/data/people";
import { tables } from "@/data/room";
import { set, setDish, setSeason, useBook } from "@/engine/state";
import { canSit } from "@/lib/booking";
const Tab = ({ on, ...p }: { on: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" className="tab" aria-pressed={on} {...p} />;
export function SeasonTabs({ evening = true }: { evening?: boolean }) {
  const now = useBook((s) => seasonOf(s.month)), eve = useBook((s) => s.eve);
  return <div role="group" aria-label="Season and time of day" className="tabs">{(["spring", "summer", "autumn", "winter"] as Season[]).map((s) => <Tab key={s} on={now === s} onClick={() => setSeason(s)}>{s[0].toUpperCase() + s.slice(1)}</Tab>)}{evening && <Tab on={eve} onClick={() => set({ eve: !eve })}>Evening</Tab>}</div>;
}
export function DinnerTabs() {
  const d = useBook((s) => s.dinner);
  return <div className="sets flex flex-wrap items-end gap-x-6 gap-y-2.5">{courses.map((c, i) => <div key={c.name} role="group" aria-labelledby={`c-${c.name}`} className="set"><span id={`c-${c.name}`}>{c.name}</span><div className="tabs">{c.dishes.map((x, j) => <Tab key={x.id} on={d[i] === j} aria-label={`${x.name}, ${pounds(x.price)}`} onClick={() => setDish(i, j)}>{x.short}</Tab>)}</div></div>)}</div>;
}
export function DinnerText({ link = true }: { link?: boolean }) {
  const d = useBook((s) => s.dinner);
  return <><p aria-live="polite">{courses.map((c, i) => c.dishes[d[i]].name).join(", ").replace(/, (.)/g, (_, a: string) => `, ${a.toLowerCase()}`).replace(/, ([^,]*)$/, ", then $1")}. <span className="whitespace-nowrap">Dinner is {pounds(bill(d))}.</span></p>{link && <Link href="/menu" className="link mt-2 inline-block">See the whole menu</Link>}</>;
}
export function CookTabs() {
  const on = useBook((s) => s.cook), sp = useBook((s) => s.spice);
  return <div role="group" aria-label="Things to open" className="tabs">{recipes.map((r, i) => <Tab key={r.id} on={on === i} onClick={() => set({ cook: on === i ? -1 : i })}>{r.tool.replace(/^(Lift|Open|Uncover) the /, "").replace(/^./, (c) => c.toUpperCase())}</Tab>)}<button type="button" className="tab" onClick={() => set({ spice: (sp + 1) % spices.length })}>Spin the spices</button></div>;
}
export function CookText() {
  const on = useBook((s) => s.cook), sp = useBook((s) => s.spice), r = recipes[on];
  return <div aria-live="polite"><p>{r ? <><b>{r.name}.</b> {r.steps[0]}</> : "Lift a lid, open the oven, or tap things in the picture."}</p><p className="mt-1.5"><b>{spices[sp][0]}.</b> {spices[sp][1]}</p></div>;
}
export function MonthSlider() {
  const m = useBook((s) => s.month);
  return <label className="block w-full max-w-[560px] pb-4"><span className="cut mid flex justify-between">{months[m - 1]}</span><input type="range" min="1" max="12" value={m} aria-label="Month" aria-valuetext={months[m - 1]} className="range mt-2.5" onChange={(e) => set({ month: +e.target.value })} /></label>;
}
export function PeopleTabs() {
  const p = useBook((s) => s.person);
  return <div role="group" aria-label="People" className="tabs">{people.map((x, i) => <Tab key={x.id} on={p === i} onClick={() => set({ person: i })}>{x.name.split(" ")[0]}</Tab>)}</div>;
}
export function PersonText() { const p = people[useBook((s) => s.person)]; return <p aria-live="polite">“{p.line}”<br />{p.name}. {p.job}.</p>; }
export function TableTabs() {
  const at = useBook((s) => s.table), party = useBook((s) => s.party), taken = useBook((s) => s.taken);
  return <div role="group" aria-label="Tables" className="tabs">{tables.map((t) => <Tab key={t.id} on={at === t.id} disabled={!canSit(t.id, party, taken)} aria-label={`Table ${t.id}, ${t.place}, seats ${t.seats}${taken.includes(t.id) ? ", taken" : ""}`} onClick={() => set({ table: at === t.id ? 0 : t.id })}>{t.id}</Tab>)}</div>;
}
export function TableText() { const id = useBook((s) => s.table), t = tables.find((q) => q.id === id); return <><p aria-live="polite">{t ? `Table ${t.id}, ${t.place}. It seats ${t.seats}.` : "Tap a table with a number on it. The others are already eating."}</p><Link href="/book" className="btn mt-3">{t ? `Book table ${t.id}` : "Book a table"}</Link></>; }
