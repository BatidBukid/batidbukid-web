"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-overlay" />
      <div className="section-container hero-content">
        <h1 id="hero-title">
          <span className="hero-line">{t.hero.line1}</span>
          <span className="hero-line">{t.hero.line2}</span>
        </h1>
        <p>{t.hero.p1}</p>
        <p>{t.hero.p2}</p>
        <div className="hero-actions">
          <Link className="button button-lime" href="/#community">
            {t.hero.ctaPrimary}
          </Link>
          <Link className="button button-white" href="/sulong-tech">
            {t.hero.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
