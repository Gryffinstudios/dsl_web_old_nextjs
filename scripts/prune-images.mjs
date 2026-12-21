#!/usr/bin/env node
// Removes images that no page uses: drops them from src/data/images.json and
// deletes their files from public/img. Run after changing content.
//   node scripts/prune-images.mjs          (dry run)
//   node scripts/prune-images.mjs --write
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const MANIFEST = path.join(ROOT, "src/data/images.json");
const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8"));
const keep = new Set(["hero-banner"]); // also used as the default social image

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|json)$/.test(e.name) && p !== MANIFEST) yield p;
  }
}
for await (const file of walk(path.join(ROOT, "src"))) {
  const text = await fs.readFile(file, "utf8");
  for (const m of text.matchAll(/"([a-z0-9-]+)"/g)) if (m[1] in manifest) keep.add(m[1]);
}

const unused = Object.keys(manifest).filter((n) => !keep.has(n));
const files = await fs.readdir(path.join(ROOT, "public/img"));
const doomed = files.filter((f) => {
  const name = f.replace(/-\d+\.webp$/, "");
  return !keep.has(name);
});
console.log(`${keep.size} images used, ${unused.length} unused (${doomed.length} files).`);
if (unused.length) console.log(unused.join("\n"));
if (process.argv.includes("--write")) {
  for (const f of doomed) await fs.unlink(path.join(ROOT, "public/img", f));
  for (const n of unused) delete manifest[n];
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");
  console.log("Pruned.");
}
