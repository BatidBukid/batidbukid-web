"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";

export default function WhatWeDo() {
  const { t } = useLanguage();

  return (
    <section id="what-we-do" className="content-section what-section" aria-labelledby="what-heading">
      <div className="section-container">
        <p className="eyebrow">{t.whatWeDo.eyebrow}</p>
        <h2 id="what-heading">
          {t.whatWeDo.headingLead} <span>{t.whatWeDo.headingAccent}</span>
        </h2>
        <p className="section-lead">{t.whatWeDo.lead}</p>
        <div className="feature-grid">
          {t.whatWeDo.features.map((feature) => (
            <article className="feature-card" key={feature.icon}>
              <div className="feature-icon">
                <Icon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
