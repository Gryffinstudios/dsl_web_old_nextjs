import { ContactSection, PageHero, SectionHeading } from "@/components/sections";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Contact Us",
  "Call +94 11 795 9900, email info@douglas.lk or visit dsl at 290/25 Sri Sangaraja Mawatha, Colombo 10. Find our retail, premium and tyre branches.",
  "/contact-us/",
);

const weekdays = "Monday – Friday: 8:00 AM – 5:00 PM";
const saturday = "Saturday: 8:30 AM – 1:30 PM";

const branches = [
  { name: "dsl Retail", address: "No. 221, Panchikawatte Road, Colombo 10", hours: [weekdays, saturday] },
  { name: "dsl Premium", address: "No. 273, Panchikawatte Road, Colombo 10", hours: [weekdays, saturday] },
  { name: "dsl Premium", address: "290/25, Sri Sangaraja Mawatha, Colombo 10", hours: [weekdays, saturday] },
  { name: "dsl Tyre Zone", address: "No. 221, Panchikawatte Road, Colombo 10", hours: [weekdays] },
];

const mapsLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + ", Sri Lanka")}`;

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="Questions about a product, a dealership or an order? Our team is ready to help." />
      <ContactSection />
      <section className="bg-brand-50/60 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading title="Our branch network" sub="Visit any of our conveniently located branches for expert service and trusted solutions." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {branches.map((b) => (
              <li key={b.name + b.address} className="flex flex-col rounded-xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold">{b.name}</h3>
                <p className="mt-3 flex gap-2 text-sm text-ink">
                  <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  {b.address}
                </p>
                <p className="mt-3 flex gap-2 text-sm text-muted">
                  <Icon name="clock" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>
                    {b.hours.map((h) => (
                      <span key={h} className="block">
                        {h}
                      </span>
                    ))}
                  </span>
                </p>
                <a href={mapsLink(b.address)} target="_blank" rel="noopener" className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-600 hover:underline">
                  Get directions <Icon name="arrow" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
