// Makes the paper pictures in public/cut from the book's own shapes: node scripts/stills.mjs
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { chromium } from "@playwright/test";
import sharp from "sharp";
const root = fileURLToPath(new URL("..", import.meta.url));
const out = await build({ root, configFile: false, logLevel: "error", define: { "process.env.NODE_ENV": "\"production\"" }, publicDir: false, resolve: { alias: { "@": `${root}src` } }, build: { write: false, minify: false, lib: { entry: `${root}scripts/render/stills.ts`, formats: ["iife"], name: "Stills" } } });
const code = (Array.isArray(out) ? out[0] : out).output[0].code, browser = await chromium.launch(), page = await browser.newPage();
page.on("pageerror", (e) => console.log(e.message)); await page.setContent("<body></body>"); await page.addScriptTag({ content: code });
for (const n of await page.evaluate(() => window.names)) { const u = await page.evaluate((x) => window.take(x), n); await sharp(Buffer.from(u.split(",")[1], "base64")).webp({ quality: 84, alphaQuality: 90 }).toFile(`${root}public/cut/${n}.webp`); }
await browser.close();
