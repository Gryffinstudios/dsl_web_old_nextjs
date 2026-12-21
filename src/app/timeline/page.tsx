import { Img } from "@/components/Img";
import { CtaBand, PageHero } from "@/components/sections";
import timeline from "@/data/timeline.json";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Our Journey – Timeline",
  "From a battery importer with 10 dealers in 1980 to a group of companies serving Sri Lanka and 40+ countries: the dsl story, year by year.",
  "/timeline/",
);

export default function TimelinePage() {
  return (
    <>
      <PageHero title="Our Journey" subtitle="More than 40 years of progress – and still counting." />
      <section className="container-site py-16 md:py-24">
        <ol className="relative before:absolute before:top-0 before:bottom-0 before:left-[0.6875rem] before:w-0.5 before:bg-brand-600/25 md:before:left-1/2 md:before:-translate-x-1/2">
          {timeline.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <li key={`${m.year}-${m.title}`} className="relative pb-12 pl-10 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span aria-hidden className="absolute top-1.5 left-0 size-6 rounded-full border-4 border-white bg-brand-600 shadow-[0_0_0_2px_var(--color-brand-600)] md:left-1/2 md:-translate-x-1/2" />
                <div className={left ? "md:col-start-1 md:text-right" : "md:col-start-2"}>
                  <p className="text-3xl font-bold text-brand-600 md:text-4xl">{m.year}</p>
                  <h2 className="mt-2 text-lg font-semibold md:text-xl">{m.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{m.description}</p>
                </div>
                <div className={`mt-5 md:row-start-1 md:mt-0 ${left ? "md:col-start-2" : "md:col-start-1"}`}>
                  <Img
                    name={m.image}
                    alt=""
                    sizes="(min-width: 768px) 36rem, 90vw"
                    className={`h-auto w-full max-w-md rounded-xl ${left ? "" : "md:ml-auto"}`}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <CtaBand title="Be part of the next chapter" text="Partner with dsl, or join a team that has been growing since 1980." href="/become-a-dealer/" label="Become a dealer" />
    </>
  );
}
