import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { company, footerColumns, legalLinks, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy text-sm text-white/75">
      <div className="container-site grid gap-10 py-14 lg:grid-cols-[16.5rem_1fr] lg:gap-14">
        <div>
          <Link href="/" className="inline-block rounded-xl bg-white p-3" aria-label="dsl home">
            <Img name="dsl-logo" alt="dsl – douglas & sons" sizes="96px" className="h-24 w-auto" />
          </Link>
          <h2 className="mt-8 mb-3 text-sm font-semibold text-white">Get in touch</h2>
          <ul className="space-y-2.5">
            <li>
              <a href={company.phoneHref} className="hover:text-white">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li className="leading-relaxed">{company.address}</li>
          </ul>
          <h2 className="mt-8 mb-3 text-sm font-semibold text-white">Follow us</h2>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-navy"
                >
                  <Icon name={s.icon} className="size-4" title={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 text-sm font-semibold text-white">{col.title}</h2>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={l.href === "/become-a-dealer/" ? "font-medium text-accent hover:text-white" : "hover:text-white"}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {process.env.BUILD_YEAR} {company.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-5">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
