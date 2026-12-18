"use client";

import { useState } from "react";
import { BookOpen, ChevronDown, Mail, Sprout, UsersRound } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageProvider";
import { Reveal } from "../components/MotionPrimitives";

const impactIcons = [Sprout, BookOpen, UsersRound] as const;

export default function DonateClient() {
  const { lang, t } = useLanguage();
  const d = t.donate;
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const isTl = lang === "tl";

  return (
    <>
      <Header />
      <main className="dn-page">
        {/* 1. Hero — Clean, Minimal Coming Soon Banner */}
        <section className="dn-coming-hero" aria-labelledby="donate-title">
          <div className="dn-coming-overlay" aria-hidden="true" />
          <div className="section-container dn-coming-inner">
            <h1 id="donate-title" className="dn-coming-title">
              COMING <span className="dn-coming-accent">SOON</span>
            </h1>
            <div className="dn-coming-divider" aria-hidden="true" />
            <p className="dn-coming-subtitle">
              {isTl
                ? "Inihahanda namin ang opisyal na portal ng donasyon upang suportahan ang BatidBukid at SULONG-TECH."
                : "We're preparing our official donation portal to support BatidBukid and SULONG-TECH."}
            </p>
            <div className="dn-coming-actions">
              <a className="dn-coming-btn-lime" href="mailto:batidbukid@gmail.com">
                <Mail size={15} strokeWidth={2.1} aria-hidden="true" />
                <span>batidbukid@gmail.com</span>
              </a>
              <a className="dn-coming-btn-ghost" href="#faq">
                {isTl ? "Basahin ang FAQ" : "Read FAQ"}
              </a>
            </div>
          </div>
        </section>

        {/* 2. Looking Ahead — Where Future Support Will Go */}
        <section className="dn-preview-section" aria-labelledby="impact-title">
          <div className="section-container">
            <Reveal as="p" variant="up" className="dn-eyebrow">
              {d.previewEyebrow}
            </Reveal>
            <Reveal as="h2" variant="up" delay={60} id="impact-title" className="dn-section-heading">
              {d.previewHeading}
            </Reveal>
            <Reveal as="p" variant="up" delay={110} className="dn-section-lead">
              {d.previewLead}
            </Reveal>
            <div className="dn-card-grid">
              {d.impactAreas.map(({ title, description }, index) => {
                const Icon = impactIcons[index];
                return (
                  <Reveal
                    as="article"
                    key={index}
                    variant="up"
                    delay={90 + index * 80}
                    className="dn-card"
                  >
                    <div className="dn-icon-circle">
                      <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. FAQ */}
        <section id="faq" className="dn-faq-section" aria-labelledby="faq-heading">
          <div className="section-container">
            <Reveal as="h2" variant="up" id="faq-heading" className="dn-faq-heading">
              {d.faq.heading}
            </Reveal>

            <Reveal variant="up" delay={80} className="dn-faq-card">
              {d.faq.items.map((item, index) => {
                const isOpen = openFaq === index;
                const answerId = `dn-faq-answer-${index}`;
                return (
                  <div
                    key={index}
                    className={isOpen ? "dn-faq-item open" : "dn-faq-item"}
                  >
                    <button
                      type="button"
                      className="dn-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={2}
                        className={isOpen ? "dn-faq-chevron open" : "dn-faq-chevron"}
                        aria-hidden="true"
                      />
                    </button>

                    <div id={answerId} className="dn-faq-answer-panel" aria-hidden={!isOpen}>
                      <div className="dn-faq-answer-wrap">
                        <p className="dn-faq-answer">
                          {"email" in item ? (
                            <>
                              {item.answerPrefix}
                              <a
                                href={`mailto:${item.email}`}
                                className="dn-faq-email"
                              >
                                {item.email}
                              </a>
                              {item.answerSuffix}
                            </>
                          ) : (
                            item.answer
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
