import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
const paths = ["/", "/menu", "/kitchen", "/garden", "/book", "/people", "/how-it-folds"];
for (const path of paths) test(`${path} is accessible, steady and fits the screen`, async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.addInitScript(() => { const w = window as unknown as { cls: number }; w.cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { const s = e as unknown as { value: number; hadRecentInput: boolean }; if (!s.hadRecentInput) w.cls += s.value; })).observe({ type: "layout-shift", buffered: true }); });
  await page.goto(path); await expect(page.locator("h1")).toHaveCount(1); await expect(page.locator("[data-stage]")).toHaveAttribute("data-ready", "true", { timeout: 30_000 }); await page.waitForTimeout(900);
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).slice(0, 4)}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.05); expect(errors).toEqual([]);
});
test("without 3D graphics the pictures and the booking still work", async ({ page }) => {
  await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, t: string, ...a: unknown[]) { return /webgl/.test(t) ? null : (g as (...x: unknown[]) => unknown).call(this, t, ...a); } as never; });
  await page.goto("/people"); const still = page.locator(".stage .poster"); await expect(still).toHaveAttribute("src", "/posters/people.webp"); await expect.poll(() => still.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(500);
  await page.goto("/book"); await page.locator('.panel [aria-label^="Table "]:enabled').first().click(); await expect(page.locator('.panel [aria-label^="Table "][aria-pressed="true"]')).toHaveCount(1);
});
