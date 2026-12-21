import { Suspense } from "react";
import { BrandDirectory } from "@/components/BrandDirectory";
import { PageHero } from "@/components/sections";
import { hasImage, imageSize } from "@/components/Img";
import { brands, categories } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "All Brands",
  "Browse the international brands dsl distributes in Sri Lanka: auto parts, tyres, batteries, power tools, industrial and renewable energy products.",
  "/brands/",
);

export default function BrandsPage() {
  const items = brands.map((b) => ({
    slug: b.slug,
    name: b.name,
    tagline: b.tagline,
    logo: hasImage(b.logo) ? { name: b.logo, ...imageSize(b.logo) } : null,
    sectors: b.sectors,
    keywords: [b.name, b.tagline, ...b.sectors, ...b.productCategories.map((c) => c.name), ...b.categories.map((c) => c.title)].join(" ").toLowerCase(),
    tops: b.categoryPaths.map((p) => p.split("/")[2]).filter((v, i, a) => a.indexOf(v) === i),
  }));
  const filters = categories.filter((c) => items.some((b) => b.tops.includes(c.slug))).map((c) => ({ slug: c.slug, name: c.name }));
  return (
    <>
      <PageHero title="Our Brands" subtitle="Genuine products from trusted international manufacturers, distributed across Sri Lanka by dsl." />
      <section className="container-site py-12 md:py-16">
        {/* The search box reads ?q= on the client, so the page itself stays static. */}
        <Suspense>
          <BrandDirectory items={items} filters={filters} />
        </Suspense>
      </section>
    </>
  );
}
