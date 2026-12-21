import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Become a Dealer",
  "Apply for a dsl dealership. Tell us about your business, location and product interest and our team will get in touch.",
  "/become-a-dealer/",
);

const perks = [
  "150+ global brands represented",
  "Genuine parts that meet Original Equipment (OE) standards",
  "Islandwide distribution backed by dsl Logistics",
  "More than 40 years in Sri Lanka’s aftermarket",
];

export default function BecomeDealerPage() {
  return (
    <>
      <PageHero eyebrow="Business partners" title="Apply for a dealership" subtitle="Tell us about your business, location and product interest. Our team is ready to talk." />
      <section className="container-site grid items-start gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-8">
          <h2 className="h2">Grow with dsl</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Join a network of more than 3,000 dealers who rely on dsl for genuine auto parts, tyres, batteries, tools and energy solutions.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="check" className="size-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <EnquiryForm kind="dealership" />
      </section>
    </>
  );
}
