"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-bar">
        <Link href="/" className="logo" aria-label="Brio VANTAGE, home">
          <span className="logo-brio">Brio</span>
          <span className="logo-vantage">VANTAGE</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/?audience=creator#contact" className="nav-link header-join">
            Join the network
          </Link>
          <Link href="/?audience=brand#contact" className="btn btn-signal btn-compact">
            Book a call
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="shell mobile-panel" id={menuId}>
          <nav aria-label="Mobile">
            <Link href="/?audience=brand#contact" onClick={() => setOpen(false)}>
              Book a call
            </Link>
            <Link href="/?audience=creator#contact" onClick={() => setOpen(false)}>
              Join the network
            </Link>
            <Link href="/?audience=brand#for-brands" onClick={() => setOpen(false)}>
              For brands
            </Link>
            <Link href="/?audience=creator#for-creators" onClick={() => setOpen(false)}>
              For creators
            </Link>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
