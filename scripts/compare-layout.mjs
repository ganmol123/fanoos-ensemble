// Match text elements between the live and local layout dumps and print the ones
// whose position or size differs, in page order. Needs both captures run with --dump.
//
//   node scripts/compare-layout.mjs home-1440 [minDelta=2]
import fs from "node:fs";

const [key, minArg] = process.argv.slice(2);
const min = Number(minArg ?? 2);
const load = (dir) => JSON.parse(fs.readFileSync(`reference/${dir}/${key}.json`, "utf8"));
const live = load("live");
const local = load("local");

const norm = (t) => (t || "").replace(/\s+/g, " ").trim();
// Only elements whose own text is visible, and inside the viewport horizontally.
const texts = (d) => d.rows.filter((r) => r.text && r.x > -50 && r.x < 3000);
const pool = texts(local).map((r) => ({ ...r, used: false }));

let shown = 0;
for (const a of texts(live)) {
  const b = pool.find((r) => !r.used && norm(r.text) === norm(a.text));
  if (!b) {
    console.log(`MISSING  y=${a.y} "${norm(a.text).slice(0, 50)}"`);
    continue;
  }
  b.used = true;
  const d = { x: b.x - a.x, y: b.y - a.y, w: b.w - a.w, h: b.h - a.h };
  const font = a.style.fontSize !== b.style.fontSize || a.style.fontWeight !== b.style.fontWeight;
  if (Object.values(d).some((v) => Math.abs(v) >= min) || font) {
    shown++;
    console.log(
      `y=${String(a.y).padStart(5)} dx=${d.x} dy=${d.y} dw=${d.w} dh=${d.h}` +
        (font ? ` font ${a.style.fontSize}/${a.style.fontWeight} -> ${b.style.fontSize}/${b.style.fontWeight}` : "") +
        `  "${norm(a.text).slice(0, 45)}"`,
    );
  }
}
console.log(`${shown} differing; docHeight live ${live.docHeight} local ${local.docHeight}`);
