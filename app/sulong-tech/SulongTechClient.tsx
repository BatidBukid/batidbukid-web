"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Eye,
  PencilRuler,
  Sprout,
  Target,
  UsersRound,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageProvider";
import { Reveal, SpotlightCard } from "../components/MotionPrimitives";

const sulongLetters = [
  { letter: "S", word: "SMART" },
  { letter: "U", word: "USERS" },
  { letter: "L", word: "LINKING" },
  { letter: "O", word: "OPPORTUNITIES" },
  { letter: "N", word: "NEEDING" },
  { letter: "G", word: "GROWTH" },
] as const;

const valueIcons = [PencilRuler, UsersRound, Target, Sprout] as const;

const teamMembers = [
  {
    name: "LABRADOR, Kim Louise T.",
    role: "PROJECT MANAGER\n& SOFTWARE ENGINEER",
    image: "/team/kim-labrador.png",
    width: 319,
    height: 437,
    alt: "Portrait of Kim Louise T. Labrador, Project Manager and Software Engineer",
  },
  {
    name: "LARCENA, Precious Gail",
    role: "UI/UX DESIGNER\n& FRONT END DEVELOPER",
    image: "/team/precious-larcena.png",
    width: 307,
    height: 461,
    alt: "Portrait of Precious Gail Larcena, UI/UX Designer and Front End Developer",
  },
  {
    name: "LAURELES, John David",
    role: "AI ENGINES\n& QA ANALYST",
    image: "/team/david-laureles.png",
    width: 315,
    height: 472,
    alt: "Portrait of John David Laureles, AI Engines and QA Analyst",
  },
  {
    name: "LEDESMA, Christopher Jho",
    role: "FULLSTACK DEVELOPER\n& SECURITY ENGINEER",
    image: "/team/christopher-ledesma.png",
    width: 357,
    height: 535,
    alt: "Portrait of Christopher Jho Ledesma, Fullstack Developer and Security Engineer",
  },
] as const;

function HeroGeometricPattern() {
  return (
    <svg
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <polygon points="145,-55 245,95 45,95" fill="#FBE594" opacity="0.72" />
      <circle cx="385" cy="18" r="95" fill="#FBE594" opacity="0.72" />
      <rect x="552" y="-50" width="160" height="145" fill="#FBE594" opacity="0.72" />
      <polygon points="870,-55 970,95 770,95" fill="#FBE594" opacity="0.72" />
      <circle cx="1115" cy="18" r="95" fill="#FBE594" opacity="0.72" />
      <rect x="1282" y="-50" width="160" height="145" fill="#FBE594" opacity="0.72" />

      <polygon points="-2,162 86,336 -90,336" fill="#FBE594" opacity="0.78" />
      <rect x="166" y="168" width="162" height="162" fill="#FBE594" opacity="0.78" />
      <circle cx="510" cy="249" r="96" fill="#FBE594" opacity="0.78" />
      <polygon points="740,162 840,336 640,336" fill="#FBE594" opacity="0.78" />
      <rect x="908" y="168" width="162" height="162" fill="#FBE594" opacity="0.78" />
      <circle cx="1252" cy="249" r="96" fill="#FBE594" opacity="0.78" />
      <polygon points="1470,162 1560,336 1380,336" fill="#FBE594" opacity="0.78" />

      <polygon points="168,386 258,548 78,548" fill="#FBE594" opacity="0.55" />
      <circle cx="388" cy="482" r="92" fill="#FBE594" opacity="0.5" />
      <rect x="556" y="408" width="154" height="142" fill="#FBE594" opacity="0.48" />
      <polygon points="870,386 960,548 780,548" fill="#FBE594" opacity="0.46" />
      <circle cx="1115" cy="482" r="92" fill="#FBE594" opacity="0.44" />
      <polygon points="1365,386 1455,548 1275,548" fill="#FBE594" opacity="0.44" />
    </svg>
  );
}

