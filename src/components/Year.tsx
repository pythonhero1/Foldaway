"use client";
import { crops, months } from "@/data/garden";
import { inMonth } from "@/data/menu";
import { set, useBook } from "@/engine/state";
import { Paper } from "./Paper";
/** Which crop is ready in which month. Choosing a month here turns the garden above as well. */
export function Year() {
  const m = useBook((s) => s.month);
  return (
    <div className="relative mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="What is ready in each month">
      <table className="w-full min-w-[860px] border-separate border-spacing-x-1 border-spacing-y-1.5 text-left"><caption className="sr-only">Vegetables and fruit by month</caption>
        <thead><tr><th scope="col" className="w-[150px]">Crop</th>{months.map((n, i) => <th key={n} scope="col" className="p-0"><button type="button" className="chip w-full !min-h-[42px] !px-0 !text-[14.5px]" aria-pressed={m === i + 1} onClick={() => set({ month: i + 1 })}>{n.slice(0, 3)}</button></th>)}<th scope="col" className="w-[230px] pl-4">On the plate</th></tr></thead>
        <tbody>{crops.map((c) => <tr key={c.name}><th scope="row" className={inMonth(c.months, m) ? "font-extrabold" : "font-medium"}>{c.name}</th>{months.map((n, i) => { const on = inMonth(c.months, i + 1); return <td key={n} className={`h-9 rounded-md ${on ? (m === i + 1 ? "bg-red" : "bg-[#2f9e4f]") : "bg-ink/10"}`}><span className="sr-only">{on ? "Ready" : "Not ready"}</span></td>; })}<td className="pl-4">{c.use}</td></tr>)}</tbody></table>
    </div>
  );
}
export function Ready() { const m = useBook((s) => s.month), l = crops.filter((c) => inMonth(c.months, m)).map((c) => c.name.toLowerCase()); return <p aria-live="polite">Ready in {months[m - 1]}: {l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}` : l[0]}.</p>; }
/** What is ready this month, standing in a row. The rest folds flat. */
export function Row() {
  const m = useBook((s) => s.month);
  return <ul className="flex flex-wrap items-end gap-y-6" aria-hidden="true">{crops.map((c) => <li key={c.name} data-up={inMonth(c.months, m)} className="plant border-b-[14px] border-[#7a4526]"><Paper name={`crop-${c.name.toLowerCase()}`} w={460} h={391} className="w-[clamp(120px,14vw,210px)] max-w-none" /></li>)}</ul>;
}
