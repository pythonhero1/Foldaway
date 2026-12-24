import { expect, test, type Page } from "@playwright/test";
test.use({ reducedMotion: "reduce" } as never);
const ready = (p: Page) => expect(p.locator("[data-stage]")).toHaveAttribute("data-ready", "true", { timeout: 30_000 });
test("season and evening change the whole site", async ({ page }) => {
  await page.goto("/"); await ready(page); const bg = () => page.evaluate(() => document.documentElement.style.getPropertyValue("--bg")); const summer = await bg();
  await page.getByRole("button", { name: "Autumn" }).first().click(); await expect(page.getByRole("button", { name: "Autumn" }).first()).toHaveAttribute("aria-pressed", "true"); const autumn = await bg(); expect(autumn).not.toBe(summer);
  await page.getByRole("button", { name: "Evening" }).click(); expect(await bg()).not.toBe(autumn); await expect(page.locator("html")).toHaveAttribute("data-dark", "true");
});
test("scrolling home turns through all six pages", async ({ page }) => {
  await page.goto("/"); await ready(page);
  for (const id of ["street", "table", "kitchen", "garden", "room", "people"]) { const i = ["street", "table", "kitchen", "garden", "room", "people"].indexOf(id); await page.evaluate((n) => { const k = document.querySelectorAll<HTMLElement>("[data-leaf]")[n]; scrollTo({ top: k.offsetTop + 40, behavior: "instant" }); }, i); await expect(page.locator("[data-stage]")).toHaveAttribute("data-page", id); }
});
test("the menu adds up and keeps the dinner for the booking", async ({ page }) => {
  await page.goto("/menu"); await page.getByRole("button", { name: "Choose Crab on toast" }).click(); await page.getByRole("button", { name: "Choose Whole sea bream" }).click(); await expect(page.getByRole("heading", { name: "Dinner is £45" })).toBeVisible();
  await page.getByRole("button", { name: "Vegetarian only" }).click(); await expect(page.locator('[data-out="true"]')).toHaveCount(4);
  await page.getByRole("link", { name: "Book a table for it" }).click(); await expect(page).toHaveURL(/\/book$/); await expect(page.getByText(/crab on toast, whole sea bream/)).toBeVisible();
});
test("the kitchen opens the oven and spins the spices", async ({ page }) => {
  await page.goto("/kitchen"); await page.getByRole("button", { name: "Oven", exact: true }).click(); await expect(page.getByText("Fry four kinds of mushroom hard").first()).toBeVisible();
  const said = page.locator("[data-dock] .blurb"), before = await said.textContent(); await page.getByRole("button", { name: "Spin the spices" }).click(); await expect(said).not.toHaveText(before!);
});
test("the month slider changes what is ready", async ({ page }) => {
  await page.goto("/garden"); await page.getByRole("slider", { name: "Month" }).fill("1"); await expect(page.getByText(/Ready in January:.*kale/)).toBeVisible(); await expect(page.locator('.plant[data-up="true"]')).toHaveCount(5);
  await page.getByRole("button", { name: "Jun", exact: true }).click(); await expect(page.getByText(/Ready in June:/)).toBeVisible();
});
test("books a table, with help when something is missing", async ({ page }) => {
  await page.goto("/book"); await page.getByRole("button", { name: "Place demo booking" }).click(); await expect(page.getByText("Pick a table", { exact: true })).toBeVisible(); await expect(page.getByText("Write the name for the card")).toBeVisible();
  const table = page.locator('.panel [aria-label^="Table "]:enabled').last(); await table.click(); await expect(table).toHaveAttribute("aria-pressed", "true"); await page.getByLabel("Your name").fill("Robin Lee"); await page.getByLabel("Email").fill("robin@example.com"); await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Place demo booking" }).click(); const done = page.getByRole("heading", { name: "Your card is on the table" }); await expect(done).toBeFocused(); await expect(page.getByText(/^Robin, see you on/)).toBeVisible(); await expect(page.getByText(/FA-\d{4}-\d+-\d/)).toBeVisible();
});
test("a table that is too small is let go", async ({ page }) => {
  await page.goto("/book"); await page.locator('.panel [aria-label*="seats 2"]:enabled').first().click(); await page.getByRole("group", { name: "Guests" }).getByRole("button", { name: "6" }).click(); await expect(page.locator('.panel [aria-label^="Table "][aria-pressed="true"]')).toHaveCount(0);
});
test("tapping the picture works too", async ({ page, isMobile }) => {
  test.skip(isMobile, "the same code runs for touch"); await page.goto("/kitchen"); await ready(page); await page.waitForTimeout(600);
  const { width, height } = page.viewportSize()!; let hit = false; for (let y = 0.4; y < 0.62 && !hit; y += 0.05) for (let x = 0.52; x < 0.72 && !hit; x += 0.05) { await page.mouse.click(width * x, height * y); hit = (await page.locator('[data-dock] [aria-pressed="true"]').count()) > 0; } expect(hit).toBe(true);
});
test("the pages in the menu are reachable", async ({ page, isMobile }) => {
  await page.goto("/"); if (isMobile) await page.getByRole("button", { name: "Open menu" }).click(); await page.getByRole("link", { name: "People", exact: true }).first().click(); await expect(page.getByRole("heading", { level: 1, name: "Meet the cast" })).toBeVisible(); await expect(page.locator("[data-stage]")).toHaveAttribute("data-page", "people");
  await page.goto("/nowhere"); await expect(page.getByRole("heading", { name: "That page fell out" })).toBeVisible();
});
