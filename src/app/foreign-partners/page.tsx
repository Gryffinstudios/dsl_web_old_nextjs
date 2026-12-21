import { Img } from "@/components/Img";
import { PartnerTabs } from "@/components/PartnerTabs";
import { CtaBand, PageHero } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Foreign Partners",
  "dsl works with dealers in 42 countries across the Americas, Europe, the Middle East and Asia-Pacific, and with suppliers in Pakistan, Thailand, Singapore and Indonesia.",
  "/foreign-partners/",
  "wm-1-1",
);

const dealers = [
  "Canada", "Peru", "Chile", "Uruguay", "Portugal", "Switzerland", "Belgium", "Netherlands", "Luxembourg", "Denmark", "Norway", "Sweden",
  "Finland", "Estonia", "Latvia", "Lithuania", "Poland", "Austria", "Hungary", "Slovenia", "Croatia", "Italy", "Greece", "Bulgaria",
  "Ukraine", "Cyprus", "Lebanon", "Israel", "Iraq", "Kuwait", "Iran", "Bahrain", "Saudi Arabia", "UAE", "Oman", "Jordan",
  "Sri Lanka", "Russia", "Hong Kong", "Singapore", "Australia", "New Zealand",
];
const suppliers = ["Pakistan", "Thailand", "Singapore", "Indonesia"];

function CountryList({ items }: { items: string[] }) {
  return (
    <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-4">
      {items.map((c, i) => (
        <li key={c} className="font-semibold text-ink uppercase">
          <span className="mr-1.5 tabular-nums text-red-600">{i + 1}</span>– {c}
        </li>
      ))}
    </ol>
  );
}

export default function ForeignPartnersPage() {
  return (
    <>
      <PageHero title="Foreign Partners" subtitle="Our reach, worldwide: overseas dealers in 42 countries and trusted suppliers across Asia." />
      <section className="container-site py-16 md:py-24">
        <PartnerTabs
          tabs={[
            {
              id: "all",
              label: "Dealers & suppliers",
              panel: <Img name="wm-1-1" alt="World map of dsl dealers and suppliers" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full" />,
            },
            {
              id: "dealers",
              label: "Dealers",
              panel: (
                <>
                  <h2 className="sr-only">Foreign dealers</h2>
                  <Img name="foreign-dealers" alt="World map of dsl’s foreign dealers" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full" />
                  <CountryList items={dealers} />
                </>
              ),
            },
            {
              id: "suppliers",
              label: "Suppliers",
              panel: (
                <>
                  <h2 className="sr-only">Foreign suppliers</h2>
                  <Img name="foreign-suppliers" alt="Map of dsl’s foreign suppliers in Asia" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full" />
                  <CountryList items={suppliers} />
                </>
              ),
            },
          ]}
        />
      </section>
      <CtaBand title="Looking for local dealers?" text="Connect with our trusted partners across Sri Lanka for region-specific solutions and support." href="/local-partners/" label="Local dealers" />
    </>
  );
}
