// Rebuild the site's logo sizes from the approved new emblem.
// Original artwork remains in images-src; this only writes derived assets.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { rootDir } from "./paths.mjs";

const source = path.join(rootDir, "frontend/images-src/brand-logo-new.png");
const output = path.join(rootDir, "frontend/public/brand");
mkdirSync(output, { recursive: true });

for (const [filename, size] of [
  ["eduto-crest-192.webp", 192],
  ["eduto-crest-512.png", 512],
  ["favicon-64.png", 64],
  ["apple-touch-icon.png", 180],
  ["eduto-logo.webp", 1024],
]) {
  const image = sharp(source).rotate().resize(size, size, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });
  const encoder = filename.endsWith(".webp") ? image.webp({ quality: 95 }) : image.png();
  await encoder.toFile(path.join(output, filename));
  console.log(`✓ ${filename} (${size} × ${size})`);
}
