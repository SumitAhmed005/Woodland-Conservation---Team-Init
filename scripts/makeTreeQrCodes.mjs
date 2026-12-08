/**
 * ================================================================================
 * File: makeTreeQrCodes.mjs
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Makes one QR code per Talking Tree, plus a printable sheet with all
 * of them (public/qr/index.html). Each code opens /sitemap?tree=<id>, which shows
 * that tree's card and gives its stamp.
 *
 * Run:  node scripts/makeTreeQrCodes.mjs
 * Different address:  SITE_URL=https://example.org node scripts/makeTreeQrCodes.mjs
 * ================================================================================
 */

import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

const SITE_URL = (process.env.SITE_URL || "http://ugdev.cs-smu.ca:5727").replace(/\/$/, "");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { trees } = JSON.parse(fs.readFileSync(path.join(root, "src/data/talkingTrees.json"), "utf8"));
const { talkingTrees } = JSON.parse(fs.readFileSync(path.join(root, "src/locales/en.json"), "utf8"));
const outDir = path.join(root, "public/qr");
fs.mkdirSync(outDir, { recursive: true });

const cards = [];
for (const tree of trees) {
  const url = `${SITE_URL}/sitemap?tree=${tree.id}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  fs.writeFileSync(path.join(outDir, `${tree.id}.svg`), svg);
  const name = talkingTrees.trees[tree.id]?.name || tree.id;
  cards.push(`<div class="card"><img src="${tree.id}.svg" alt="QR code for ${name}"><h2>${name}</h2><p>Scan to hear my story<br>and collect my stamp</p></div>`);
  console.log(`${tree.id}: ${url}`);
}

fs.writeFileSync(
  path.join(outDir, "index.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Talking Trees QR codes</title>
<style>
body{font-family:Calibri,Carlito,Arial,sans-serif;margin:24px;color:#111}
h1{font-weight:400;font-size:22px}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.card{border:2px dashed #999;border-radius:12px;padding:16px;text-align:center;break-inside:avoid}
.card img{width:220px;height:220px}
.card h2{font-weight:400;font-size:24px;margin:8px 0 4px}
.card p{margin:0;font-size:16px}
@media print{h1{display:none}body{margin:0}}
</style></head><body>
<h1>Talking Trees: print this page and cut out one sign per tree</h1>
<div class="grid">${cards.join("\n")}</div>
</body></html>
`
);
console.log(`Printable sheet: public/qr/index.html`);
