import type { Metadata } from "next";

/** Per-page metadata with a canonical URL and matching Open Graph fields. */
export function pageMeta(title: string, description: string, path: string, image?: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      ...(image ? { images: [{ url: `/img/${image}-1080.webp` }] } : {}),
    },
  };
}
