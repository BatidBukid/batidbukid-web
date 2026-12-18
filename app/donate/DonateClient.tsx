"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  HeartHandshake,
  Mail,
  ShieldCheck,
  Sprout,
  UsersRound,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageProvider";

const impactIcons = [Sprout, BookOpen, UsersRound] as const;
const statusIcons = [Clock, ShieldCheck, HeartHandshake] as const;

export default function DonateClient() {
  const { t } = useLanguage();
  const d = t.donate;
  const [openFaq, setOpenFaq] = useState<number | null>(d.faq.items.length - 1);

  return (
    <>
      <Header />
      <main className="dn-page">
        {/* 1. Hero — Clear Coming Soon Status & Primary Actions */}
        <section className="dn-hero" aria-labelledby="donate-title">
          <div className="dn-hero-pattern" aria-hidden="true">
            <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMid slice" fill="none">
              <circle cx="140" cy="110" r="95" fill="#FBE594" opacity="0.55" />
              <polygon points="1290,40 1390,210 1190,210" fill="#A5DC50" opacity="0.28" />
              <rect x="1120" y="290" width="130" height="130" rx="18" fill="#FBE594" opacity="0.38" />
              <circle cx="290" cy="360" r="70" fill="#A5DC50" opacity="0.22" />
            </svg>
          </div>
          <div className="section-container">
            <div className="dn-hero-inner">
              <span className="dn-badge">
                <span className="dn-badge-dot" aria-hidden="true" />
                {d.badge}
              </span>
              <h1 id="donate-title" className="dn-title">
                {d.titleLine1}
                <span>{d.titleLine2}</span>
              </h1>
              <p className="dn-lead">{d.lead}</p>
              <div className="dn-actions">
                <Link className="dn-primary-btn" href="/sulong-tech">
                  {d.primaryBtn}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a className="dn-secondary-btn" href="#faq">
                  <ArrowDown size={16} aria-hidden="true" />
                  {d.secondaryBtn}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Impact — Where Future Support Will Go */}
        <section className="dn-preview-section" aria-labelledby="impact-title">
          <div className="section-container">
            <p className="dn-eyebrow">{d.previewEyebrow}</p>
            <h2 id="impact-title" className="dn-section-heading">
              {d.previewHeading}
            </h2>
            <p className="dn-section-lead">{d.previewLead}</p>
            <div className="dn-card-grid">
              {d.impactAreas.map(({ title, description }, index) => {
                const Icon = impactIcons[index];
                return (
                  <article key={index} className="dn-card">
                    <div className="dn-icon-circle">
                      <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Process — How It Will Work Once Live */}
        <section className="dn-process-section" aria-labelledby="process-title">
          <div className="section-container">
            <p className="dn-eyebrow">{d.processEyebrow}</p>
            <h2 id="process-title" className="dn-section-heading">
              {d.processHeading}
            </h2>
            <p className="dn-section-lead">{d.processLead}</p>
            <div className="dn-process-grid">
              {d.processSteps.map(({ step, title, description }) => (
                <article key={step} className="dn-process-card">
                  <span className="dn-process-step">{step}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Status — Readiness Checklist & Contact Channels */}
        <section className="dn-status-section" aria-labelledby="status-title">
          <div className="section-container">
            <div className="dn-status-card">
              <div>
                <p className="dn-status-eyebrow">{d.statusEyebrow}</p>
                <h2 id="status-title" className="dn-status-title">
                  {d.statusTitle}
                </h2>
                <p className="dn-status-text">{d.statusText}</p>
                <div className="dn-social-row" aria-label="BatidBukid official pages">
                  <a
                    className="dn-social-pill"
                    href="https://www.facebook.com/BatidBukid"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                  <a
                    className="dn-social-pill"
                    href="https://www.instagram.com/batidbukid/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                  <a
                    className="dn-social-pill"
                    href="https://www.linkedin.com/company/Batidbukid/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    className="dn-social-pill dn-social-email"
                    href="mailto:batidbukid@gmail.com"
                  >
                    <Mail size={13} aria-hidden="true" />
                    batidbukid@gmail.com
                  </a>
                </div>
              </div>

              <ul className="dn-checklist">
                {d.checklist.map((item, index) => {
                  const Icon = statusIcons[index];
                  return (
                    <li key={index}>
                      <Icon className="dn-checklist-icon" size={20} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. FAQ — Common Questions & Direct Support */}
        <section id="faq" className="dn-faq-section" aria-labelledby="faq-heading">
          <div className="section-container">
            <h2 id="faq-heading" className="dn-faq-heading">
              {d.faq.heading}
            </h2>

            <div className="dn-faq-card">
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

                    {isOpen && (
                      <div id={answerId} className="dn-faq-answer-wrap">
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
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
