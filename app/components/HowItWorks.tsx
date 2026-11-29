"use client";

import { useState } from "react";

const steps = [
  { title: "Showcase Your Produce", text: "Create visibility for your available agricultural products." },
  { title: "Discover Opportunities", text: "Find market needs and potential buyers suited to your produce." },
  { title: "Connect and Coordinate", text: "Build direct conversations and coordinate supply with buyers." },
  { title: "Bring Produce to Market", text: "Through these connections, BatidBukid aims to help agricultural products reach more potential markets." },
] as const;

export default function HowItWorks() {
  const [openStep, setOpenStep] = useState(4);

  return (
    <section id="how-it-works" className="how-section" aria-labelledby="how-heading">
      <div className="section-container how-grid">
        <div>
          <p className="eyebrow">HOW IT WORKS</p>
          <h2 id="how-heading">From Farm to Market, <span>Made More Connected.</span></h2>
        </div>
        <div className="accordion">
          {steps.map((step, index) => {
            const number = index + 1;
            const open = openStep === number;
            return (
              <div className={open ? "accordion-item open" : "accordion-item"} key={step.title}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenStep(open ? 0 : number)}
                >
                  <span>{String(number).padStart(2, "0")}. {step.title}</span>
                  <span className="accordion-icon" aria-hidden="true">{open ? "-" : "+"}</span>
                </button>
                {open && <p>{step.text}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
