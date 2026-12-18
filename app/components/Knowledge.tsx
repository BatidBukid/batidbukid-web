"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";

export default function Knowledge() {
  const { t } = useLanguage();

  return (
    <section
      id="knowledge"
      className="content-section knowledge-section"
      aria-labelledby="knowledge-heading"
    >
      <div className="section-container">
        <p className="eyebrow">{t.knowledge.eyebrow}</p>
        <h2 id="knowledge-heading">
          {t.knowledge.headingLead} <span>{t.knowledge.headingAccent}</span>
        </h2>
        <p className="section-lead">{t.knowledge.lead}</p>
        <p className="knowledge-intro">{t.knowledge.intro}</p>
        <div className="knowledge-grid">
          {t.knowledge.categories.map((category) => (
            <article className="knowledge-card" key={category.icon}>
              <div className="knowledge-icon">
                <Icon name={category.icon} />
              </div>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
