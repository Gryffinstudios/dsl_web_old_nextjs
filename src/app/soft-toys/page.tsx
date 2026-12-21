import Link from "next/link";
import { Img } from "@/components/Img";
import { CtaBand, PageHero, SectionHeading, TwoColumn } from "@/components/sections";
import { company } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Tikiri Toys – Baby Apparel & Toys",
  "Tikiri, part of the dsl Group, makes handcrafted organic soft toys and the world’s first GOLS-certified organic rubber baby toys in Sri Lanka.",
  "/soft-toys/",
  "tikiri-page-image-1",
);

const awards = [
  ["organic-textile-award", "Organic textile certified"],
  ["plasticfree-award", "Plastic free"],
  ["organic-100", "100% organic"],
  ["natural-rubber-award", "Natural rubber"],
  ["bodygradble-award", "Biodegradable"],
] as const;

const collections = [
  {
    title: "Meiya & Alvin Collection",
    text: "Meet Meiya the mouse and Alvin the elephant: adorable, story-driven characters designed for sensory engagement and imaginative play.",
    image: "toy-collection-1",
  },
  {
    title: "Bonikka Doll Collection",
    text: "Our soft fabric dolls (“bonikka” means “doll” in Sinhala) are lovingly personalised and handcrafted for comfort and companionship.",
    image: "toy-collection-2",
  },
  {
    title: "Organic Rubber Teethers & Rattles",
    text: "Safe teething toys and rattles made from 100% organic natural rubber: BPA-free, phthalate-free, PVC-free and biodegradable.",
    image: "toy-collection-3",
  },
];

export default function SoftToysPage() {
  return (
    <>
      <PageHero
        title="Tikiri Toys"
        subtitle="Sensory-rich, organically crafted toys: handmade heirlooms designed to delight."
        image="image-100"
      />
      <TwoColumn title="Play meets purpose">
        <p>
          Tikiri, a proud member of the dsl Group, is Sri Lanka’s trailblazer in sustainable, handcrafted toys. Born from a deep-rooted belief that family is
          everything, Tikiri creates toys that feel like a parent’s embrace: soft, safe and emotionally comforting. Each piece is lovingly made using organic
          materials, designed to support sensory development and meaningful play.
        </p>
        <p>
          Tikiri is also the world’s first manufacturer of GOLS-certified organic rubber baby toys and Sri Lanka’s only producer of fully organic soft toys,
          setting global standards while staying true to its Sri Lankan heritage.
        </p>
        <Link href="/contact-us/" className="btn-primary">
          Talk to our team
        </Link>
      </TwoColumn>
      <section className="bg-brand-50/60 py-16 md:py-20">
        <div className="container-site">
          <SectionHeading
            center
            title="Awards and recognitions"
            sub="We’re honoured to have our work acknowledged by some of the most trusted organisations in parenting and toy safety."
          />
          <ul className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {awards.map(([name, label]) => (
              <li key={name}>
                <Img name={name} alt={label} sizes="128px" className="h-20 w-auto md:h-28" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-site py-16 md:py-24">
        <Img name="tikiri-page-image-1" alt="Tikiri handmade soft toys" sizes="(min-width: 1280px) 76rem, 100vw" className="h-auto w-full rounded-2xl" />
      </section>
      <section className="container-site pb-16 md:pb-24">
        <SectionHeading title="Toy collections" sub="Carefully crafted toys that inspire imagination, comfort and safe play for little ones." />
        <ul className="grid gap-6 md:grid-cols-3">
          {collections.map((c) => (
            <li key={c.title} className="overflow-hidden rounded-xl border border-line">
              <Img name={c.image} alt={c.title} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand
        title="Shop the Tikiri toy collection"
        text="Discover the full Tikiri range, from cuddly companions to eco-friendly teethers, all thoughtfully made for little ones."
        href={company.tikiriShop}
        label="Explore our collections"
        external
      />
    </>
  );
}
