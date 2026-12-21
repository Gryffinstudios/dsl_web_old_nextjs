#!/usr/bin/env node
/**
 * Converts the source images listed in scripts/image-sources.json into
 * responsive WebP files under public/img and writes src/data/images.json.
 *
 *   SRC=/path/to/originals node scripts/optimize-images.mjs
 *
 * Every image gets one file per width in WIDTHS that is smaller than its cap,
 * plus one at the cap itself, named `<name>-<width>.webp`. The cap is the
 * smaller of the image's own width and the `cap` given for it, so nothing is
 * ever upscaled. The image loader (src/lib/image-loader.ts) picks the file.
 *
 * Quality: photos start at q80, images with transparency at q86 with full
 * alpha quality. If the full-size result scores below TARGET SSIM against the
 * source, quality is raised in steps (up to MAX_Q) until it passes, so detailed
 * photos and smooth portrait backdrops keep their quality while flat graphics
 * stay small. Each output's SSIM is reported.
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = process.env.SRC;
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "src/data/images.json");
// Must match images.deviceSizes + images.imageSizes in next.config.ts.
export const WIDTHS = [96, 192, 384, 640, 828, 1080, 1440, 1920];
// Quality floor: raise WebP quality until the full-size file reaches this SSIM.
const TARGET = 0.975;
const MAX_Q = 92;

if (!SRC) {
  console.error("Set SRC to the folder holding the original images.");
  process.exit(1);
}

const sources = JSON.parse(
  await fs.readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8"),
);
await fs.mkdir(OUT, { recursive: true });

const only = process.argv.slice(2);
const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8").catch(() => "{}"));
let totalIn = 0;
let totalOut = 0;

async function ssim(a, b, w, h) {
  // Mean SSIM on luma, 8x8 windows. Good enough to catch visible damage.
  const [x, y] = await Promise.all(
    [a, b].map((buf) =>
      sharp(buf).resize(w, h).flatten({ background: "#fff" }).greyscale().raw().toBuffer(),
    ),
  );
  const C1 = (0.01 * 255) ** 2;
  const C2 = (0.03 * 255) ** 2;
  let sum = 0;
  let n = 0;
  for (let by = 0; by + 8 <= h; by += 8) {
    for (let bx = 0; bx + 8 <= w; bx += 8) {
      let mx = 0, my = 0;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        const k = (by + j) * w + bx + i;
        mx += x[k];
        my += y[k];
      }
      mx /= 64;
      my /= 64;
      let vx = 0, vy = 0, cov = 0;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        const k = (by + j) * w + bx + i;
        vx += (x[k] - mx) ** 2;
        vy += (y[k] - my) ** 2;
        cov += (x[k] - mx) * (y[k] - my);
      }
      vx /= 63;
      vy /= 63;
      cov /= 63;
      sum += ((2 * mx * my + C1) * (2 * cov + C2)) / ((mx * mx + my * my + C1) * (vx + vy + C2));
      n++;
    }
  }
  return n ? sum / n : 1;
}

const report = [];
for (const s of sources) {
  if (only.length && !only.includes(s.name)) continue;
  const file = path.join(SRC, s.file);
  const input = await fs.readFile(file);
  totalIn += input.length;
  let img = sharp(input, { limitInputPixels: false }).rotate();
  if (s.crop) img = img.extract(s.crop);
  if (s.trim) img = img.trim({ threshold: 10 });
  const base = await img.png().toBuffer();
  const meta = await sharp(base).metadata();
  const alpha = meta.hasAlpha && !s.opaque;
  const cap = Math.min(meta.width, s.cap ?? 1920);
  const widths = [...WIDTHS.filter((w) => w < cap), cap];
  const height = Math.round((meta.height * cap) / meta.width);
  const encode = (w, quality) =>
    sharp(base)
      .resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" })
      .webp({ quality, alphaQuality: 100, effort: 6, smartSubsample: true, smartDeblock: true })
      .toBuffer();

  // Pick the lowest quality that keeps the full-size file visually identical
  // (SSIM >= TARGET against the source), starting from the default.
  const ref = await sharp(base).resize({ width: cap }).png().toBuffer();
  const sw = Math.min(cap, 800);
  const sh = Math.max(8, Math.round((sw * height) / cap));
  let quality = s.quality ?? (alpha ? 86 : 80);
  let largest = await encode(cap, quality);
  let score = await ssim(ref, largest, sw, sh);
  while (score < TARGET && quality < MAX_Q) {
    quality = Math.min(MAX_Q, quality + 4);
    largest = await encode(cap, quality);
    score = await ssim(ref, largest, sw, sh);
  }
  // A source that is already a WebP of the same size and smaller wins as is.
  if (!s.crop && !s.trim && meta.format === "webp" && cap === meta.width && input.length < largest.length) {
    largest = input;
  }
  for (const w of widths) {
    const buf = w === cap ? largest : await encode(w, quality);
    await fs.writeFile(path.join(OUT, `${s.name}-${w}.webp`), buf);
    totalOut += buf.length;
  }
  manifest[s.name] = { w: cap, h: height };
  report.push({ name: s.name, from: input.length, to: largest.length, w: cap, ssim: score, quality });
  console.log(
    `${s.name.padEnd(48)} ${String(Math.round(input.length / 1024)).padStart(6)}KB -> ${String(
      Math.round(largest.length / 1024),
    ).padStart(4)}KB @${cap}w  q${quality}  ssim ${score.toFixed(4)}`,
  );
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(MANIFEST, JSON.stringify(sorted, null, 1) + "\n");
if (report.length) {
  const min = report.reduce((a, b) => (a.ssim < b.ssim ? a : b));
  console.log(
    `\n${report.length} images. Sources ${(totalIn / 1e6).toFixed(1)} MB, all WebP variants ${(totalOut / 1e6).toFixed(1)} MB. Lowest SSIM ${min.ssim.toFixed(4)} (${min.name}).`,
  );
}