export default function SulongTechClient() {
  const { t } = useLanguage();
  const s = t.sulong;

  return (
    <>
      <Header />
      <main className="st-page">
        {/* 1. Hero Section */}
        <section className="st-hero" aria-labelledby="sulong-hero-title">
          <div className="st-hero-shapes">
            <HeroGeometricPattern />
          </div>
          <div className="st-hero-fade" />
          <div className="section-container">
            <Reveal variant="up" className="st-hero-content">
              <p className="st-eyebrow">{s.heroEyebrow}</p>
              <h1 id="sulong-hero-title" className="st-heading st-hero-title">
                <span>{s.heroLine1}</span>
                <span className="st-accent-green">{s.heroLine2}</span>
              </h1>
              <p className="st-hero-lead">{s.heroLead}</p>
              <Link className="st-primary-btn" href="/donate">
                {s.heroCta}
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 2. What is SULONG */}
        <section className="st-acronym-section" aria-labelledby="what-is-sulong-title">
          <div className="section-container st-acronym-inner">
            <Reveal as="p" variant="up" className="st-eyebrow">
              {s.acronymEyebrow}
            </Reveal>
            <Reveal as="h2" variant="mask" delay={60} id="what-is-sulong-title" className="st-heading st-acronym-heading">
              {s.acronymHeading}
            </Reveal>

            <div className="st-acronym-row">
              {sulongLetters.map(({ letter, word }, index) => (
                <Reveal key={word} variant="up" delay={80 + index * 75} className="st-acronym-item">
                  <span className="st-acronym-letter">{letter}</span>
                  <span className="st-acronym-word">{word}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Who Are We */}
        <section className="st-who-section" aria-labelledby="who-are-we-title">
          <div className="section-container">
            <div className="st-who-grid">
              <Reveal variant="scale" className="st-who-logo-wrap">
                <Image
                  src="/SULONG TECH LOGO.svg"
                  alt="SULONG-TECH logo"
                  width={1099}
                  height={1108}
                  className="st-who-logo"
                />
              </Reveal>
              <Reveal variant="right" delay={100}>
                <p className="st-eyebrow">{s.whoEyebrow}</p>
                <h2 id="who-are-we-title" className="st-heading st-who-title">
                  SULONG-<span className="st-accent-green">TECH</span>
                </h2>
                <div className="st-who-copy">
                  <p className="st-body-text">
                    <strong>SULONG-TECH</strong> {s.whoP1}
                  </p>
                  <p className="st-body-text">{s.whoP2}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Our Purpose */}
        <section
          id="our-purpose"
          className="st-purpose-section"
          aria-labelledby="our-purpose-title"
        >
          <div className="section-container">
            <Reveal as="p" variant="up" className="st-eyebrow">
              {s.purposeEyebrow}
            </Reveal>
            <Reveal as="h2" variant="mask" delay={60} id="our-purpose-title" className="st-heading st-section-heading">
              {s.purposeHeading}
            </Reveal>
            <Reveal as="p" variant="up" delay={120} className="st-section-lead">
              {s.purposeLead}
            </Reveal>

            <div className="st-purpose-grid">
              <SpotlightCard reveal="left" delay={100} className="st-purpose-card">
                <div className="st-purpose-card-header">
                  <BookOpen className="st-purpose-icon" strokeWidth={2} aria-hidden="true" />
                  <h3>{s.missionTitle}</h3>
                </div>
                <p className="st-body-text">{s.missionText}</p>
              </SpotlightCard>

              <SpotlightCard reveal="right" delay={180} className="st-purpose-card">
                <div className="st-purpose-card-header">
                  <Eye className="st-purpose-icon" strokeWidth={2} aria-hidden="true" />
                  <h3>{s.visionTitle}</h3>
                </div>
                <p className="st-body-text">{s.visionText}</p>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* 5. Our Core Values */}
        <section className="st-values-section" aria-labelledby="core-values-title">
          <div className="section-container">
            <Reveal as="p" variant="up" className="st-eyebrow st-eyebrow-lime">
              {s.valuesEyebrow}
            </Reveal>
            <Reveal as="h2" variant="mask" delay={60} id="core-values-title" className="st-heading st-values-heading">
              {s.valuesHeading}
            </Reveal>
            <Reveal as="p" variant="up" delay={120} className="st-values-lead">
              {s.valuesLead}
            </Reveal>

            <div className="st-values-grid">
              {s.values.map(({ title, description }, index) => {
                const Icon = valueIcons[index];
                return (
                  <SpotlightCard key={index} reveal="up" delay={90 + index * 85} className="st-value-card">
                    <div className="st-value-icon-circle">
                      <Icon className="st-value-icon" strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Our Team */}
        <section id="our-team" className="st-team-section" aria-labelledby="our-team-title">
          <div className="section-container">
            <Reveal as="p" variant="up" className="st-eyebrow">
              {s.teamEyebrow}
            </Reveal>
            <Reveal as="h2" variant="mask" delay={60} id="our-team-title" className="st-heading st-section-heading">
              {s.teamHeadingLead}{" "}
              <span className="st-accent-green">{s.teamHeadingAccent}</span>
            </Reveal>
            <Reveal as="p" variant="up" delay={120} className="st-section-lead">
              {s.teamLead}
            </Reveal>

            <div className="st-team-grid">
              {teamMembers.map((member, index) => (
                <SpotlightCard key={member.name} reveal="scale" delay={80 + index * 90} className="st-team-card">
                  <div className="st-team-photo-frame">
                    <Image
                      src="/team/team-card-bg.png"
                      alt=""
                      width={334}
                      height={420}
                      className="st-team-bg-img"
                      aria-hidden="true"
                    />
                    <Image
                      src={member.image}
                      alt={member.alt}
                      width={member.width}
                      height={member.height}
                      className="st-team-portrait"
                    />
                  </div>
                  <div className="st-team-meta">
                    <h3 className="st-team-name">{member.name}</h3>
                    <p className="st-team-role">{member.role}</p>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <Reveal variant="up" delay={120} className="st-team-divider">
              <p className="st-team-quote-title">{s.teamQuoteTitle}</p>
              <p className="st-team-quote-sub">{s.teamQuoteSub}</p>
            </Reveal>
          </div>
        </section>

        {/* 7. Turning Ideas Into Action */}
        <section className="st-initiative-section" aria-labelledby="turning-ideas-title">
          <div className="section-container">
            <div className="st-initiative-grid">
              <Reveal variant="left">
                <p className="st-eyebrow st-eyebrow-dark">{s.initiativeEyebrow}</p>
                <h2 id="turning-ideas-title" className="st-heading st-initiative-title">
                  <span>{s.initiativeLine1}</span>
                  <span className="st-accent-green">{s.initiativeLine2}</span>
                </h2>
                <p className="st-initiative-lead">{s.initiativeLead}</p>
              </Reveal>

              <Reveal variant="right" delay={130} className="st-initiative-card">
                <div className="st-initiative-brand">
                  <Image src="/MAIN LOGO BATID BUKID.svg" alt="" width={432} height={450} />
                  <span className="st-initiative-wordmark">
                    BATID<span>BUKID</span>
                  </span>
                </div>
                <p className="st-initiative-tagline">{s.initiativeTagline}</p>
                <p>{s.initiativeP1}</p>
                <p>{s.initiativeP2}</p>
                <p className="st-initiative-credit">{s.initiativeCredit}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="st-cta-section" aria-labelledby="next-step-title">
          <div className="section-container">
            <Reveal as="p" variant="up" className="st-eyebrow">
              {s.ctaEyebrow}
            </Reveal>
            <Reveal as="h2" variant="mask" delay={60} id="next-step-title" className="st-heading st-cta-title">
              <span>{s.ctaLine1}</span>
              <span className="st-accent-green">{s.ctaLine2}</span>
            </Reveal>
            <Reveal as="p" variant="up" delay={120} className="st-cta-lead">
              {s.ctaLead}
            </Reveal>
            <Reveal variant="up" delay={180} className="st-cta-bar">
              <span className="st-cta-note">
                <strong>SULONG-TECH:</strong>
                <em>{s.ctaNoteText}</em>
              </span>
              <Link className="st-primary-btn" href="/">
                {s.ctaButton}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
