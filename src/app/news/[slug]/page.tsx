import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { Icon } from "@/components/Icon";
import { posts } from "@/data/news";
import { company, SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { ...pageMeta(post.title, post.excerpt, `/news/${post.slug}/`, post.image), openGraph: { type: "article", publishedTime: post.date } };
}

export default async function PostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const article = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    datePublished: post.date,
    image: [`${SITE_URL}/img/${post.image}-1080.webp`],
    publisher: { "@type": "Organization", name: company.legalName },
  };
  return (
    <article className="container-site max-w-4xl py-12 md:py-20">
      <Link href="/news/" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
        <Icon name="arrow" className="size-4 rotate-180" /> All news
      </Link>
      <p className="mt-8 text-sm font-semibold tracking-wide text-brand-600 uppercase">
        {post.category} · <time dateTime={post.date}>{date}</time>
      </p>
      <h1 className="mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-tight font-semibold">{post.title}</h1>
      <Img name={post.image} alt="" priority sizes="(min-width: 896px) 56rem, 100vw" className="mt-8 h-auto w-full rounded-2xl" />
      <div className="prose-site mt-10 text-muted">
        {post.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    </article>
  );
}
