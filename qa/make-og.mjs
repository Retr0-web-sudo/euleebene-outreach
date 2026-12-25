import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(new URL("./package.json", import.meta.url));
const { chromium } = require("playwright-core");
const BASE = process.env.BASE_URL || "http://127.0.0.1:3000";
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, "..", "website", "public", "og.jpg");
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean).find((p) => fs.existsSync(p));

const browser = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), headless: true });
const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "load" });
await page.evaluate(() => document.fonts && document.fonts.ready);
await page.waitForTimeout(900);
// Clip to the hero area so the OG card shows the positioning statement and scenery.
const clipH = await page.evaluate(() => {
  const foot = document.querySelector(".home-hero-foot");
  const hero = document.querySelector(".home-hero");
  if (!foot || !hero) return 630;
  const bottom = foot.getBoundingClientRect().bottom + window.scrollY;
  return Math.min(630, Math.round(bottom));
});
console.log("clip height", clipH);
await page.screenshot({ path: OUT, type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await ctx.close();
await browser.close();
console.log("wrote", OUT, fs.statSync(OUT).size);
