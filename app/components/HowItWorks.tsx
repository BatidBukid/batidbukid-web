"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./MotionPrimitives";

export default function HowItWorks() {
  const [openStep, setOpenStep] = useState(0);
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="how-section" aria-labelledby="how-heading">
      <div className="section-container how-grid">
        <Reveal variant="left">
          <p className="eyebrow">{t.howItWorks.eyebrow}</p>
          <h2 id="how-heading">
            {t.howItWorks.headingLead} <span>{t.howItWorks.headingAccent}</span>
          </h2>
        </Reveal>
        <Reveal variant="right" delay={100} className="accordion">
          {t.howItWorks.steps.map((step, index) => {
            const number = index + 1;
            const open = openStep === number;
            const panelId = `how-step-panel-${number}`;
            return (
              <div className={open ? "accordion-item open" : "accordion-item"} key={number}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenStep(open ? 0 : number)}
                >
                  <span>
                    {String(number).padStart(2, "0")}. {step.title}
                  </span>
                  <span className="accordion-icon" aria-hidden="true">
                    {open ? "-" : "+"}
                  </span>
                </button>
                <div id={panelId} className="accordion-panel" aria-hidden={!open}>
                  <div className="accordion-panel-inner">
                    <p>{step.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
