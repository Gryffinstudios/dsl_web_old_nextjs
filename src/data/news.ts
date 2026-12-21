export type Post = {
  slug: string;
  title: string;
  date: string;
  category: "Events" | "News";
  image: string;
  excerpt: string;
  body: string[];
};

// Only real dsl stories. The theme's demo posts were not carried over.
export const posts: Post[] = [
  {
    slug: "indian-division-awareness-program",
    title: "Indian Division Awareness Program",
    date: "2026-12-18",
    category: "Events",
    image: "frame-1984078497",
    excerpt:
      "We recently hosted a two-day Awareness Session for 115+ mechanics and dealers across the Southern and Sabaragamuwa Provinces, with a focus on our Indian Product Portfolio.",
    body: [
      "We recently hosted a two-day Awareness Session for 115+ mechanics and dealers across the Southern and Sabaragamuwa Provinces, with a focus on our Indian Product Portfolio.",
      "The sessions covered product knowledge, applications, proper usage and key benefits, giving industry professionals an opportunity to learn, exchange insights and connect with our partners.",
      "By sharing knowledge and strengthening industry expertise, we continue to support our partners in making informed decisions and delivering greater value to their customers.",
    ],
  },
];
