import { NewsCard, PageHero } from "@/components/sections";
import { posts } from "@/data/news";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("News & Events", "The latest news, brand launches, events and milestones from across the dsl Group.", "/news/");

export default function NewsPage() {
  return (
    <>
      <PageHero title="News & Events" subtitle="The latest news, brand launches and milestones from across the dsl Group." />
      <section className="container-site py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <NewsCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
