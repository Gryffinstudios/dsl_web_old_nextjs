import { Img } from "@/components/Img";
import { CtaBand, PageHero, SectionHeading, TwoColumn } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Ronet Marketing (Private) Limited",
  "Ronet Marketing, part of the dsl Group, is a trusted Sri Lankan distributor of two-wheeler aftermarket parts from brands such as Banco, Goetze, Exedy, TVS and Dana.",
  "/ronet-marketing/",
);

const why = [
  { title: "Proven track record", text: "Over 14 years of hands-on expertise in Sri Lanka’s two-wheeler aftermarket." },
  { title: "Global brand partners", text: "We work with world-renowned manufacturers to ensure quality and performance." },
  { title: "Complete product range", text: "From engine parts to accessories: everything your motorcycle or scooter needs." },
  { title: "Expert support team", text: "Our knowledgeable staff help you choose the right products every time." },
];

const logos = [
  ["banco-1", "Banco"],
  ["goetze-1", "Goetze"],
  ["npw-1", "NPW"],
  ["exedy-1", "Exedy"],
  ["gabral-1", "Gabriel"],
  ["tvs-1", "TVS"],
  ["dana-1", "Dana"],
  ["veethree-1", "Veethree"],
  ["alok-1", "Alok"],
  ["arb-1", "ARB"],
] as const;

export default function RonetPage() {
  return (
    <>
      <PageHero title="Ronet Marketing (Private) Limited" subtitle="Trusted leaders in two-wheeler automotive aftermarket products." />
      <TwoColumn title="Who we are">
        <p>
          Ronet Marketing (Private) Limited has been a trusted name in Sri Lanka’s automotive aftermarket for over 14 years, specialising in two-wheeler brands.
          We supply high-quality parts and accessories from the most trusted manufacturers, ensuring performance and reliability for motorcycles and scooters.
        </p>
        <p>
          Our experience lets us offer a comprehensive range that meets the diverse needs of riders and workshops. From engine components to
          performance-enhancing accessories, every product we offer meets the highest standards of quality and durability.
        </p>
      </TwoColumn>
      <section className="bg-brand-600 py-16 text-white md:py-24">
        <div className="container-site">
          <SectionHeading light title="Why choose Ronet Marketing?" sub="Experience, trust and quality: everything you need in a two-wheeler aftermarket partner." />
          <ul className="grid border border-white/60 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <li key={w.title} className="border border-white/60 p-6">
                <h3 className="text-lg font-semibold text-white uppercase">{w.title}</h3>
                <p className="mt-4 text-sm text-white/85">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-site py-16 md:py-24">
        <SectionHeading center title="Brands we represent" sub="We proudly work with some of the most trusted two-wheeler brands in the industry." />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {logos.map(([name, label]) => (
            <li key={name} className="grid place-items-center rounded-xl border border-line p-6">
              <Img name={name} alt={label} sizes="192px" className="h-16 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Talk to Ronet Marketing" text="Looking for two-wheeler parts or a dealership? Our team is ready to help." />
    </>
  );
}
