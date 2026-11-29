"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  ["Home", "#home"],
  ["Our Community", "#community"],
  ["What We Do", "#what-we-do"],
  ["Who We Serve", "#about"],
  ["How It Works", "#how-it-works"],
  ["Knowledge", "#knowledge"],
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="BatidBukid home">
          <Image src="/Main logo.png" alt="" width={432} height={450} priority />
          <span className="brand-wordmark">BATID<span>BUKID</span></span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <div className="nav-links">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button className="icon-button" type="button" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
            </button>
            <button className="translate-button" type="button" aria-label="Translate website">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
              <span>Translate</span>
            </button>
            <a className="donate-button" href="#support">Donate</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
