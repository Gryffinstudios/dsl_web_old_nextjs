import Link from "next/link";
import { Img } from "@/components/Img";
import { CtaBand, PageHero, TwoColumn } from "@/components/sections";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "IT Solutions",
  "dsl IT Solutions powers the dsl Group with scalable technology: SAP Business One HANA ERP, sales force automation, GPS fleet tracking and business intelligence.",
  "/it-solutions/",
  "frame-1984078337-1",
);

const tiles = [
  { title: "ERP Integration", text: "Real-time data and full operational visibility." },
  { title: "Sales Force Automation", text: "A custom SFA platform built for dsl field teams." },
  { title: "Fleet & Delivery Tracking", text: "GPS-powered delivery management for accuracy and transparency." },
  { title: "Data-Driven Decisions", text: "Business intelligence tools for smarter insights." },
];

export default function ItSolutionsPage() {
  return (
    <>
      <PageHero
        title="IT Solutions"
        subtitle="dsl IT Solutions powers the dsl Group with scalable technology, from ERP to real-time logistics and sales tools."
        image="image-152"
      />
      <TwoColumn title="Technology that drives dsl forward">
        <p>
          At dsl IT Solutions, we empower every part of the dsl Group with modern technology and seamless integration. From real-time ERP powered by SAP Business
          One HANA to bespoke sales and delivery platforms, our IT ecosystem improves efficiency, transparency and operational excellence across trading,
          manufacturing and logistics.
        </p>
        <p>
          Supported by a robust and secure IT infrastructure, we continuously innovate through smart automation that removes manual work and reduces costs. Our
          data visualisation and business intelligence tools turn complex data into actionable insights for informed decisions. Together, these solutions help dsl
          stay agile, efficient and ahead in a dynamic market.
        </p>
        <Link href="/contact-us/" className="btn-primary">
          Talk to our team
        </Link>
      </TwoColumn>
      <section className="bg-brand-600 py-16 text-white md:py-24">
        <div className="container-site">
          <h2 className="h2 text-white">Empowering your business with intelligent solutions</h2>
          <p className="mt-3 text-white/85">Seamlessly integrate, automate and track operations for smarter, data-driven growth.</p>
          <ul className="mt-10 grid border border-white/60 sm:grid-cols-2 lg:grid-cols-4">
            {tiles.map((t) => (
              <li key={t.title} className="border border-white/60 p-6">
                <h3 className="text-lg font-semibold text-white uppercase">{t.title}</h3>
                <p className="mt-6 text-sm text-white/85">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-site py-16 md:py-24">
        <Img name="frame-1984078337-1" alt="The dsl IT Solutions office" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full rounded-2xl" />
      </section>
      <CtaBand title="Partner with dsl IT Solutions for smarter business" label="Talk to our team" />
    </>
  );
}
