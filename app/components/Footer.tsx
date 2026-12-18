"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./MotionPrimitives";

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="support" className="footer">
      <div className="section-container footer-grid">
        <Reveal variant="up" className="footer-brand">
          <Link className="footer-brand-lockup" href="/" aria-label="BatidBukid home">
            <Image src="/Footer Logo.png" alt="" width={41} height={42} />
            <span>
              BATID<span>BUKID</span>
            </span>
          </Link>
          <p>{t.footer.description}</p>
          <div className="social-links" aria-label="Social media">
            <a
              href="https://www.facebook.com/BatidBukid"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BatidBukid on Facebook"
            >
              f
            </a>
            <a
              href="https://www.instagram.com/batidbukid/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BatidBukid on Instagram"
            >
              ◎
            </a>
            <a
              href="https://www.linkedin.com/company/Batidbukid/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BatidBukid on LinkedIn"
            >
              in
            </a>
          </div>
        </Reveal>
        <Reveal variant="up" delay={90} className="footer-links">
          <h3>{t.footer.exploreHeading}</h3>
          <Link href="/#community">{t.footer.community}</Link>
          <Link href="/#what-we-do">{t.footer.whatWeDo}</Link>
          <Link href="/#who-we-serve">{t.footer.whoWeServe}</Link>
          <Link href="/#how-it-works">{t.footer.howItWorks}</Link>
          <Link href="/#knowledge">{t.footer.knowledge}</Link>
        </Reveal>
        <Reveal variant="up" delay={160} className="footer-links">
          <h3>{t.footer.orgHeading}</h3>
          <Link href="/sulong-tech">{t.footer.aboutTeam}</Link>
          <Link href="/sulong-tech#our-purpose">{t.footer.missionVision}</Link>
          <Link href="/donate">{t.footer.donations}</Link>
        </Reveal>
      </div>
      <div className="section-container footer-bottom">
        <p>{t.footer.copyright}</p>
        <div className="footer-bottom-meta">
          <p>{t.footer.tagline}</p>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={12} strokeWidth={2.4} aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
