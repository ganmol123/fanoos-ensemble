// node summ.mjs <json> [y0] [y1]  -> compact table of the layout dump
import fs from "node:fs";
const [f, y0 = 0, y1 = 1e9] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(f, "utf8"));
console.log("docHeight", d.docHeight);
const short = (s) => (s || "").replace(/"/g, "").split(",")[0].replace(/ Placeholder.*/, "");
let prev = "";
for (const r of d.rows) {
  if (r.y < +y0 || r.y > +y1) continue;
  const s = r.style;
  const bits = [r.tag + (r.name ? `[${r.name}]` : ""), `${r.x},${r.y} ${r.w}x${r.h}`];
  if (r.text) bits.push(`"${r.text.slice(0, 50)}"`, `${short(s.fontFamily)} ${s.fontSize}/${s.lineHeight} w${s.fontWeight} ls${s.letterSpacing} ${s.color} ${s.textAlign}${s.textTransform !== "none" ? " " + s.textTransform : ""}${s.textDecorationLine !== "none" ? " " + s.textDecorationLine : ""}`);
  if (r.src) bits.push("src=" + r.src.replace("https://framerusercontent.com/images/", "").slice(0, 60));
  if (r.href) bits.push("href=" + r.href);
  if (s.backgroundColor !== "rgba(0, 0, 0, 0)") bits.push("bg=" + s.backgroundColor);
  if (s.backgroundImage !== "none") bits.push("bgimg=" + s.backgroundImage.slice(0, 80));
  if (s.borderRadius !== "0px") bits.push("r=" + s.borderRadius);
  if (s.boxShadow !== "none") bits.push("sh=" + s.boxShadow.slice(0, 60));
  if (s.borderTopWidth !== "0px") bits.push(`bd=${s.borderTopWidth} ${s.borderTopColor}`);
  if (s.opacity !== "1") bits.push("op=" + s.opacity);
  if (s.position === "fixed" || s.position === "sticky") bits.push(s.position);
  if (s.objectFit && s.objectFit !== "fill") bits.push("fit=" + s.objectFit);
  const line = bits.join(" | ");
  if (line !== prev) console.log(line);
  prev = line;
}
