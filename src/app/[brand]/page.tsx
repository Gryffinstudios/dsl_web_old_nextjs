import Link from "next/link";
import { notFound } from "next/navigation";
import { Img, hasImage } from "@/components/Img";
import { Icon } from "@/components/Icon";
import { CtaBand, SectionHeading } from "@/components/sections";
import { company } from "@/data/site";
import { brands, getBrand } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[brand]">) {
  const brand = getBrand((await params).brand);
  if (!brand) return {};
  return pageMeta(
    `${brand.name} – Genuine Parts in Sri Lanka`,
    brand.seoDescription || `${brand.name} products in Sri Lanka, distributed by dsl – douglas & sons (pvt) ltd.`,
    `/${brand.slug}/`,
    brand.introImage ?? brand.logo ?? undefined,
  );
}

const titleCase = (s: string) => (s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s(/&-])(\p{L})/gu, (m) => m.toUpperCase()) : s);

export default async function BrandPage({ params }: PageProps<"/[brand]">) {
  const brand = getBrand((await params).brand);
  if (!brand) notFound();

  const visual = hasImage(brand.introImage) ? brand.introImage : hasImage(brand.logo) ? brand.logo : null;
  const facts = [
    { icon: "building", label: "Distributor", value: company.name },
    brand.sectors.length > 0 && { icon: "layers", label: "Sector", value: brand.sectors.join(", ") },
    brand.productCategories.length > 0 && {
      icon: "tag",
      label: "Category",
      value: (
        <>
          {brand.productCategories.map((c, i) => (
            <span key={c.path}>
              {i > 0 && ", "}
              <Link href={c.path} className="hover:text-brand-600 hover:underline">
                {c.name}
              </Link>
            </span>
          ))}
        </>
      ),
    },
  ].filter(Boolean) as { icon: string; label: string; value: React.ReactNode }[];

  const product = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brand.name,
    description: brand.seoDescription || brand.tagline,
    ...(hasImage(brand.logo) ? { logo: `/img/${brand.logo}-384.webp` } : {}),
  };

  return (
    <>
      <section className="bg-brand-600 text-white">
        <div className="container-site py-14 text-center md:py-20">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/75">
            <Link href="/brands/" className="hover:text-white hover:underline">
              Brands
            </Link>{" "}
            / <span aria-current="page">{brand.name}</span>
          </nav>
          <h1 className="text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-[1.05] font-semibold text-white">{brand.name}</h1>
          {brand.tagline && <p className="mx-auto mt-4 max-w-2xl text-white/90 md:text-lg">{brand.tagline}</p>}
        </div>
      </section>

      <section className="container-site -mt-px pt-8">
        <dl className="grid border border-line sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-4 border-line p-5 max-sm:border-b max-sm:last:border-b-0 sm:border-r sm:last:border-r-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                <Icon name={f.icon} />
              </span>
              <div>
                <dt className="font-semibold text-ink">{f.label}</dt>
                <dd className="mt-0.5 text-sm text-muted">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="display">Meet {brand.name}</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            {brand.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/contact-us/" className="btn-primary mt-8">
            Talk to our team
          </Link>
        </div>
        {visual && (
          <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border border-line bg-white p-8">
            <Img name={visual} alt={`${brand.name} logo`} priority sizes="(min-width: 1024px) 36rem, 90vw" className="h-auto max-h-full w-auto max-w-full object-contain" />
          </div>
        )}
      </section>

      {brand.why.length > 0 && (
        <section className="bg-brand-600 py-16 text-white md:py-24">
          <div className="container-site">
            <SectionHeading light title={`Why choose ${brand.name}?`} sub={brand.whySub || undefined} />
            <ul className={`grid border border-white/60 sm:grid-cols-2 ${brand.why.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {brand.why.map((w) => (
                <li key={w.title} className="border border-white/60 p-6">
                  <h3 className="text-lg font-semibold text-white">{titleCase(w.title)}</h3>
                  {w.desc && <p className="mt-5 text-sm leading-relaxed text-white/85">{w.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {brand.categories.length > 0 && (
        <section className="container-site py-16 md:py-24">
          <SectionHeading title="Product categories" sub={brand.catSub || undefined} />
          <ul
            className={`grid border border-ink/70 sm:grid-cols-2 ${
              brand.categories.length === 4 ? "lg:grid-cols-4" : brand.categories.length === 2 ? "" : "lg:grid-cols-3"
            }`}
          >
            {brand.categories.map((c) => (
              <li key={c.title} className="flex flex-col border border-ink/70 p-6">
                {hasImage(c.image) && (
                  <div className="relative mb-5 aspect-square">
                    <Img name={c.image} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 90vw" className="object-contain" />
                  </div>
                )}
                <h3 className="font-semibold text-ink">{titleCase(c.title)}</h3>
                {c.desc && <p className="mt-1 text-sm text-muted">{c.desc}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand
        title="Talk to our team"
        text={`Discover how ${brand.name} can power your vehicle or business. Reach out to learn more or place an order through your nearest dealer.`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
    </>
  );
}
