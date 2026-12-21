import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { posts } from "@/data/news";
import { allCategoryPaths, brands } from "@/lib/catalog";

const pages = [
  "/", "/about-us/", "/timeline/", "/contact-us/", "/careers/", "/it-solutions/", "/supply-chain-management/", "/soft-toys/",
  "/local-partners/", "/foreign-partners/", "/become-a-dealer/", "/ronet-marketing/", "/news/", "/brands/", "/privacy-policy/", "/terms-conditions/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: SITE_URL + p, priority: p === "/" ? 1 : 0.7 })),
    ...allCategoryPaths().map(({ category }) => ({ url: SITE_URL + category.path, priority: 0.6 })),
    ...brands.map((b) => ({ url: `${SITE_URL}/${b.slug}/`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/news/${p.slug}/`, lastModified: p.date, priority: 0.5 })),
  ];
}
