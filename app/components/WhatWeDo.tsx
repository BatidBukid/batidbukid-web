import Icon from "./Icon";

const features = [
  { icon: "handshake" as const, title: "Market Opportunities", text: "Helping farmers discover potential buyers and new opportunities to bring their produce to market." },
  { icon: "package" as const, title: "Supplier Visibility", text: "Providing farmers, cooperatives, and suppliers a platform to showcase their available agricultural products." },
  { icon: "basket" as const, title: "Buyer Connections", text: "Making it easier for commercial and institutional buyers to discover suppliers and available produce." },
  { icon: "book" as const, title: "Agricultural Information", text: "Providing useful knowledge to help farmers stay informed about crops, planting seasons, and markets." },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="content-section what-section" aria-labelledby="what-heading">
      <div className="section-container">
        <p className="eyebrow">WHAT WE DO</p>
        <h2 id="what-heading">Making Agricultural <span>Connections Easier</span></h2>
        <p className="section-lead">BatidBukid focuses on improving how farmers, suppliers, and buyers connect through a more accessible and organized platform.</p>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon"><Icon name={feature.icon} /></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
