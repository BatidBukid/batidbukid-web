import Icon from "./Icon";

const categories = [
  { icon: "leaf" as const, title: "Crops and Vegetables", text: "Information about crops, growing conditions, and cultivation." },
  { icon: "calendar" as const, title: "Planting Seasons", text: "Guidance on planting periods and seasonal considerations." },
  { icon: "tractor" as const, title: "Agricultural Practices", text: "Useful knowledge for everyday farming." },
  { icon: "beef" as const, title: "Livestock", text: "Information covering livestock production and management." },
  { icon: "trend" as const, title: "Market Insights", text: "Information about agricultural demand and market opportunities." },
] as const;

export default function Knowledge() {
  return (
    <section id="knowledge" className="content-section knowledge-section" aria-labelledby="knowledge-heading">
      <div className="section-container">
        <p className="eyebrow">KNOWLEDGE BASE</p>
        <h2 id="knowledge-heading">Knowledge for a <span>More Productive Farm</span></h2>
        <p className="section-lead">Agriculture is changing, and useful information can help farmers make better decisions.</p>
        <p className="knowledge-intro">BatidBukid aims to provide relevant agricultural information across different areas of farming.</p>
        <div className="knowledge-grid">
          {categories.map((category) => (
            <article className="knowledge-card" key={category.title}>
              <div className="knowledge-icon"><Icon name={category.icon} /></div>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
