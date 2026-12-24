"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { bill, pick, pounds } from "@/data/menu";
import { tables } from "@/data/room";
import { get, set, useBook } from "@/engine/state";
import { canSit, check, clock, isLate, nextDays, reference, slots, takenAt, type Details } from "@/lib/booking";
import { longDate } from "@/lib/dates";
import { useToday } from "@/lib/today";
import { Mark } from "./Logo";
import { Step, TurnTo } from "./Step";
const H = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} tabIndex={id ? -1 : undefined} className="mb-3 mt-9 text-[1.35rem] outline-none">{children}</h2>;
/** Books a paper table. Everything chosen here happens on the page of the book beside it. */
export function BookTable() {
  const today = useToday(), days = today ? nextDays(today) : [], firstOpen = days.findIndex((d) => slots(d).length > 0), [di, setDi] = useState<number | null>(null), [pickT, setT] = useState<number | null>(null);
  const day = days[di ?? firstOpen], list = day ? slots(day) : [], time = pickT !== null && list.includes(pickT) ? pickT : list.includes(1140) ? 1140 : list[0], taken = day && time !== undefined ? takenAt(day, time) : [], full = taken.join();
  const party = useBook((s) => s.party), table = useBook((s) => s.table), dinner = useBook((s) => s.dinner), [who, setWho] = useState<Details>({ name: "", email: "" }), [bad, setBad] = useState<Record<string, string | undefined>>({}), [wants, setWants] = useState(false), [done, setDone] = useState(false), chosen = tables.find((t) => t.id === table);
  // Tell the book which tables are full, and let go of a table that no longer fits.
  useEffect(() => { if (time === undefined) return; const taken = full.split(",").map(Number); set({ taken, late: isLate(time), ...(get().table && !canSit(get().table, party, taken) ? { table: 0 } : {}) }); }, [full, time, party]);
  useEffect(() => { set({ name: who.name }); }, [who.name]); useEffect(() => () => set({ name: "", late: false }), []);
  useEffect(() => { if (done) { document.querySelector<HTMLElement>("[data-done]")?.focus({ preventScroll: true }); scrollTo({ top: 0 }); } }, [done]);
  const send = (e: React.FormEvent) => { e.preventDefault(); const errors: Record<string, string | undefined> = { ...(table ? {} : { table: "Pick a table" }), ...check(who) }; setBad(errors); const first = Object.keys(errors)[0]; if (first) document.getElementById(first === "table" ? "b-table" : first)?.focus(); else setDone(true); };
  const err = (k: string) => bad[k] && <p id={`${k}-err`} className="mt-2 font-bold text-red">{bad[k]}</p>, food = pick(dinner).map((x) => x.name);
  return (
    <div className="withpanel relative" data-withpanel><TurnTo id="room" />
      <Step as="h1" id="room" title="Pick your table" blurb={null} />
      <div className="panel" data-panel>
        {done && day && chosen && time !== undefined ? (
          <article className="overflow-hidden rounded-2xl bg-sun" aria-labelledby="done"><div className="p-7"><Mark className="size-12" /><h2 id="done" data-done tabIndex={-1} className="big mt-5 !text-[2.7rem] outline-none">Your card is on the table</h2><p className="mt-4">{who.name.trim().split(/\s+/)[0]}, see you on {longDate(day)} at {clock(time)}.</p></div>
            <dl className="grid gap-4 border-t-4 border-dashed border-ink bg-pink p-7">{[["Table", `${chosen.id}, ${chosen.place}`], ["Guests", String(party)], ...(wants ? [["Dinner", `${food.join(", ")} (${pounds(bill(dinner))})`]] : []), ["Reference", reference(day, time, chosen.id)]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
            <div className="bg-pink px-7 pb-7"><p>This is a demo. Nothing was booked or sent.</p><button type="button" className="btn btn-paper mt-5" onClick={() => setDone(false)}>Change something</button></div></article>
        ) : (
          <form noValidate onSubmit={send}>
            <h2 className="mb-3 text-[1.35rem]">How many of you?</h2><div role="group" aria-label="Guests" className="grid grid-cols-6 gap-2">{[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" className="chip" aria-pressed={party === n} onClick={() => set({ party: n })}>{n}</button>)}</div>
            <H>Which day?</H><div role="group" aria-label="Day" className="grid min-h-[136px] grid-cols-7 gap-1.5">{days.map((d, i) => { const shut = !slots(d).length; return <button key={+d} type="button" className="chip !px-0 !text-[15px]" disabled={shut} aria-pressed={d === day} onClick={() => setDi(i)}><span className="block text-[13px]">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span> {d.getDate()}<span className="sr-only"> {d.toLocaleDateString("en-GB", { month: "long" })}{shut ? ", closed" : ""}</span></button>; })}</div>
            <H>What time?</H><div role="group" aria-label="Time" className="grid min-h-[100px] grid-cols-4 content-start gap-2">{list.map((t) => <button key={t} type="button" className="chip !px-1 !text-[15px]" aria-pressed={t === time} onClick={() => setT(t)}>{clock(t)}</button>)}</div>
            <H id="b-table">Which table?</H><div role="group" aria-label="Table" aria-describedby={bad.table ? "table-err" : undefined} className="grid grid-cols-4 gap-2">{tables.map((t) => <button key={t.id} type="button" className="chip" aria-pressed={table === t.id} disabled={!canSit(t.id, party, taken)} aria-label={`Table ${t.id}, ${t.place}, seats ${t.seats}${taken.includes(t.id) ? ", taken" : ""}`} onClick={() => { set({ table: t.id }); setBad({ ...bad, table: undefined }); }}>{t.id}</button>)}</div><p className="mt-2.5 min-h-[1.5em]" aria-live="polite">{chosen ? `Table ${chosen.id}, ${chosen.place}. It seats ${chosen.seats}.` : "Or tap a table in the picture."}</p>{err("table")}
            <H>Whose name goes on the card?</H><div className="grid gap-4">{([["name", "Your name", "text"], ["email", "Email", "email"]] as const).map(([k, l, t]) => <div key={k}><label htmlFor={k} className="mb-1 block font-bold">{l}</label><input id={k} type={t} autoComplete="off" className="field" value={who[k]} aria-invalid={!!bad[k]} aria-describedby={bad[k] ? `${k}-err` : undefined} onChange={(e) => { setWho({ ...who, [k]: e.target.value }); setBad({ ...bad, [k]: undefined }); }} />{err(k)}</div>)}</div>
            <label className="mt-6 flex cursor-pointer items-start gap-3"><input type="checkbox" className="mt-1 size-6 shrink-0 accent-red" checked={wants} onChange={(e) => setWants(e.target.checked)} /><span>Have my dinner ready: {food.join(", ").toLowerCase()}. <Link href="/menu" className="link whitespace-nowrap">Change it</Link></span></label>
            <button type="submit" className="btn mt-7 w-full">Place demo booking</button><p className="mt-4 text-[16px]">This is a demo. Made-up details are fine, and nothing leaves this page.</p>
          </form>
        )}
      </div>
    </div>
  );
}
