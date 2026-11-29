import Icon from "./Icon";

const participants = [
  { icon: "sprout" as const, title: "Farmers", text: "A platform to showcase available produce, discover market opportunities, and connect with potential buyers." },
  { icon: "users" as const, title: "Cooperatives and Farmer Organizations", text: "An opportunity to improve member visibility and coordinate agricultural supply." },
  { icon: "tractor" as const, title: "Agricultural Suppliers", text: "A space to present available agricultural products and connect with potential customers." },
  { icon: "building" as const, title: "Commercial and Institutional Buyers", text: "A way to discover local suppliers and explore potential sourcing opportunities." },
];

export default function Participants() {
  return (
    <section id="about" className="content-section participants-section" aria-labelledby="participants-heading">
      <div className="section-container">
        <h2 id="participants-heading">Built for the <span>Agricultural Community</span></h2>
        <p className="section-lead">BatidBukid is designed to serve different participants across the agricultural supply chain.</p>
        <div className="participant-grid">
          {participants.map((participant) => (
            <article className="participant-card" key={participant.title}>
              <div className="participant-icon"><Icon name={participant.icon} /></div>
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
