import { EnquiryForm } from "@/components/EnquiryForm";
import { Img } from "@/components/Img";
import { CtaBand, PageHero } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Local Partners – Find a Dealer",
  "Find an authorised dsl dealer near you. Over 3,000 dealers across all 25 districts of Sri Lanka sell genuine dsl parts, tyres, batteries and tools.",
  "/local-partners/",
  "local-partners",
);

export default function LocalPartnersPage() {
  return (
    <>
      <PageHero title="Local Partners" subtitle="Over 3,000 authorised dealers across Sri Lanka, so genuine parts are always close by." />
      <section className="container-site grid items-start gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Img name="local-partners" alt="Map of Sri Lanka showing dsl dealer locations" sizes="(min-width: 1024px) 28rem, 90vw" className="mx-auto h-auto w-full max-w-md" />
        <div>
          <h2 className="h2">Find a dealer near you</h2>
          <p className="mt-3 mb-8 text-muted">
            Tell us where you are and what you’re looking for, and we’ll put you in touch with your nearest authorised dealer.
          </p>
          <EnquiryForm kind="dealer" showTitle={false} />
        </div>
      </section>
      <CtaBand title="Explore our global presence" text="Find us around the world: dealers in 40+ countries and suppliers across Asia." href="/foreign-partners/" label="See foreign partners" />
    </>
  );
}
