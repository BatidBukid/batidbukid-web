"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Heart } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import type { Lang } from "../lib/translations";

const SECTION_IDS = [
  "home",
  "community",
  "what-we-do",
  "who-we-serve",
  "how-it-works",
  "knowledge",
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const langRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(
    () => [
      { label: t.nav.home, href: "/", key: "home" },
      { label: t.nav.community, href: "/#community", key: "community" },
      { label: t.nav.howItWorks, href: "/#how-it-works", key: "how-it-works" },
      { label: t.nav.knowledge, href: "/#knowledge", key: "knowledge" },
      { label: t.nav.about, href: "/sulong-tech", key: "about" },
    ],
    [t],
  );

  const activeKey = useMemo(() => {
    if (pathname === "/sulong-tech") return "about";
    if (pathname !== "/") return "";
    if (
      activeSection === "community" ||
      activeSection === "what-we-do" ||
      activeSection === "who-we-serve"
    ) {
      return "community";
    }
    if (activeSection === "how-it-works") return "how-it-works";
    if (activeSection === "knowledge") return "knowledge";
    return "home";
  }, [activeSection, pathname]);

  // Subtle shadow state on scroll
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setScrolled(window.scrollY > 16);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Scroll-spy for active homepage nav link
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectLanguage = (next: Lang) => {
    setLang(next);
    setLangOpen(false);
  };

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="BatidBukid home">
          <Image src="/MAIN LOGO BATID BUKID.svg" alt="" width={432} height={450} priority />
          <span className="brand-wordmark">
            BATID<span>BUKID</span>
          </span>
        </Link>

        <button
          className={menuOpen ? "menu-button open" : "menu-button"}
          type="button"
          aria-label={menuOpen ? t.nav.closeNav : t.nav.openNav}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? "main-nav nav-open" : "main-nav"}
          aria-label="Main navigation"
        >
          <div className="nav-links">
            {navItems.map(({ label, href, key }) => {
              const isActive = activeKey === key;
              return (
                <Link
                  key={href}
                  href={href}
                  className={isActive ? "nav-active" : undefined}
                  aria-current={
                    (href === "/" && pathname === "/" && key === "home" && activeSection === "home") ||
                    (href === "/sulong-tech" && pathname === "/sulong-tech")
                      ? "page"
                      : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <div className="lang-dropdown" ref={langRef}>
              <button
                className="translate-button"
                type="button"
                aria-label={t.nav.translateLabel}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((open) => !open)}
              >
                <Globe size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>{lang === "tl" ? "Filipino" : "English"}</span>
                <ChevronDown
                  size={13}
                  strokeWidth={2}
                  className={langOpen ? "lang-chevron open" : "lang-chevron"}
                  aria-hidden="true"
                />
              </button>

              {langOpen && (
                <div
                  className="lang-menu"
                  role="listbox"
                  aria-label={t.nav.chooseLanguage}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={lang === "en"}
                    className={lang === "en" ? "lang-option active" : "lang-option"}
                    onClick={() => handleSelectLanguage("en")}
                  >
                    <span>{t.nav.english}</span>
                    {lang === "en" && <Check size={14} aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    role="option"
                    aria-selected={lang === "tl"}
                    className={lang === "tl" ? "lang-option active" : "lang-option"}
                    onClick={() => handleSelectLanguage("tl")}
                  >
                    <span>{t.nav.filipino}</span>
                    {lang === "tl" && <Check size={14} aria-hidden="true" />}
                  </button>
                </div>
              )}
            </div>

            <Link
              className={pathname === "/donate" ? "donate-button donate-active" : "donate-button"}
              href="/donate"
              aria-current={pathname === "/donate" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <Heart size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{t.nav.donate}</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
