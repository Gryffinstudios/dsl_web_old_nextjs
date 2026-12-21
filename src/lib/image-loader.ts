"use client";

/**
 * Maps next/image requests onto the WebP files made by
 * scripts/optimize-images.mjs. `src` looks like `/img/<name>/<maxWidth>`;
 * the file served is `/img/<name>-<width>.webp`, never wider than the
 * largest file that exists for that image.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const cut = src.lastIndexOf("/");
  const max = Number(src.slice(cut + 1));
  return `${src.slice(0, cut)}-${Math.min(width, max)}.webp`;
}
