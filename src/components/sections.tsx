import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { EnquiryForm } from "@/components/EnquiryForm";
import { company } from "@/data/site";
import { posts } from "@/data/news";

export function PageHero({
  title,
  subtitle,
  image,
  background,
  eyebrow,
  align = "left",
}: {
  title: string;
  subtitle?: string;
  image?: string;
  background?: string;
  eyebrow?: string;
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-600 text-white">
      {background && <Img name={background} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />}
      <div
        className={`container-site grid min-h-56 items-center gap-8 py-12 md:min-h-72 ${image ? "md:grid-cols-[1fr_1.1fr]" : ""} ${align === "center" ? "text-center" : ""}`}
      >
        <div className={align === "center" ? "mx-auto max-w-3xl" : "max-w-xl"}>
          {eyebrow && <p className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">{eyebrow}</p>}
          <h1 className="text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-[1.05] font-semibold text-white">{title}</h1>
          {subtitle && <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">{subtitle}</p>}
        </div>
        {image && (
          <div className="relative hidden md:block">
            <Img name={image} alt="" priority sizes="(min-width: 768px) 50vw, 100vw" className="ml-auto h-auto max-h-72 w-auto object-contain" />
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center,
  light,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${light ? "text-accent" : ""}`}>{eyebrow}</p>}
      <h2 className={`h2 ${light ? "text-white" : ""}`}>{title}</h2>
      {sub && <p className={`mt-3 text-base ${light ? "text-white/85" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export function StatsBand({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section className="bg-brand-600 py-10 text-white md:py-14">
      <div className="container-site">
      <dl className="grid grid-cols-2 border border-white/40 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border border-white/40 px-4 py-8 text-center">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] leading-none font-semibold">{s.value}</dd>
            <dd className="mt-3 text-sm text-white/90 md:text-base">{s.label}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  href = "/contact-us/",
  label = "Contact us",
  external,
}: {
  title: string;
  text?: string;
  href?: string;
  label?: string;
  external?: boolean;
}) {
  return (
    <section className="container-site py-16 md:py-20">
      <div className="rounded-2xl bg-brand-600 px-6 py-12 text-center text-white md:px-16 md:py-16">
        <h2 className="text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] font-semibold text-white">{title}</h2>
        {text && <p className="mx-auto mt-4 max-w-2xl text-white/90">{text}</p>}
        {external ? (
          <a href={href} target="_blank" rel="noopener" className="btn-light mt-8">
            {label}
          </a>
        ) : (
          <Link href={href} className="btn-light mt-8">
            {label}
          </Link>
        )}
      </div>
    </section>
  );
}

export function ContactDetails({ intro }: { intro?: string }) {
  const rows = [
    { icon: "phone", body: <a href={company.phoneHref} className="hover:text-brand-600">{company.phone}</a> },
    { icon: "mail", body: <a href={`mailto:${company.email}`} className="hover:text-brand-600">{company.email}</a> },
    { icon: "pin", body: company.address },
    {
      icon: "clock",
      body: (
        <>
          {company.hours.map((h) => (
            <span key={h.days} className="block">
              {h.days}: {h.time}
            </span>
          ))}
        </>
      ),
    },
  ];
  return (
    <div>
      <h2 className="h2">We are here to help</h2>
      <p className="mt-4 max-w-md text-muted">
        {intro ??
          "Providing reliable, responsive support is important to us at dsl. Reach out to our team by phone or email – we're ready to assist you with any inquiry."}
      </p>
      <ul className="mt-8 space-y-5 text-ink">
        {rows.map((r) => (
          <li key={r.icon} className="flex items-start gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
              <Icon name={r.icon} />
            </span>
            <span className="pt-2 leading-relaxed">{r.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContactSection() {
  return (
    <section className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
      <ContactDetails />
      <EnquiryForm kind="contact" />
    </section>
  );
}

export function LatestUpdates() {
  return (
    <section className="bg-brand-50/60 py-16 md:py-24">
      <div className="container-site">
        <SectionHeading title="Latest updates" sub="Stay updated with the latest news, brand launches and milestones from across the dsl Group." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <NewsCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-lg">
      <Link href={`/news/${post.slug}/`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden bg-brand-50">
          <Img name={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <time dateTime={post.date} className="absolute top-4 left-4 rounded-md bg-brand-600 px-2.5 py-1.5 text-center text-xs leading-tight font-bold text-white uppercase">
            {new Date(post.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}
          </time>
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">{post.category}</p>
          <h3 className="mt-2 text-lg leading-snug font-semibold">{post.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-muted">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
            Read more <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function TwoColumn({
  title,
  children,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-site grid gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
      </div>
      <div className="space-y-5 leading-relaxed text-muted">{children}</div>
    </section>
  );
}
