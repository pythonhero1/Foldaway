// What the visitor has done to the book. React and the 3D scene both read this, and neither knows about the other.
import { useSyncExternalStore } from "react";
import { midMonth, seasonOf, type Season } from "@/data/garden";
export const PAGES = ["street", "table", "kitchen", "garden", "room", "people"] as const;
export type PageId = (typeof PAGES)[number];
export type State = {
  /** Where the book is open: 0 is the street, 5 the people. Scrolling gives values in between. */ page: number;
  /** True when the page follows the scroll bar exactly. */ scrub: boolean;
  /** 0 open, 1 closed on its back cover. */ end: number;
  shut: boolean; fold: number | null; month: number; eve: boolean; dinner: [number, number, number]; cook: number; spice: number; table: number; party: number; taken: number[]; late: boolean; name: string; person: number; ready: boolean; still: boolean;
};
let state: State = { page: 0, scrub: false, end: 0, shut: false, fold: null, month: 7, eve: false, dinner: [0, 1, 0], cook: -1, spice: 0, table: 0, party: 2, taken: [2, 6], late: false, name: "", person: 0, ready: false, still: false };
const first = state, subs = new Set<() => void>();
export const get = () => state;
export function set(p: Partial<State>) { let same = true; for (const k in p) if (p[k as keyof State] !== state[k as keyof State]) same = false; if (same) return; state = { ...state, ...p }; subs.forEach((f) => f()); }
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export function useBook<T>(f: (s: State) => T): T { return useSyncExternalStore(subscribe, () => f(state), () => f(first)); }
export const setSeason = (s: Season) => set({ month: midMonth[s] });
export const setDish = (course: number, i: number) => { const d = [...state.dinner] as State["dinner"]; d[course] = i; set({ dinner: d }); };
const day: Record<Season, string> = { spring: "#ffb3c7", summer: "#ffcb1f", autumn: "#ff8533", winter: "#a4d8f7" }, night: Record<Season, string> = { spring: "#5a2a6e", summer: "#33297d", autumn: "#5b2352", winter: "#23367a" };
/** The colour of the table the book lies on, and of the words over it. */
export function theme(s: State) {
  const id = PAGES[Math.min(5, Math.max(0, Math.round(s.page)))], se = seasonOf(s.month), dark = (id === "street" && s.eve) || id === "room";
  return { id, dark, bg: id === "street" ? (s.eve ? night : day)[se] : id === "garden" ? day[se] : id === "table" ? "#ff9fb5" : id === "kitchen" ? "#6cc3f2" : id === "room" ? (s.late ? "#0a3d49" : "#0b6f72") : "#b9a2f5" };
}
