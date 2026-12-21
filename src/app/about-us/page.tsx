import Link from "next/link";
import { Img } from "@/components/Img";
import { Icon } from "@/components/Icon";
import { PersonGrid } from "@/components/PersonGrid";
import { ContactSection, LatestUpdates, SectionHeading, StatsBand } from "@/components/sections";
import { awards, board, management } from "@/data/about";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "About Us",
  "For over 40 years dsl has driven Sri Lanka’s automotive, industrial and agricultural sectors with quality, innovation and customer focus. Meet our leadership and see our awards.",
  "/about-us/",
  "frame-1984078485-1",
);

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#e9eef5]">
        <Img name="frame-1984078485-1" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-right max-md:hidden" />
        <div className="container-site flex min-h-[24rem] flex-col justify-center py-16 md:min-h-[30rem]">
          <div className="max-w-xl">
            <h1 className="display">
              Pioneers of Quality &amp; Innovation <span className="text-brand-600">Since 1986</span>
            </h1>
            <p className="mt-5 text-lg text-ink/80">
              For over 40 years, dsl has driven Sri Lanka’s automotive, industrial and agricultural sectors with quality, innovation and customer focus.
            </p>
            <Link href="/timeline/" className="btn-primary mt-8">
              Explore our journey
            </Link>
          </div>
        </div>
        <Img name="frame-1984078486-1" alt="The dsl team" sizes="100vw" className="h-auto w-full md:hidden" />
      </section>

      <section className="container-site grid gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">About us</p>
          <h2 className="h2 normal-case">The dsl Difference</h2>
        </div>
        <div className="space-y-5 leading-relaxed text-muted">
          <p>
            With over 40 years of industry expertise, douglas &amp; sons (pvt) ltd. (dsl) is a trusted name in Sri Lanka’s automotive aftermarket and manufacturing
            sectors. From spare parts to power solutions and certified organic soft toys, dsl stands for quality, reliability and innovation across multiple
            industries.
          </p>
          <p>
            Our extensive dealer network and experienced team ensure island-wide reach and unmatched service. Backed by global partnerships and a strong local
            presence, dsl continues to evolve with a commitment to excellence and customer satisfaction.
          </p>
          <a href={company.video} target="_blank" rel="noopener" className="btn-outline">
            <Icon name="play" className="size-4" /> Watch video
          </a>
        </div>
      </section>

      <section className="container-site pb-16 md:pb-24">
        <div className="grid border border-ink/70 md:grid-cols-2">
          <div className="p-6 md:p-8">
            <h2 className="text-xl font-semibold uppercase">Our vision</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To be the most customer-centric company, where customers discover world-class solutions in the automotive aftermarket and industrial sectors, driving
              value and trust at every step.
            </p>
          </div>
          <div className="border-ink/70 p-6 max-md:border-t md:border-l md:p-8">
            <h2 className="text-xl font-semibold uppercase">Our mission</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To connect customers with leading automotive aftermarket and industrial brands, delivering services with the highest professional and ethical
              standards, while fostering teamwork to create a thriving future for all.
            </p>
          </div>
        </div>
      </section>

      <StatsBand
        stats={[
          { value: "3,000+", label: "Active dealers nationwide" },
          { value: "150+", label: "Global brands represented" },
          { value: "2,000", label: "Employees across Sri Lanka" },
          { value: "$30M+", label: "In annual sales" },
        ]}
      />

      <section id="leadership" className="bg-[#f2f2f2] py-16 md:py-24">
        <div className="container-site">
          <h2 className="display">Meet our leadership</h2>
          <h3 className="mt-10 mb-8 text-xl font-semibold">Board of Directors</h3>
          <PersonGrid people={board} />
          <h3 className="mt-16 mb-8 text-xl font-semibold">Management Team</h3>
          <PersonGrid people={management} />
        </div>
      </section>

      <section className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <Img name="leading-the-way-in-automotive" alt="The dsl head office in Colombo 10" sizes="(min-width: 1024px) 40rem, 100vw" className="h-auto w-full rounded-xl" />
        <div>
          <h2 className="h2">Why choose dsl Group?</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>
              At dsl Group, we are a multifaceted enterprise committed to excellence across automotive, logistics, IT and toy manufacturing. Our products, sourced
              from trusted global brands, are designed for performance and reliability.
            </p>
            <p>
              With a focus on customer satisfaction and innovation, we ensure timely delivery, advanced IT solutions and high-quality, child-safe products. Partner
              with dsl Group – your trusted partner in success.
            </p>
          </div>
          <p className="mt-6 font-semibold text-ink">Ready to explore our journey?</p>
          <Link href="/timeline/" className="btn-primary mt-4">
            Explore our journey
          </Link>
        </div>
      </section>

      <section id="awards" className="scroll-mt-6 bg-brand-50/60 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading title="Awards and recognitions" sub="Recognition from our partners and from Great Place to Work®, earned over four decades." />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {awards.map((a) => (
              <li key={a.image} className="flex flex-col rounded-xl border border-line bg-white p-4 text-center">
                <div className="relative h-36 w-full">
                  <Img name={a.image} alt="" fill sizes="(min-width: 1024px) 14rem, (min-width: 640px) 30vw, 45vw" className="object-contain" />
                </div>
                {a.year && <p className="mt-4 text-sm font-bold text-brand-600">{a.year}</p>}
                <p className="mt-1 text-xs leading-snug text-ink">{a.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <div className="grid items-center gap-8 rounded-2xl bg-brand-600 p-8 text-white md:grid-cols-[auto_1fr_auto] md:p-12">
          <Img name="2026-best-workplaces-in-asia-badge-1-1" alt="Great Place to Work – Best Workplaces in Asia 2026" sizes="192px" className="h-32 w-auto" />
          <div>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">Want to be part of an award-winning team?</h2>
            <p className="mt-3 text-white/90">
              We’re proud to be recognised as one of the Best Workplaces in Sri Lanka since 2023. If you’re passionate, driven and ready to grow, we’d love to
              meet you.
            </p>
          </div>
          <Link href="/careers/" className="btn-light">
            Explore careers
          </Link>
        </div>
      </section>

      <LatestUpdates />
      <ContactSection />
    </>
  );
}
