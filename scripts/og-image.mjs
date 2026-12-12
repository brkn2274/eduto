// Draws the link-preview image (WhatsApp, Instagram, Google) with the site's own fonts and palette.
//   node scripts/og-image.mjs   →   frontend/public/brand/og-image.jpg (1200×630)
// Text is set by Chrome, not by an image model, so Turkish letters are always right.
// The important part sits in the middle 630×630, so a square crop (WhatsApp) still reads.
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { rootDir } from "./paths.mjs";

const font = (pkg, file) => pathToFileURL(path.join(rootDir, "node_modules/@fontsource", pkg, "files", file)).href;
const crest = pathToFileURL(path.join(rootDir, "frontend/public/brand/eduto-crest-512.png")).href;
const out = path.join(rootDir, "frontend/public/brand/og-image.jpg");

// Fontsource splits each font into "latin" (ç ö ü) and "latin-ext" (ğ ş İ ı) files; both are needed.
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212";
const LATIN_EXT = "U+0100-0130,U+0132-02BA,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0,U+A720-A7FF";
const faces = () =>
  [
    ["Cormorant", "cormorant-garamond", "normal", 500],
    ["Cormorant", "cormorant-garamond", "italic", 500],
    ["Jost", "jost", "normal", 400],
    ["Jost", "jost", "normal", 500],
  ]
    .flatMap(([family, pkg, style, weight]) =>
      [
        ["latin", LATIN],
        ["latin-ext", LATIN_EXT],
      ].map(
        ([subset, range]) =>
          `@font-face{font-family:${family};font-style:${style};font-weight:${weight};src:url(${font(pkg, `${pkg}-${subset}-${weight}-${style}.woff2`)}) format("woff2");unicode-range:${range}}`,
      ),
    )
    .join("\n");

const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>
${faces()}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(ellipse 70% 90% at 50% 38%,#2f5d37 0%,#224629 55%,#1b3c23 100%);color:#f8ebd1;font-family:Jost,sans-serif}
.frame{position:absolute;inset:22px;border:1px solid rgb(178 206 86 / .45)}
.frame::after{content:"";position:absolute;inset:6px;border:1px solid rgb(178 206 86 / .18)}
main{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-bottom:8px}
img{width:132px;height:132px;border-radius:50%;border:1px solid #b2ce56;box-shadow:0 0 0 4px #1b3c23,0 0 0 5px rgb(178 206 86 / .55),0 14px 30px -10px rgb(0 0 0 / .6)}
.eyebrow{margin-top:30px;font-weight:500;font-size:17px;letter-spacing:.32em;text-transform:uppercase;color:#b2ce56}
h1{margin-top:14px;font-family:Cormorant,serif;font-weight:500;font-size:70px;line-height:1.02;letter-spacing:-.005em}
h1 em{color:#b2ce56}
.tri{display:flex;gap:6px;margin-top:26px}.tri i{width:22px;height:2px}
.tri i:nth-child(1){background:#009246}.tri i:nth-child(2){background:#f4f1e8}.tri i:nth-child(3){background:#ce2b37}
.foot{margin-top:18px;font-size:17px;letter-spacing:.06em;color:rgb(248 235 209 / .78)}
</style></head><body><div class="frame"></div><main>
<img src="${crest}" alt="">
<p class="eyebrow">İtalya'da lisans &amp; yüksek lisans</p>
<h1>İtalya'da okumak bir hayal değil,<br><em>bir plan.</em></h1>
<div class="tri"><i></i><i></i><i></i></div>
<p class="foot">Eduto · Torino · Ücretsiz ön görüşme</p>
</main></body></html>`;

const dir = mkdtempSync(path.join(tmpdir(), "eduto-og-"));
const file = path.join(dir, "og.html");
writeFileSync(file, html);
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: "png" });
  await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
  console.log(`Yazıldı: ${path.relative(rootDir, out)}`);
} finally {
  await browser.close();
  rmSync(dir, { recursive: true, force: true });
}
