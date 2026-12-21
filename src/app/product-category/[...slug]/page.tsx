import Link from "next/link";
import { notFound } from "next/navigation";
import { Img, hasImage } from "@/components/Img";
import { CtaBand, PageHero } from "@/components/sections";
import { allCategoryPaths, brandsIn, findCategory } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return allCategoryPaths().map(({ category }) => ({ slug: category.path.split("/").filter(Boolean).slice(1) }));
}

/** "Batteries (All Vehicles)" style names read better without the suffix once the parent is shown. */
const shortName = (name: string) => name.replace(/\s*\(.*\)$/, "");

export async function generateMetadata({ params }: PageProps<"/product-category/[...slug]">) {
  const found = findCategory((await params).slug);
  if (!found) return {};
  const { category, parent } = found;
  const title = parent ? `${shortName(category.name)} – ${parent.name}` : category.name;
  const names = brandsIn(category.path).map((b) => b.name);
  return pageMeta(
    title,
    `${title} brands distributed in Sri Lanka by dsl${names.length ? `: ${names.slice(0, 8).join(", ")}${names.length > 8 ? " and more" : ""}` : ""}. Genuine products through 3,000+ dealers.`,
    category.path,
  );
}

export default async function CategoryPage({ params }: PageProps<"/product-category/[...slug]">) {
  const found = findCategory((await params).slug);
  if (!found) notFound();
  const { category, parent } = found;
  const list = brandsIn(category.path);
  const siblings = (parent ?? category).children.filter((k) => brandsIn(k.path).length > 0);
  const top = parent ?? category;

  return (
    <>
      <PageHero eyebrow={parent?.name} title={shortName(category.name)} subtitle={`${list.length} ${list.length === 1 ? "brand" : "brands"} available through dsl and its dealer network.`} />
      <section className="container-site py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <Link href="/brands/" className="hover:text-brand-600">
            Brands
          </Link>
          {parent && (
            <>
              {" / "}
              <Link href={parent.path} className="hover:text-brand-600">
                {parent.name}
              </Link>
            </>
          )}
          {" / "}
          <span aria-current="page" className="text-ink">
            {shortName(category.name)}
          </span>
        </nav>
        {siblings.length > 0 && (
          <ul className="mb-10 flex flex-wrap gap-2" aria-label={`${top.name} categories`}>
            <li>
              <Link
                href={top.path}
                aria-current={!parent ? "page" : undefined}
                className="block rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-brand-600 aria-[current=page]:border-brand-600 aria-[current=page]:bg-brand-600 aria-[current=page]:text-white"
              >
                All {top.name}
              </Link>
            </li>
            {siblings.map((k) => (
              <li key={k.path}>
                <Link
                  href={k.path}
                  aria-current={k.path === category.path ? "page" : undefined}
                  className="block rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-brand-600 aria-[current=page]:border-brand-600 aria-[current=page]:bg-brand-600 aria-[current=page]:text-white"
                >
                  {shortName(k.name)}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {list.length > 0 ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {list.map((b) => (
              <li key={b.slug}>
                <Link href={`/${b.slug}/`} className="group flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-lg">
                  <div className="grid h-20 place-items-center">
                    {hasImage(b.logo) ? (
                      <Img name={b.logo} alt="" sizes="192px" className="max-h-20 w-auto max-w-full object-contain" />
                    ) : (
                      <span className="text-2xl font-bold text-brand-600">{b.name}</span>
                    )}
                  </div>
                  <h2 className="mt-4 font-semibold text-ink group-hover:text-brand-600">{b.name}</h2>
                  <p className="mt-1 line-clamp-2 text-xs text-muted">{b.tagline}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl bg-brand-50 p-8 text-center text-ink">
            We’re updating this range online. Contact our team for {shortName(category.name).toLowerCase()} products and availability.
          </p>
        )}
      </section>
      <CtaBand title="Can’t find what you need?" text="Our team can source the right part or product for you, or point you to your nearest dealer." />
    </>
  );
}
