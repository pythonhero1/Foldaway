// Stills for browsers without WebGL, and the share image. Needs the site running: node scripts/posters.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";
const at = process.env.SITE ?? "http://localhost:3400", b = await chromium.launch(), root = new URL("..", import.meta.url).pathname;
await Promise.all([["street", "/"], ["table", "/menu"], ["kitchen", "/kitchen"], ["garden", "/garden"], ["room", "/people"], ["people", "/people"]].map(async ([n, u]) => {
  const p = await b.newPage({ viewport: { width: 1500, height: 1000 }, reducedMotion: "reduce" }); await p.goto(at + (n === "room" ? "/" : u)); await p.waitForSelector("[data-ready=true]");
  if (n === "room") await p.evaluate(() => { const k = document.querySelectorAll("[data-leaf]")[4]; scrollTo({ top: k.offsetTop + 20, behavior: "instant" }); });
  await p.addStyleTag({ content: "main,header{visibility:hidden}html,body{background:none!important}" }); await p.waitForTimeout(1500); await sharp(await p.screenshot({ omitBackground: true })).webp({ quality: 82 }).toFile(`${root}public/posters/${n}.webp`); await p.close();
}));
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" }); await p.goto(at); await p.waitForSelector("[data-ready=true]"); await p.addStyleTag({ content: "nav,[data-cta],[data-dock]{display:none!important}" }); await p.waitForTimeout(1500); await sharp(await p.screenshot()).jpeg({ quality: 86 }).toFile(`${root}public/og.jpg`);
await b.close();
