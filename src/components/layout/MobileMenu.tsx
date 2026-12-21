"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import type { NavItem } from "@/data/site";

type Group = { label: string; href: string; links: { label: string; href: string }[] };

export function MobileMenu({ items, groups }: { items: NavItem[]; groups: Record<string, Group[]> }) {
  const path = usePathname();
  // The menu is open only on the page it was opened from, so it closes by itself after navigating.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === path;
  const setOpen = (v: boolean) => setOpenedAt(v ? path : null);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenedAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-11 place-items-center rounded-lg text-ink hover:bg-brand-50 lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Icon name="menu" className="size-7" />
      </button>
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          className={`absolute inset-0 bg-navy/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <nav
          aria-label="Mobile"
          className={`absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand">Menu</span>
            <button type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-lg hover:bg-brand-50" aria-label="Close menu">
              <Icon name="close" className="size-6" />
            </button>
          </div>
          <ul className="divide-y divide-line px-2 py-2 text-[0.95rem] font-semibold uppercase text-ink">
            {items.map((item) => {
              const sub = groups[item.label];
              const children = item.children;
              if (!sub && !children)
                return (
                  <li key={item.label}>
                    <Link href={item.href} className="block px-3 py-3.5 hover:text-brand-600">
                      {item.label}
                    </Link>
                  </li>
                );
              return (
                <li key={item.label}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3.5 hover:text-brand-600 [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Icon name="chevron" className="size-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-3 pl-4 text-sm font-medium normal-case text-body">
                      <li>
                        <Link href={item.href} className="block px-3 py-2 font-semibold text-brand-600">
                          View all {item.label.toLowerCase()}
                        </Link>
                      </li>
                      {children?.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block px-3 py-2 hover:text-brand-600">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                      {sub?.map((g) => (
                        <li key={g.href}>
                          <span className="block px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wide text-muted">{g.label}</span>
                          {g.links.map((c) => (
                            <Link key={g.label + c.href} href={c.href} className="block px-3 py-2 hover:text-brand-600">
                              {c.label}
                            </Link>
                          ))}
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
