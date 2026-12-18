"use client";

import Icon from "./Icon";
import { useLanguage } from "./LanguageProvider";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export default function Participants() {
  const { t } = useLanguage();

  return (
    <section
      id="who-we-serve"
      className="content-section participants-section"
      aria-labelledby="participants-heading"
    >
      <div className="section-container">
        <Reveal as="p" variant="up" className="eyebrow">
          {t.participants.eyebrow}
        </Reveal>
        <Reveal as="h2" variant="mask" delay={70} id="participants-heading">
          {t.participants.headingLead} <span>{t.participants.headingAccent}</span>
        </Reveal>
        <Reveal as="p" variant="up" delay={130} className="section-lead">
          {t.participants.lead}
        </Reveal>
        <div className="participant-grid">
          {t.participants.items.map((participant, index) => (
            <SpotlightCard
              className="participant-card"
              key={participant.icon}
              reveal={index % 2 === 0 ? "left" : "right"}
              delay={90 + index * 85}
            >
              <div className="participant-icon">
                <Icon name={participant.icon} />
              </div>
              <div>
                <h3>{participant.title}</h3>
                <p>{participant.text}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
