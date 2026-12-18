"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { ParallaxLayer } from "./MotionPrimitives";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <ParallaxLayer className="hero-bg-layer" speed={0.12} maxOffset={56} />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="section-container hero-content">
        <h1 id="hero-title">
          <span className="hero-line-mask">
            <span className="hero-line">{t.hero.line1}</span>
          </span>
          <span className="hero-line-mask">
            <span className="hero-line">{t.hero.line2}</span>
          </span>
        </h1>
        <p className="hero-p1">{t.hero.p1}</p>
        <p className="hero-p2">{t.hero.p2}</p>
        <div className="hero-actions">
          <Link className="button button-lime" href="/#community">
            <span>{t.hero.ctaPrimary}</span>
            <ArrowRight size={15} strokeWidth={2.4} className="btn-arrow" aria-hidden="true" />
          </Link>
          <Link className="button button-white" href="/sulong-tech">
            <span>{t.hero.ctaSecondary}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
