"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icon";

type Item = { slug: string; name: string; tagline: string; logo: { name: string; w: number; h: number } | null; sectors: string[]; keywords: string; tops: string[] };

export function BrandDirectory({ items, filters }: { items: Item[]; filters: { slug: string; name: string }[] }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [top, setTop] = useState<string | null>(null);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((b) => (!top || b.tops.includes(top)) && words.every((w) => b.keywords.includes(w)));
  }, [items, query, top]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <label htmlFor="brand-search" className="sr-only">
            Search brands
          </label>
          <input
            id="brand-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              const url = new URL(window.location.href);
              if (e.target.value) url.searchParams.set("q", e.target.value);
              else url.searchParams.delete("q");
              window.history.replaceState(null, "", url);
            }}
            placeholder="Search by brand or product, e.g. clutch, tyres"
            className="h-12 w-full rounded-lg border border-line pr-4 pl-11 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          <Icon name="search" className="pointer-events-none absolute top-3.5 left-4 size-5 text-muted" />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[{ slug: null, name: "All" }, ...filters].map((f) => (
            <button
              key={f.slug ?? "all"}
              type="button"
              aria-pressed={top === f.slug}
              onClick={() => setTop(f.slug)}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand-600 aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-white"
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "brand" : "brands"}
        {query && ` matching “${query}”`}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {shown.map((b) => (
          <li key={b.slug}>
            <Link href={`/${b.slug}/`} className="group flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-lg">
              <div className="grid h-20 place-items-center">
                {b.logo ? (
                  <Image src={`/img/${b.logo.name}/${b.logo.w}`} width={b.logo.w} height={b.logo.h} alt="" sizes="192px" quality={80} className="max-h-20 w-auto max-w-full object-contain" />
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
      {shown.length === 0 && (
        <p className="mt-10 rounded-xl bg-brand-50 p-6 text-center text-ink">
          No brands match that search. Try another word, or <Link href="/contact-us/" className="font-semibold text-brand-600 underline">ask our team</Link>.
        </p>
      )}
    </div>
  );
}
