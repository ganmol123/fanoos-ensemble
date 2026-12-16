// Capture full-page screenshots (and optionally a layout dump) of every page at
// the three reference widths.
//
//   node scripts/capture.mjs --base https://www.fanoosensemble.com --out reference/live --dump
//   node scripts/capture.mjs --base http://localhost:3000 --out reference/local
//
// Options: --pages home,videos  (subset)   --widths 1440,375   --dump (write layout JSON)
//          --css "<rules>"  inject CSS after load (e.g. to lift the live phone Home height clip)
//          --suffix -unclipped  appended to output file names
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

export const PAGES = {
  home: "/",
  "the-ensemble": "/the-ensemble",
  workshops: "/workshops",
  "news-press": "/news-press",
  videos: "/videos",
  gallery: "/gallery",
  "bio-ahmadfanoos": "/bio-ahmadfanoos",
  "bio-mehranfanoos": "/bio-mehranfanoos",
  "bio-elhamfanoos": "/bio-elhamfanoos",
  "bio-sohailkarimi": "/bio-sohailkarimi",
  "coming-soon": "/coming-soon",
};
export const WIDTHS = [1440, 810, 375];

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  return v === undefined || v.startsWith("--") ? true : v;
}

const base = arg("base", "https://www.fanoosensemble.com").replace(/\/$/, "");
const out = arg("out", "reference/live");
const dump = Boolean(arg("dump", false));
const pages = String(arg("pages", Object.keys(PAGES).join(","))).split(",");
const widths = String(arg("widths", WIDTHS.join(","))).split(",").map(Number);
const injectCss = arg("css", "");
const suffix = arg("suffix", "");

// Runs in the page: list visible text/image/box elements with position and key styles.
function layoutDump() {
  const keep = [
    "fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "color",
    "backgroundColor", "textAlign", "textTransform", "borderRadius", "opacity",
    "objectFit", "position", "textDecorationLine", "fontStyle", "borderTopWidth",
    "borderTopColor", "boxShadow", "backgroundImage",
  ];
  const rows = [];
  const all = document.querySelectorAll("body *");
  for (const el of all) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "svg", "path"].includes(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const ownText = [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join(" ")
      .trim();
    const isImg = el.tagName === "IMG" || el.tagName === "IFRAME";
    const hasBg =
      cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none";
    if (!ownText && !isImg && !hasBg && !["A", "BUTTON", "INPUT", "TEXTAREA"].includes(el.tagName))
      continue;
    const style = {};
    for (const k of keep) style[k] = cs[k];
    rows.push({
      tag: el.tagName.toLowerCase(),
      name: el.getAttribute("data-framer-name") || undefined,
      text: ownText.slice(0, 80) || undefined,
      src: el.currentSrc || el.getAttribute("src") || undefined,
      href: el.getAttribute("href") || undefined,
      x: Math.round(r.left + scrollX),
      y: Math.round(r.top + scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
      style,
    });
  }
  return { docHeight: document.documentElement.scrollHeight, rows };
}

async function settle(page) {
  // Scroll through the page so appear-on-scroll effects and lazy images fire.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = page.viewportSize().height;
  for (let y = 0; y < h; y += Math.round(vh / 2)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page
    .waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 })
    .catch(() => {});
}

const browser = await chromium.launch();
fs.mkdirSync(out, { recursive: true });
for (const width of widths) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  for (const key of pages) {
    const page = await ctx.newPage();
    const url = base + PAGES[key];
    // The shared dev server can briefly show a build-error overlay while another page
    // is mid-edit; reload until it is gone (up to ~60s).
    for (let attempt = 0; attempt < 20; attempt++) {
      await page.goto(url, { waitUntil: "load", timeout: 60000 });
      await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
      const broken = await page.evaluate(() => {
        const portal = document.querySelector("nextjs-portal");
        const txt = portal?.shadowRoot?.textContent || "";
        return /Build Error|Runtime Error|Unhandled|Module not found/.test(txt);
      });
      if (!broken) break;
      console.log(`  dev overlay error on ${url}, retrying...`);
      await page.waitForTimeout(3000);
    }
    if (injectCss) await page.addStyleTag({ content: String(injectCss) });
    await page.waitForTimeout(1000);
    await settle(page);
    const file = path.join(out, `${key}-${width}${suffix}.png`);
    await page.screenshot({ path: file, fullPage: true, animations: "disabled" });
    if (dump) {
      const data = await page.evaluate(layoutDump);
      fs.writeFileSync(path.join(out, `${key}-${width}${suffix}.json`), JSON.stringify(data, null, 1));
    }
    console.log("captured", file);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
