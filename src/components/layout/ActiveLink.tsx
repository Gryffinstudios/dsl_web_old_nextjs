"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  className?: string;
  activeClassName?: string;
  /** Extra paths that also count as this link being active. */
  match?: string[];
  children: React.ReactNode;
};

export function ActiveLink({ href, className = "", activeClassName = "", match = [], children }: Props) {
  const path = usePathname();
  const active =
    href === "/" ? path === "/" : [href, ...match].some((m) => path === m || path.startsWith(m));
  return (
    <Link href={href} className={`${className} ${active ? activeClassName : ""}`} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
