import brandsData from "@/data/brands.json";
import categoriesData from "@/data/categories.json";

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  intro: string[];
  logo: string | null;
  introImage: string | null;
  whySub: string;
  why: { title: string; desc: string }[];
  catSub: string;
  categories: { title: string; desc: string; image: string | null }[];
  sectors: string[];
  productCategories: { name: string; path: string }[];
  categoryPaths: string[];
  seoDescription: string;
};

export type Category = {
  name: string;
  slug: string;
  path: string;
  image: string | null;
  children: Omit<Category, "children">[];
};

export const brands = (brandsData as Brand[]).slice().sort((a, b) => a.name.localeCompare(b.name));
export const categories = categoriesData as Category[];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export function brandsIn(path: string) {
  return brands.filter((b) => b.categoryPaths.some((p) => p === path || p.startsWith(path)));
}

/** Every category and sub-category, keyed by the path segments after /product-category/. */
export function allCategoryPaths() {
  return categories.flatMap((c) => [
    { category: c, parent: null as Category | null },
    ...c.children.map((k) => ({ category: { ...k, children: [] } as Category, parent: c })),
  ]);
}

export function findCategory(segments: string[]) {
  const path = `/product-category/${segments.join("/")}/`;
  return allCategoryPaths().find((c) => c.category.path === path);
}

/** Display name for a category, without the "(all vehicles)" style suffixes. */
export function categoryLabel(c: { name: string }) {
  return c.name;
}

/** Columns for a mega menu: each sub-category with up to `max` brands. */
export function megaColumns(topSlug: string, max = 6) {
  const top = categories.find((c) => c.slug === topSlug);
  if (!top) return [];
  return top.children
    .map((k) => ({ ...k, brands: brandsIn(k.path) }))
    .filter((k) => k.brands.length > 0)
    .map((k) => ({ ...k, more: k.brands.length > max, brands: k.brands.slice(0, max) }));
}
