import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Icon } from "@/components/Icon";
import { ContactSection, LatestUpdates, StatsBand } from "@/components/sections";
import { company, groupCompanies } from "@/data/site";
import { featuredAwards } from "@/data/about";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const logos = [
  ["frame-1984078480", "Palma"],
  ["frame-1984078482", "Gabriel"],
  ["frame-1984078483", "HiKOKI"],
  ["frame-1984078484", "Fixtec"],
  ["frame-1984078485", "Livguard"],
  ["frame-1984078486", "Hydra"],
  ["frame-1984078487", "Partner brand"],
  ["3k-battery", "3K Battery"],
  ["hifly-tires", "Hifly Tyres"],
  ["incoe-1", "Incoe"],
  ["protrac", "Protrac"],
  ["terraking", "Terraking"],
  ["yuasa-2", "Yuasa"],
  ["continental", "Continental"],
  ["gogo-2", "Gogo"],
  ["gt-radial", "GT Radial"],
  ["habilead", "Habilead"],
  ["leyparts-2", "Leyparts"],
  ["ntn-2", "NTN"],
  ["runway", "Runway"],
  ["suprajit-2", "Suprajit"],
  ["union-japan-2", "Union Japan"],
] as const;

const automotive = [
  { title: "All Vehicles", text: "Cars, vans, buses and commercial vehicles.", image: "automotive-parts-studio", href: "/product-category/all-vehicles/" },
  { title: "Motorbikes", text: "Motorcycles and scooters.", image: "image-135", href: "/product-category/motorbikes/" },
  { title: "Agricultural", text: "Tractors and farm tools.", image: "agricultural-products-1", href: "/product-category/agricultural-implements/" },
];

const beyond = [
  { title: "Power & Hand Tools", text: "Essential tools and gear for industrial and everyday DIY needs.", image: "power-and-hand-tools", href: "/product-category/power-hand-tools/" },
  { title: "Industrial Batteries", text: "High-performance batteries for light and heavy industrial applications.", image: "industrial-batteries-1", href: "/product-category/industrial-batteries/" },
  { title: "Renewable Energy", text: "Batteries, inverters and EV parts for better systems.", image: "renewable-energy", href: "/product-category/renewable-energy/" },
];

