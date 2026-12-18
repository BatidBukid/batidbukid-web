"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export default function WhatWeDo() {
  const { t } = useLanguage();

  return (
    <section id="what-we-do" className="content-section what-section" aria-labelledby="what-heading">
      <div className="section-container">
        <Reveal as="p" variant="up" className="eyebrow">
          {t.whatWeDo.eyebrow}
        </Reveal>
        <Reveal as="h2" variant="mask" delay={70} id="what-heading">
          {t.whatWeDo.headingLead} <span>{t.whatWeDo.headingAccent}</span>
        </Reveal>
        <Reveal as="p" variant="up" delay={130} className="section-lead">
          {t.whatWeDo.lead}
        </Reveal>
        <div className="feature-grid">
          {t.whatWeDo.features.map((feature, index) => (
            <SpotlightCard
              className="feature-card"
              key={feature.icon}
              reveal="up"
              delay={100 + index * 85}
            >
              <div className="feature-icon">
                <Icon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
