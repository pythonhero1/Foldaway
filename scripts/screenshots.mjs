// Takes the README pictures. Needs the site running: node scripts/screenshots.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";
const b = await chromium.launch(), root = new URL("..", import.meta.url).pathname;
async function shot(path, { w = 1280, h = 780, click = [], leaf, month, table, turn, el, mobile } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: turn ? "no-preference" : "reduce", isMobile: !!mobile, hasTouch: !!mobile }), p = await c.newPage(); await p.goto(`http://localhost:3400${path}`); await p.waitForSelector("[data-ready=true]");
  if (turn) await p.waitForTimeout(6000);
  if (leaf !== undefined || turn) await p.evaluate(([n, t]) => { const k = document.querySelectorAll("[data-leaf]")[n]; scrollTo({ top: k.offsetTop + (t ? innerHeight * (0.9 + t) : 20), behavior: "instant" }); }, [leaf ?? 0, turn]);
  for (const n of click) await p.getByRole("button", { name: n, exact: true }).first().evaluate((e) => e.click());
  if (month) await p.getByRole("slider").fill(String(month));
  if (table) { await p.locator('.panel [aria-label^="Table "]:enabled').nth(table).click(); await p.locator("#name").fill("Robin"); await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" })); }
  if (el) await p.locator(el).first().evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: "instant" }));
  await p.waitForTimeout(turn ? 5000 : 1500); const o = await p.screenshot(); await c.close(); return o;
}
const one = async (f, path, o) => sharp(await shot(path, o)).webp({ quality: 82 }).toFile(`${root}docs/${f}.webp`), m = { w: 390, h: 800, mobile: true };
const jobs = [
  () => one("home", "/", { w: 1440, h: 860 }), () => one("evening", "/", { click: ["Winter", "Evening"] }), () => one("turn", "/", { leaf: 1, turn: 0.42 }), () => one("table", "/menu", { click: ["Crab on toast, £13", "Whole sea bream, £24", "Chocolate cake, £9"] }),
  () => one("kitchen", "/kitchen", { click: ["Oven"] }), () => one("garden", "/garden", { month: 10 }), () => one("book", "/book", { table: 1 }), () => one("people", "/people"), () => one("cast", "/people", { el: "article" }), () => one("menu", "/menu", { el: "[aria-labelledby=m-0]" }),
  async () => { const s = await Promise.all([shot("/", m), shot("/menu", m), shot("/garden", { ...m, month: 1 }), shot("/book", m)]), g = 16; await sharp({ create: { width: 4 * 390 + 3 * g, height: 800, channels: 4, background: "#0000" } }).composite(s.map((input, i) => ({ input, left: i * (390 + g), top: 0 }))).webp({ quality: 82 }).toFile(`${root}docs/mobile.webp`); },
];
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) await j(); })); await b.close();
