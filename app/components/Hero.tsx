export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-overlay" />
      <div className="section-container hero-content">
        <h1 id="hero-title">
          <span className="hero-line">Connecting Farmers.</span>
          <span className="hero-line">Growing Opportunities.</span>
        </h1>
        <p>
          From the hands that grow our food to the markets that bring it to people,
          BatidBukid helps farmers, suppliers, and buyers create meaningful connections.
        </p>
        <p>We&apos;re building more accessible opportunities for the agricultural community.</p>
        <div className="hero-actions">
          <a className="button button-white" href="#support">Support Our Initiative</a>
          <a className="button button-lime" href="#community">Discover BatidBukid</a>
        </div>
      </div>
    </section>
  );
}
