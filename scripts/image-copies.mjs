// Runs before `next build` (npm "prebuild"). image-loader.js sends phones the -800 / -1200
// copy of every JPEG/WebP in public/images, so a photo without its copies would 404 on
// phones. This makes any missing copies (sharp ships with Next); if it can't, the build
// stops and names the files rather than deploying broken images.
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIR = "public/images";
const SIZES = [[800, 72], [1200, 70]];
const todo = [];
for (const f of readdirSync(DIR)) {
  const m = /^(.+)\.(jpe?g|webp)$/i.exec(f);
  if (!m || /-(800|1200)$/.test(m[1])) continue;
  for (const [w, q] of SIZES) {
    const out = join(DIR, `${m[1]}-${w}.${m[2]}`);
    if (!existsSync(out)) todo.push({ src: join(DIR, f), out, w, q, webp: /webp/i.test(m[2]) });
  }
}
if (!todo.length) process.exit(0);

let sharp;
try { sharp = (await import("sharp")).default; } catch {
  console.error("image-copies: these photos need -800/-1200 copies and sharp isn't available:\n  " + todo.map((t) => t.out).join("\n  "));
  process.exit(1);
}
for (const t of todo) {
  const img = sharp(t.src).resize({ width: t.w, withoutEnlargement: true });
  await (t.webp ? img.webp({ quality: t.q }) : img.jpeg({ quality: t.q, progressive: true, mozjpeg: true })).toFile(t.out);
  console.log("image-copies: made " + t.out);
}