function SolutionGrid({ intro, items }: { intro: string; items: typeof automotive }) {
  return (
    <div className="grid border border-ink/80 sm:grid-cols-2 lg:grid-cols-4">
      <p className="bg-brand-600 p-6 text-[0.95rem] leading-relaxed font-semibold text-white uppercase sm:col-span-2 lg:col-span-1">{intro}</p>
      {items.map((it) => (
        <Link key={it.title} href={it.href} className="group flex flex-col border-ink/80 p-6 max-lg:border-t sm:even:border-l lg:border-l">
          <div className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden">
            <Img name={it.image} alt="" fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 90vw" className="object-contain transition-transform duration-500 group-hover:scale-105" />
          </div>
          <h3 className="mt-4 text-lg font-semibold uppercase group-hover:text-brand-600">{it.title}</h3>
          <p className="mt-1 text-sm text-muted">{it.text}</p>
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-600">
            View brands <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#eef1f5]">
        <Img name="hero-banner" alt="" fill priority sizes="(min-width: 768px) 100vw, 1px" className="-z-10 object-cover object-right max-md:hidden" />
        <div className="container-site flex flex-col justify-center py-12 md:min-h-[34rem] md:py-16 lg:min-h-[38rem]">
          <div className="max-w-xl">
            <h1 className="display">Driving Innovation in Auto &amp; Industrial Solutions</h1>
            <p className="mt-6 max-w-md text-lg text-ink/80">40+ years of delivering reliable auto parts and industrial solutions across Sri Lanka.</p>
            <div className="mt-8 flex items-center gap-4">
              <Img name="2026-best-workplaces-in-asia-badge-1" alt="Great Place to Work – Best Workplaces in Asia 2026" sizes="96px" className="h-20 w-auto md:h-24" />
              <span className="rounded-lg bg-white p-2 shadow-sm">
                <Img name="40th-anniversary-logo-color-jpg-2" alt="dsl 40th anniversary" sizes="96px" className="h-16 w-auto md:h-20" />
              </span>
            </div>
          </div>
        </div>
        {/* Phones: the parts photo sits under the text instead of behind it. */}
        <div className="relative -mt-6 aspect-[1920/827] md:hidden">
          <Img name="hero-banner" alt="" fill priority sizes="(min-width: 768px) 1px, 100vw" className="object-cover object-right" />
        </div>
      </section>

      {/* Brand strip */}
      <section aria-label="Brands we represent" className="overflow-hidden border-b border-line bg-white py-6">
        <div className="marquee flex w-max items-center gap-14">
          {[...logos, ...logos].map(([name, label], i) => (
            <Img key={i} name={name} alt={i < logos.length ? label : ""} sizes="192px" className="h-10 w-auto shrink-0 md:h-12" />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="container-site grid gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">About us</p>
          <h2 className="h2 normal-case">The dsl Difference</h2>
        </div>
        <div>
          <p className="leading-relaxed text-muted">
            With over 40 years of legacy, dsl has helped transform Sri Lanka’s automotive landscape, earning stakeholder trust. Its diverse portfolio spans spare
            parts, power solutions and certified organic soft toys, alongside the country’s largest portfolio of internationally recognised tyre, battery and
            automotive parts brands. Backed by strong global partnerships and an extensive islandwide dealer network, dsl makes quality and reliability accessible
            across Sri Lanka, driving industry progress through an enduring commitment to excellence, innovation and transparency.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/about-us/" className="btn-primary">
              Our story
            </Link>
            <a href={company.video} target="_blank" rel="noopener" className="btn-outline">
              <Icon name="play" className="size-4" /> Watch video
            </a>
          </div>
        </div>
      </section>

      <StatsBand
        stats={[
          { value: "2,000", label: "Employees" },
          { value: "3,000+", label: "Local dealers" },
          { value: "150+", label: "Overseas dealers" },
          { value: "10+", label: "Group companies" },
        ]}
      />

      {/* Automotive */}
      <section className="container-site py-16 md:py-24">
        <h2 className="display">Automotive Solutions</h2>
        <p className="mt-3 mb-10 text-muted">Delivering quality and reliability across every component of your vehicle.</p>
        <SolutionGrid
          intro="dsl offers a comprehensive range of genuine automotive parts under one roof, featuring international brands that meet Original Equipment (OE) standards, ensuring quality, reliability and confidence."
          items={automotive}
        />
      </section>

      <section className="container-site pb-16 md:pb-24">
        <h2 className="display">Beyond Automotive</h2>
        <p className="mt-3 mb-10 text-muted">Driven by diverse needs – solutions without boundaries.</p>
        <SolutionGrid
          intro="dsl offers a diverse range of products beyond the automotive sector, including power and hand tools, industrial batteries and renewable energy solutions for domestic, commercial and industrial needs."
          items={beyond}
        />
      </section>

      {/* Promo pair */}
      <section className="grid md:grid-cols-2">
        <div className="flex items-center gap-4 bg-[#dcdcdc] px-6 py-12 md:px-10 lg:px-16">
          <div className="flex-1">
            <h2 className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.05] font-semibold uppercase">Dig in with the right tools</h2>
            <p className="mt-3 text-muted">Durable gardening essentials from brands you can trust.</p>
            <Link href="/product-category/power-hand-tools/home-garden/" className="btn-primary mt-6">
              View brands
            </Link>
          </div>
          <Img name="chatgpt-image-dec-11-2026-12-43-46-pm-1" alt="Pruning shears and a garden trowel" sizes="(min-width: 768px) 20vw, 40vw" className="w-2/5 max-w-60 shrink-0" />
        </div>
        <div className="flex items-center gap-6 bg-brand-600 px-6 py-12 text-white md:px-10 lg:px-16">
          <div className="flex-1">
            <h2 className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.05] font-semibold text-white uppercase">Naturally safe. Lovingly handmade.</h2>
            <Link href="/soft-toys/" className="btn mt-6 border border-white text-white hover:bg-white hover:text-brand-600">
              Tikiri Toys
            </Link>
          </div>
          <Img name="safe-natural-handmade-mobile" alt="A baby asleep beside a Tikiri soft toy" sizes="(min-width: 768px) 25vw, 45vw" className="w-1/2 max-w-80 shrink-0 rounded-lg" />
        </div>
      </section>

      {/* Leading the way */}
      <section className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <Img name="leading-the-way-in-automotive" alt="The dsl head office in Colombo 10" sizes="(min-width: 1024px) 40rem, 100vw" className="h-auto w-full rounded-xl" />
        <div>
          <h2 className="display">Leading the Way in Automotive</h2>
          <p className="mt-5 leading-relaxed text-muted">
            With $30 million in annual sales, dsl stands as a true force in the automotive aftermarket. Our network of over 3,000 dealers across the country ensures
            that high-quality, reliable products are always within reach, wherever you are.
          </p>
          <dl className="mt-8 grid grid-cols-2 border border-line">
            {[
              ["150+", "Active overseas dealers"],
              ["3,000+", "Active local dealers"],
            ].map(([v, l]) => (
              <div key={l} className="border border-line px-4 py-7 text-center">
                <dd className="text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none font-semibold text-brand-600">{v}</dd>
                <dt className="mt-3 text-sm text-muted">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Group companies */}
      <section className="container-site">
        <h2 className="display">dsl Group of Companies</h2>
        <p className="mt-3 mb-10 text-muted">A diverse group of companies driving dsl’s vision across multiple industries.</p>
      </section>
      <section className="relative isolate overflow-hidden bg-navy py-12 md:py-16">
        <Img name="dsl-group-of-companies-bg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-60" />
        <ul className="container-site flex flex-wrap justify-center">
          {groupCompanies.map((c) => {
            const inner = <span className="text-sm font-bold text-white uppercase md:text-base">{c.name}</span>;
            return (
              <li key={c.name} className="-mr-px -mb-px flex w-1/2 border border-white/70 md:w-1/3 lg:w-1/4">
                {c.href ? (
                  <Link href={c.href} className="grid min-h-28 w-full place-items-center p-4 text-center transition-colors hover:bg-white/10">
                    {inner}
                  </Link>
                ) : (
                  <div className="grid min-h-28 w-full place-items-center p-4 text-center">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Network */}
      <section className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="display">Connected Across the Island</h2>
          <p className="mt-5 leading-relaxed text-muted">
            With over 3,000 dealers across Sri Lanka, dsl’s trusted partner network ensures islandwide coverage and service excellence. Join our expanding network
            and grow with dsl, a trusted leader in mobility, industrial and consumer solutions.
          </p>
          <div className="mt-8 flex max-w-sm flex-col gap-3">
            <Link href="/local-partners/" className="btn-primary">
              Find local dealers in your area
            </Link>
            <Link href="/foreign-partners/" className="btn border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white">
              Explore our global presence
            </Link>
          </div>
        </div>
        <Img name="local-partners" alt="Map of Sri Lanka showing dsl dealer locations" sizes="(min-width: 1024px) 28rem, 90vw" className="mx-auto h-auto w-full max-w-md" />
      </section>

      {/* Awards */}
      <section className="container-site pb-16 md:pb-24">
        <h2 className="h2 text-center">
          Recognised for excellence
          <br /> Certified for trust
        </h2>
        <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {featuredAwards.map((a) => (
            <li key={a.image} className="flex flex-col items-center bg-white p-6 text-center">
              <div className="relative h-32 w-full">
                <Img name={a.image} alt="" fill sizes="16rem" className="object-contain" />
              </div>
              <p className="mt-5 text-sm font-semibold text-ink">{a.year}</p>
              <p className="mt-1 text-sm text-muted">{a.title}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/about-us/#awards" className="btn-primary">
            View all awards
          </Link>
        </div>
      </section>

      <ContactSection />
      <LatestUpdates />
    </>
  );
}
