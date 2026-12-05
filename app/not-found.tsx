import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "That page is not on the Brio VANTAGE site. The link may be old, or the address may be mistyped.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">404</p>
        <h1>That page is not here.</h1>
        <p className="lede">The link may be old, or the address may be mistyped.</p>
      </header>
      <p>
        <Link href="/" className="text-link">
          Back to the studio
        </Link>
      </p>
    </main>
  );
}
