// Builds the web-sized hero images from the full-resolution originals.
//
//   assets/hero-src/*  (originals, not deployed)  ->  public/images/hero/*.webp
//
// Re-run after adding or replacing a hero photo:  npm run optimize:hero
//
// The site is a static export with `images.unoptimized: true`, so next/image
// serves files as-is — whatever lands in public/ is exactly what visitors download.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR = path.join(process.cwd(), "assets", "hero-src");
const OUT_DIR = path.join(process.cwd(), "public", "images", "hero");

// Stack photos render at 180×180 (HeroPhotoCard PHOTO_SIZE) — export at 2× for retina.
// fit: "cover" + centre crop matches the card's object-cover.
const STACK_PHOTO = { width: 360, height: 360, fit: "cover", quality: 80 };
// Desk background renders behind the notebook, faded by .hero-desk-mask.
const DESK_BG = { width: 1600, fit: "inside", withoutEnlargement: true, quality: 70 };

const JOBS = [
  { src: "photo-1.png", out: "photo-1.webp", ...STACK_PHOTO },
  { src: "photo-2.jpg", out: "photo-2.webp", ...STACK_PHOTO },
  { src: "photo-3.jpg", out: "photo-3.webp", ...STACK_PHOTO },
  { src: "photo-4.png", out: "photo-4.webp", ...STACK_PHOTO },
  { src: "desk-bg.jpg", out: "desk-bg.webp", ...DESK_BG },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

await fs.mkdir(OUT_DIR, { recursive: true });

let before = 0;
let after = 0;
for (const { src, out, quality, ...resize } of JOBS) {
  const srcPath = path.join(SRC_DIR, src);
  const outPath = path.join(OUT_DIR, out);
  const info = await sharp(srcPath)
    .rotate() // respect EXIF orientation
    .resize(resize)
    .webp({ quality, effort: 6 })
    .toFile(outPath);
  const { size } = await fs.stat(srcPath);
  before += size;
  after += info.size;
  console.log(`${src.padEnd(14)} ${kb(size).padStart(8)} -> ${out.padEnd(14)} ${kb(info.size).padStart(6)}  (${info.width}×${info.height})`);
}
console.log(`total          ${kb(before).padStart(8)} -> ${kb(after).padStart(21)}`);
