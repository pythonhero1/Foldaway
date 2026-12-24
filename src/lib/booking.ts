import { tables } from "@/data/room";
import { addDays, toKey } from "./dates";
const range = (a: number, b: number) => Array.from({ length: (b - a) / 30 + 1 }, (_, i) => a + i * 30);
/** Arrival times for a day, in minutes after midnight. Closed on Mondays. */
export function slots(d: Date): number[] { const w = d.getDay(); return w === 1 ? [] : w === 0 ? range(720, 900) : w >= 5 ? [...range(720, 840), ...range(1020, 1260)] : range(1020, 1230); }
export const clock = (m: number) => { const h = Math.floor(m / 60), q = m % 60; return `${h % 12 || 12}${q ? `:${String(q).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`; };
export const isLate = (m: number) => m >= 1080;
/** Made-up guests. The same day and time always give the same full tables, and never all of them. */
export function takenAt(d: Date, slot: number): number[] {
  let h = 2166136261; for (const c of `${toKey(d)}${slot}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const busy = d.getDay() >= 5 && slot >= 1080 ? 4 : slot >= 1080 ? 3 : 2, ids = tables.map((t) => t.id), out: number[] = [];
  for (let i = 0; i < busy; i++) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; out.push(ids.splice(h % ids.length, 1)[0]); }
  // Always leave a long table, so a party of six can sit down.
  const long = tables.filter((t) => t.seats === 6).map((t) => t.id); if (long.every((i) => out.includes(i))) out.splice(out.indexOf(long[1]), 1);
  return out.sort((a, b) => a - b);
}
export const canSit = (id: number, party: number, taken: number[]) => { const t = tables.find((q) => q.id === id); return !!t && t.seats >= party && !taken.includes(id); };
export const nextDays = (from: Date, n = 14) => Array.from({ length: n }, (_, i) => addDays(from, i + 1));
export type Details = { name: string; email: string };
export function check(d: Details) { const e: Partial<Record<keyof Details, string>> = {}; if (d.name.trim().length < 2) e.name = "Write the name for the card"; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Write an email address, like name@example.com"; return e; }
export const reference = (d: Date, slot: number, table: number) => `FA-${toKey(d).slice(5).replace("-", "")}-${slot}-${table}`;
