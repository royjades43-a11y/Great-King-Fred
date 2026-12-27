// Storyboard renderer: frames -> one contact-sheet JPG (3 across), each frame captioned with its voiceover line.
// frame = { place: "farm" | ["civic", "COURT"], cam: [x, y, zoom], draw: svg (world coords), line: "voiceover text" }
import { writeFileSync, unlinkSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { createRequire } from "node:module";
import { PLACES } from "./world.mjs";
import { C } from "../../moneybrain/tools/kit.mjs";

const require = createRequire(import.meta.url);
const camT = ([x, y, z]) => `translate(960 540) scale(${z}) translate(${-x} ${-y})`;
export function frameSvg(f) {
  const [name, ...args] = [].concat(f.place);
  return `<svg viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"><rect width="1920" height="1080" fill="${C.paper}"/>
    <g transform="${camT(f.cam || [1200, 600, 0.8])}">${PLACES[name](...args)}${f.draw || ""}</g>${f.overlay || ""}</svg>`;
}
export async function board(frames, outFile, title = "") {
  mkdirSync(dirname(outFile), { recursive: true });
  const F = relative(dirname(outFile), join(dirname(new URL(import.meta.url).pathname), "../../moneybrain/assets/fonts"));
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face { font-family: "Archivo Black"; src: url("${F}/ArchivoBlack.woff2"); }
    @font-face { font-family: "Patrick Hand"; src: url("${F}/PatrickHand.woff2"); }
    @font-face { font-family: "Space Mono"; font-weight: 700; src: url("${F}/SpaceMono.woff2"); }
    body{margin:0;background:${C.ink};font-family:"Patrick Hand";width:1920px;padding:24px;box-sizing:border-box}
    h1{font-family:"Archivo Black";color:${C.gold};margin:6px 8px 18px;font-size:40px}
    .g{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
    .f{background:${C.paper};border-radius:10px;overflow:hidden}
    svg{display:block;width:100%;height:auto}
    .n{font-family:"Archivo Black";color:${C.red};font-size:20px;padding:10px 14px 0}
    .l{padding:2px 14px 14px;font-size:27px;line-height:1.15;color:${C.ink}}
  </style></head><body>${title ? `<h1>${title}</h1>` : ""}<div class="g">${frames.map((f, i) => `<div class="f">${frameSvg(f)}<div class="n">${String(i + 1).padStart(2, "0")}${f.label ? " · " + f.label : ""}</div><div class="l">${f.line || ""}</div></div>`).join("")}</div></body></html>`;
  const tmp = outFile.replace(/\.jpg$/, ".html");
  writeFileSync(tmp, html);
  const { chromium } = require("playwright");
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1000 } });
  await p.goto("file://" + tmp);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: outFile, type: "jpeg", quality: 85, fullPage: true });
  await b.close(); unlinkSync(tmp);
  return outFile;
}
