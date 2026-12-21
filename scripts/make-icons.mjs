#!/usr/bin/env node
// Builds the favicon and touch icons from the dsl logo mark:
//   SRC=/path/to/originals node scripts/make-icons.mjs
// Browsers and app launchers need PNG here; everything else on the site is WebP.
import sharp from "sharp";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const file = path.join(process.env.SRC ?? "", "logo-2.png");
// The tagline under the mark is unreadable at icon sizes, so keep the fan and "dsl" only.
const trimmed = await sharp(file).trim({ threshold: 10 }).toBuffer();
const { width, height } = await sharp(trimmed).metadata();
const logo = await sharp(trimmed)
  .extract({ left: 0, top: 0, width, height: Math.round(height * 0.8) })
  .trim({ threshold: 10 })
  .toBuffer();

async function icon(size, out, pad) {
  const inner = Math.round(size * (1 - pad * 2));
  const mark = await sharp(logo).resize(inner, inner, { fit: "contain", background: "#ffffff" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: mark, gravity: "center" }])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(ROOT, out));
}

await icon(64, "src/app/icon.png", 0.04);
await icon(180, "src/app/apple-icon.png", 0.1);
console.log("icons written");
