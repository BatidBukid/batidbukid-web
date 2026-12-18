"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";

export default function Participants() {
  const { t } = useLanguage();

  return (
    <section
      id="who-we-serve"
      className="content-section participants-section"
      aria-labelledby="participants-heading"
    >
      <div className="section-container">
        <p className="eyebrow">{t.participants.eyebrow}</p>
        <h2 id="participants-heading">
          {t.participants.headingLead} <span>{t.participants.headingAccent}</span>
        </h2>
        <p className="section-lead">{t.participants.lead}</p>
        <div className="participant-grid">
          {t.participants.items.map((participant) => (
            <article className="participant-card" key={participant.icon}>
              <div className="participant-icon">
                <Icon name={participant.icon} />
              </div>
              <div>
                <h3>{participant.title}</h3>
                <p>{participant.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
