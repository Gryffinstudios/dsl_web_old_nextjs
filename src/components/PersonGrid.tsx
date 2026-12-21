import { Img } from "@/components/Img";
import type { Person } from "@/data/about";

export function PersonGrid({ people }: { people: Person[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {people.map((p) => (
        <li key={p.name}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-brand-50">
            <Img name={p.image} alt={p.name} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 30vw, 45vw" className="object-cover object-top" />
          </div>
          <h4 className="mt-4 text-base font-semibold text-ink md:text-lg">{p.name}</h4>
          <p className="mt-1 text-sm font-medium text-brand-600">{p.role}</p>
          {p.companies && <p className="mt-1 text-xs leading-relaxed text-muted">{p.companies.join(" · ")}</p>}
        </li>
      ))}
    </ul>
  );
}
