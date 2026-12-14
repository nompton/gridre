// next/image with a static export can't resize, so every photo shipped at full size
// (a 1600-2400px original on a phone). Each JPEG/WebP under /images/ has -800 and
// -1200 copies beside it; this loader points srcset at the smallest one that fits.
// Anything else (SVG, PNG logos, other paths) is served as is.
// New photo in public/images? scripts/image-copies.mjs makes its copies before each build.
export default function imageLoader({ src, width }) {
  const m = /^(\/images\/.+?)\.(jpe?g|webp)$/i.exec(src);
  if (!m || /-(800|1200)$/.test(m[1])) return src;
  if (width <= 800) return `${m[1]}-800.${m[2]}`;
  if (width <= 1200) return `${m[1]}-1200.${m[2]}`;
  return src;
}
