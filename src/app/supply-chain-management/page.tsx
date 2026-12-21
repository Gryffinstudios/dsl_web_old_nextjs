import Link from "next/link";
import { Img } from "@/components/Img";
import { CtaBand, PageHero, StatsBand, TwoColumn } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Supply Chain Management",
  "dsl Logistics: 180,000 sq. ft. of modern warehousing, a delivery fleet and 24/7 security, with end-to-end logistics trusted by leading brands across Sri Lanka.",
  "/supply-chain-management/",
  "frame-1984078337",
);

export default function SupplyChainPage() {
  return (
    <>
      <PageHero
        title="Supply Chain Management"
        subtitle="Modern warehousing, expert logistics and end-to-end delivery, trusted by leading brands across Sri Lanka."
        image="image-151"
      />
      <TwoColumn title="Driven by logistics. Moving what matters.">
        <p>
          With 180,000 square feet of modern warehousing space and a dedicated delivery fleet, dsl offers full-spectrum logistics and supply chain services that
          are fast, secure and built to scale. Since 2005, dsl Logistics has supported businesses with efficient distribution and tailored storage solutions that
          adapt to diverse industry needs.
        </p>
        <p>
          Our facility handles everything from small parcels to bulk shipments, including temperature-sensitive goods. Backed by advanced security systems, modern
          equipment and a highly trained operations team, dsl ensures your goods are stored safely and delivered on time, every time.
        </p>
        <Link href="/contact-us/" className="btn-primary">
          Talk to our team
        </Link>
      </TwoColumn>
      <StatsBand
        stats={[
          { value: "180,000", label: "sq. ft. storage capacity" },
          { value: "40", label: "Delivery vehicles" },
          { value: "24/7", label: "Security & monitoring" },
          { value: "20+", label: "Years of logistics experience" },
        ]}
      />
      <section className="container-site py-16 md:py-24">
        <Img name="frame-1984078337" alt="Inside the dsl Logistics warehouse" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full rounded-2xl" />
      </section>
      <CtaBand
        title="Talk to our team"
        text="Whether you need expert advice, product information or help with an order, our team is ready to assist."
      />
    </>
  );
}
