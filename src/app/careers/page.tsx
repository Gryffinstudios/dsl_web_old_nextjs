import Link from "next/link";
import { Img } from "@/components/Img";
import { Icon } from "@/components/Icon";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Careers",
  "Build your career at dsl, a Great Place to Work® certified company. See current openings, join our talent bank or email careers@douglas.lk.",
  "/careers/",
  "carrer-dsl",
);

const openings = [{ title: "Tyre Centre – Technical Officer", team: "Tyre division", location: "Colombo 10" }];

const mail = (subject: string) => `mailto:${company.careersEmail}?subject=${encodeURIComponent(subject)}`;

export default function CareersPage() {
  return (
    <>
      <section className="bg-brand-600 text-white">
        <div className="container-site grid items-center gap-10 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <p className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">Careers</p>
            <h1 className="text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-[1.05] font-semibold text-white uppercase">
              Your future. Your ideas. Your career at dsl.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Bring your ideas, curiosity and ambition. Explore opportunities, acquire new skills and grow with our dynamic team. After all, we are Great Place
              to Work® Certified.
            </p>
          </div>
          <Img name="carrer-dsl" alt="dsl team members at work" priority sizes="(min-width: 768px) 40vw, 100vw" className="h-auto w-full rounded-xl" />
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 md:grid-cols-2 md:py-24 md:gap-16">
        <div>
          <h2 className="h2">People, ideas &amp; growth</h2>
          <p className="mt-4 leading-relaxed text-muted">
            We value fresh ideas, continuous learning and growing together. At dsl, you’ll find opportunities to develop your skills, explore new challenges,
            unlock your potential and make a meaningful impact.
          </p>
        </div>
        <div>
          <h2 className="h2">Ready to make an impact?</h2>
          <p className="mt-4 leading-relaxed text-muted">Bring your curiosity, creativity and fresh ideas. We value initiative and out-of-the-box thinking.</p>
        </div>
      </section>

      <section className="bg-brand-50/60 py-16 md:py-24">
        <div className="container-site">
          <h2 className="h2">Current openings</h2>
          <ul className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
            {openings.map((o) => (
              <li key={o.title} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{o.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {o.team} · {o.location}
                  </p>
                </div>
                <a href={mail(`Application: ${o.title}`)} className="btn-primary">
                  Apply by email <Icon name="arrow" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site grid gap-6 py-16 md:grid-cols-2 md:py-24">
        <div className="rounded-2xl border border-line p-8">
          <h2 className="text-2xl font-semibold">Join our talent community</h2>
          <p className="mt-3 text-muted">
            Not seeing the right opportunity yet? No worries – send your CV to our talent bank and we will reach out at the right time.
          </p>
          <a href={mail("Talent bank – CV")} className="btn-outline mt-6">
            Send your CV
          </a>
        </div>
        <div className="rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-semibold text-white">Let’s connect</h2>
          <p className="mt-3 text-white/85">Curious about working at dsl? We’d love to hear from you.</p>
          <ul className="mt-5 space-y-3">
            <li className="flex items-center gap-3">
              <Icon name="mail" className="size-5 text-accent" />
              <a href={`mailto:${company.careersEmail}`} className="hover:underline">
                {company.careersEmail}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="phone" className="size-5 text-accent" />
              <a href={`tel:${company.careersPhone.replace(/\s/g, "")}`} className="hover:underline">
                {company.careersPhone}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-white/70">
            Email your CV for a listed opening, or <Link href="/about-us/" className="underline">learn more about dsl</Link> first.
          </p>
        </div>
      </section>
    </>
  );
}
