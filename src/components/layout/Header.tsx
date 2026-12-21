import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { company, mainNav } from "@/data/site";
import { categories, megaColumns } from "@/lib/catalog";
import { ActiveLink } from "./ActiveLink";
import { MobileMenu } from "./MobileMenu";

function MegaMenu({ tops }: { tops: string[] }) {
  return (
    <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${tops.length}, minmax(0, 1fr))` }}>
      {tops.map((slug) => {
        const top = categories.find((c) => c.slug === slug)!;
        const cols = megaColumns(slug, 5);
        return (
          <div key={slug} className={tops.length === 1 ? "" : slug === "all-vehicles" ? "col-span-1" : ""}>
            <Link href={top.path} className="mb-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-brand-600 hover:text-navy">
              {top.name}
              <Icon name="arrow" className="size-4" />
            </Link>
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 xl:grid-cols-3">
              {cols.map((col) => (
                <div key={col.slug}>
                  <Link href={col.path} className="mb-1.5 block text-[0.8rem] font-bold uppercase text-ink hover:text-brand-600">
                    {col.name}
                  </Link>
                  <ul className="space-y-1 text-sm">
                    {col.brands.map((b) => (
                      <li key={b.slug}>
                        <Link href={`/${b.slug}/`} className="text-muted hover:text-brand-600">
                          {b.name}
                        </Link>
                      </li>
                    ))}
                    {col.more && (
                      <li>
                        <Link href={col.path} className="text-xs font-semibold text-brand-600 hover:underline">
                          View all
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const megaTops = { auto: ["all-vehicles", "motorbikes"], industrial: ["power-hand-tools"] } as const;

export function Header() {
  // Same menu data for the phone drawer: mega menus become grouped lists.
  const groups: Record<string, { label: string; href: string; links: { label: string; href: string }[] }[]> = {};
  for (const item of mainNav) {
    if (!item.mega) continue;
    groups[item.label] = megaTops[item.mega].flatMap((slug) =>
      megaColumns(slug, 99).map((col) => ({
        label: col.name,
        href: col.path,
        links: [{ label: `All ${col.name}`, href: col.path }, ...col.brands.map((b) => ({ label: b.name, href: `/${b.slug}/` }))],
      })),
    );
  }

  return (
    <header className="relative z-40 bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="bg-navy text-[0.8rem] text-white/90">
        <div className="container-site flex h-10 items-center justify-end gap-6">
          <a href={company.mapUrl} className="hidden items-center gap-2 hover:text-white sm:flex" target="_blank" rel="noopener">
            <Icon name="pin" className="size-4 text-accent" />
            {company.address}
          </a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
            <Icon name="mail" className="size-4 text-accent" />
            {company.email}
          </a>
        </div>
      </div>

      <div className="container-site flex h-20 items-center gap-4 lg:h-[5.5rem] lg:gap-8">
        <Link href="/" className="relative z-10 -mb-6 shrink-0 self-start rounded-b-2xl bg-white px-3 pb-2 shadow-[0_6px_16px_rgba(0,30,71,0.12)] lg:-mb-10" aria-label="dsl home">
          <Img name="dsl-logo" alt="dsl – douglas & sons" priority sizes="96px" className="h-[4.75rem] w-auto lg:h-[6.25rem]" />
        </Link>
        <form action="/brands/" className="relative hidden max-w-xl flex-1 md:block" role="search">
          <label htmlFor="site-search" className="sr-only">
            Search brands and products
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="What are you looking for?"
            className="h-11 w-full rounded-lg border border-line bg-white pr-12 pl-4 text-sm text-ink placeholder:text-muted focus:border-brand-600 focus:outline-none"
          />
          <button type="submit" className="absolute top-0 right-0 grid h-11 w-12 place-items-center text-ink hover:text-brand-600" aria-label="Search">
            <Icon name="search" />
          </button>
        </form>
        <a href={company.phoneHref} className="ml-auto hidden items-center gap-3 text-ink sm:flex">
          <span className="grid size-10 place-items-center rounded-full bg-brand-50 text-brand-600">
            <Icon name="phone" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold">{company.phone}</span>
            <span className="block text-xs text-muted">Mon – Fri, {company.hours[0].time}</span>
          </span>
        </a>
        <div className="ml-auto sm:ml-0">
          <MobileMenu items={mainNav} groups={groups} />
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-y border-line lg:block">
        <ul className="container-site flex items-stretch justify-end gap-1 xl:justify-between xl:gap-0">
          {mainNav.map((item) => {
            const hasMenu = item.mega || item.children;
            return (
              <li key={item.label} className={`group ${item.mega ? "" : "relative"}`}>
                <ActiveLink
                  href={item.href}
                  match={item.children?.map((c) => c.href)}
                  className="flex h-14 items-center gap-1 px-2 text-[0.8rem] font-semibold uppercase tracking-wide xl:whitespace-nowrap xl:tracking-normal text-ink transition-colors hover:text-brand-600 xl:px-1.5"
                  activeClassName="text-brand-600 shadow-[inset_0_-3px_0_var(--color-brand-600)]"
                >
                  {item.label}
                  {hasMenu && <Icon name="chevron" className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                </ActiveLink>
                {item.children && (
                  <div className="invisible absolute top-full left-0 min-w-60 translate-y-2 rounded-b-xl border border-line bg-white p-2 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-600">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.mega && (
                  <div className="invisible absolute inset-x-0 top-full translate-y-2 border-t border-line bg-white opacity-0 shadow-2xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="container-site max-h-[70vh] overflow-y-auto py-8">
                      <MegaMenu tops={[...megaTops[item.mega]]} />
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
