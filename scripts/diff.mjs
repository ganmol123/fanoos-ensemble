// Compare local screenshots against the live reference.
//
//   node scripts/diff.mjs                      # all pages/widths found in reference/local
//   node scripts/diff.mjs --pages home --widths 375
//
// Writes reference/diff/<page>-<width>.png (red = differing pixels) and prints, per
// screenshot: % of differing pixels, height of live vs local, and the 100px bands
// that differ most (to find which section is off).
import fs from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
}
const liveDir = arg("live", "reference/live");
const localDir = arg("local", "reference/local");
const outDir = arg("out", "reference/diff");
const pageFilter = arg("pages", null)?.split(",");
const widthFilter = arg("widths", null)?.split(",");
fs.mkdirSync(outDir, { recursive: true });

const files = fs
  .readdirSync(localDir)
  .filter((f) => f.endsWith(".png"))
  .filter((f) => {
    const m = f.match(/^(.*)-(\d+)\.png$/);
    return m && (!pageFilter || pageFilter.includes(m[1])) && (!widthFilter || widthFilter.includes(m[2]));
  })
  .sort();

const results = [];
for (const f of files) {
  const livePath = path.join(liveDir, f);
  if (!fs.existsSync(livePath)) continue;
  const a = PNG.sync.read(fs.readFileSync(livePath));
  const b = PNG.sync.read(fs.readFileSync(path.join(localDir, f)));
  const width = Math.min(a.width, b.width);
  const height = Math.max(a.height, b.height);
  // Pad the shorter image with magenta so missing height counts as difference.
  const pad = (img) => {
    const out = new PNG({ width, height });
    out.data.fill(0);
    for (let i = 0; i < out.data.length; i += 4) {
      out.data[i] = 255;
      out.data[i + 2] = 255;
      out.data[i + 3] = 255;
    }
    PNG.bitblt(img, out, 0, 0, width, Math.min(img.height, height), 0, 0);
    return out;
  };
  const A = pad(a);
  const B = pad(b);
  const diff = new PNG({ width, height });
  const n = pixelmatch(A.data, B.data, diff.data, width, height, { threshold: 0.15, alpha: 0.3 });
  fs.writeFileSync(path.join(outDir, f), PNG.sync.write(diff));

  // Per-band mismatch to locate problem areas.
  const bands = [];
  for (let y0 = 0; y0 < height; y0 += 100) {
    let c = 0;
    const y1 = Math.min(height, y0 + 100);
    for (let y = y0; y < y1; y++)
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) c++;
      }
    bands.push({ y0, pct: (100 * c) / ((y1 - y0) * width) });
  }
  const worst = bands
    .filter((b) => b.pct > 2)
    .sort((p, q) => q.pct - p.pct)
    .slice(0, 6)
    .map((b) => `${b.y0}:${b.pct.toFixed(0)}%`)
    .join(" ");
  const pct = (100 * n) / (width * height);
  // Same measure restricted to the rows both screenshots have.
  const common = Math.min(a.height, b.height);
  let nc = 0;
  for (let i = 0; i < width * common * 4; i += 4)
    if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) nc++;
  const pctCommon = (100 * nc) / (width * common);
  results.push({ f, pct, pctCommon, liveH: a.height, localH: b.height, worst });
}

console.log(
  "file".padEnd(28), "diff%".padStart(6), "common%".padStart(8), "liveH".padStart(6), "localH".padStart(7),
  " worst 100px bands (y:%)",
);
for (const r of results)
  console.log(
    r.f.padEnd(28), r.pct.toFixed(1).padStart(6), r.pctCommon.toFixed(1).padStart(8),
    String(r.liveH).padStart(6), String(r.localH).padStart(7), " " + r.worst,
  );
fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(results, null, 1));
