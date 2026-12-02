import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatDate } from "@/lib/format";
import { getPost, posts, readingMinutes } from "@/lib/posts";
import { siteName } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Note not found" };
  const title = `${post.title} — ${siteName}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description: post.description,
      type: "article",
      siteName,
      locale: "en_US",
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.related
    .map((relatedSlug) => getPost(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">
          <Link href="/blog" className="text-link">
            Notes
          </Link>
        </p>
        <h1>{post.title}</h1>
        <p className="lede">{post.dek}</p>
        <p className="meta">
          Brio VANTAGE · {formatDate(post.date)} · {readingMinutes(post)} min read
        </p>
      </header>
      <article className="prose">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </article>
      <div className="related">
        <p className="mini">Continue</p>
        {related.map((item) => (
          <Link key={item.slug} href={`/blog/${item.slug}`} className="text-link">
            {item.title}
          </Link>
        ))}
        <Link href="/?audience=brand#contact" className="text-link">
          Book a call
        </Link>
      </div>
    </main>
  );
}
