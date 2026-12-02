import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer on-ink">
      <div className="shell footer-grid">
        <div>
          <p className="footer-name">
            <span className="logo-brio">Brio</span> <span className="logo-vantage">VANTAGE</span>
          </p>
          <p className="footer-mail">hello@briovantage.com</p>
          <p className="placeholder-flag">Placeholder — not a monitored inbox</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#for-brands">For brands</Link>
          <Link href="/#for-creators">For creators</Link>
        </nav>
        <p className="footer-line">Influencer marketing for technology companies.</p>
      </div>
    </footer>
  );
}
