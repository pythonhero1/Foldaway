import { describe, expect, it } from "vitest";
import { beds, crops, midMonth, seasonOf, type Season } from "@/data/garden";
import { bill, courses, inMonth, pick } from "@/data/menu";
import { tables } from "@/data/room";
import { canSit, check, clock, isLate, nextDays, slots, takenAt } from "@/lib/booking";
import { addDays } from "@/lib/dates";
describe("menu", () => {
  it("adds up any dinner", () => { expect(bill([0, 0, 0])).toBe(41); expect(bill([2, 1, 2])).toBe(40); expect(pick([1, 2, 1]).map((d) => d.id)).toEqual(["beetroot", "chicken", "meringue"]); });
  it("understands a season that runs over New Year", () => { expect(inMonth([9, 3], 12)).toBe(true); expect(inMonth([9, 3], 1)).toBe(true); expect(inMonth([9, 3], 5)).toBe(false); expect(inMonth([5, 9], 9)).toBe(true); });
  it("always has something from every course in any month", () => { for (let m = 1; m <= 12; m++) for (const c of courses) expect(c.dishes.some((d) => inMonth(d.months, m))).toBe(true); });
});
describe("garden", () => {
  it("puts each middle month in its own season and always grows something", () => { for (const s of Object.keys(beds) as Season[]) { expect(seasonOf(midMonth[s])).toBe(s); expect(beds[s]).toHaveLength(4); } for (let m = 1; m <= 12; m++) expect(crops.some((c) => inMonth(c.months, m))).toBe(true); });
});
describe("booking", () => {
  const start = new Date(2027, 0, 1), year = Array.from({ length: 365 }, (_, i) => addDays(start, i));
  it("is closed on Mondays and opens in the evening from Tuesday", () => { expect(slots(new Date(2027, 0, 4))).toEqual([]); expect(slots(new Date(2027, 0, 5))[0]).toBe(1020); expect(slots(new Date(2027, 0, 3)).at(-1)).toBe(900); });
  it("never fills the room, always seats six, and gives the same answer twice", () => { for (const d of year) for (const t of slots(d)) { const full = takenAt(d, t); expect(new Set(full).size).toBe(full.length); expect(full.length).toBeLessThan(tables.length); expect(tables.some((q) => canSit(q.id, 6, full))).toBe(true); expect(takenAt(d, t)).toEqual(full); } });
  it("won't seat a big party at a small table", () => { const small = tables.find((t) => t.seats === 2)!; expect(canSit(small.id, 3, [])).toBe(false); expect(canSit(small.id, 2, [small.id])).toBe(false); expect(canSit(small.id, 2, [])).toBe(true); });
  it("writes times and offers two weeks", () => { expect(clock(720)).toBe("12 pm"); expect(clock(1110)).toBe("6:30 pm"); expect(isLate(1080)).toBe(true); expect(isLate(840)).toBe(false); expect(nextDays(start)).toHaveLength(14); });
  it("asks for a name and a real-looking email", () => { expect(check({ name: "", email: "nope" })).toEqual({ name: expect.any(String), email: expect.any(String) }); expect(check({ name: "Ada", email: "ada@example.com" })).toEqual({}); });
});
