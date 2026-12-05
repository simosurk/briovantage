import Link from "next/link";
import { formatDate } from "@/lib/format";
import { posts, readingMinutes } from "@/lib/posts";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Notes on influencer work for technology companies: briefs, reporting, and why lifestyle reach fails technical products.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">Notes</p>
        <h1>How technical products should be explained.</h1>
        <p className="lede">
          Notes on briefing, matching, and reporting for technology products. These are not case
          studies, and they do not use anyone else’s numbers.
        </p>
      </header>
      <ol className="post-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <p className="meta">
              {formatDate(post.date)} · {readingMinutes(post)} min read
            </p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.dek}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
