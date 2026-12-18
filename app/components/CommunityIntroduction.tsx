"use client";

import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./MotionPrimitives";

export default function CommunityIntroduction() {
  const { t } = useLanguage();

  return (
    <section id="community" className="community-section">
      <div className="section-container community-grid">
        <Reveal variant="left" delay={40}>
          <h2>
            {t.community.headingLead} <span>{t.community.headingAccent}</span>{" "}
            <strong>{t.community.headingStrong}</strong>
          </h2>
        </Reveal>
        <Reveal variant="right" delay={140} className="community-panel">
          <p>{t.community.p1}</p>
          <p>
            {t.community.p2Before}
            <strong>{t.community.p2Strong}</strong>
            {t.community.p2After}
          </p>
          <p>{t.community.p3}</p>
        </Reveal>
      </div>
    </section>
  );
}
