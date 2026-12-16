// node crop.mjs <png> <outprefix> [segH] [y0] [y1]


import { PNG } from "pngjs";
import fs from "node:fs";
const [f, prefix, segArg, y0Arg, y1Arg] = process.argv.slice(2);
const src = PNG.sync.read(fs.readFileSync(f));
const seg = Number(segArg || 1100);
const y0 = Number(y0Arg || 0), y1 = Math.min(Number(y1Arg || src.height), src.height);
let i = 0;
for (let y = y0; y < y1; y += seg, i++) {
  const h = Math.min(seg, y1 - y);
  const dst = new PNG({ width: src.width, height: h });
  PNG.bitblt(src, dst, 0, y, src.width, h, 0, 0);
  fs.writeFileSync(`${prefix}_${i}.png`, PNG.sync.write(dst));
}
console.log(i, "segments");
