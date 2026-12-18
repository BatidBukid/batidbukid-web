"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export default function Knowledge() {
  const { t } = useLanguage();

  return (
    <section
      id="knowledge"
      className="content-section knowledge-section"
      aria-labelledby="knowledge-heading"
    >
      <div className="section-container">
        <Reveal as="p" variant="up" className="eyebrow">
          {t.knowledge.eyebrow}
        </Reveal>
        <Reveal as="h2" variant="mask" delay={70} id="knowledge-heading">
          {t.knowledge.headingLead} <span>{t.knowledge.headingAccent}</span>
        </Reveal>
        <Reveal as="p" variant="up" delay={120} className="section-lead">
          {t.knowledge.lead}
        </Reveal>
        <Reveal as="p" variant="up" delay={170} className="knowledge-intro">
          {t.knowledge.intro}
        </Reveal>
        <div className="knowledge-grid">
          {t.knowledge.categories.map((category, index) => (
            <SpotlightCard
              className="knowledge-card"
              key={category.icon}
              reveal="scale"
              delay={90 + index * 70}
            >
              <div className="knowledge-icon">
                <Icon name={category.icon} />
              </div>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
