import Image from "next/image";

export default function Footer() {
  return (
    <footer id="support" className="footer">
      <div className="section-container footer-grid">
        <div className="footer-brand">
          <a className="footer-brand-lockup" href="#home" aria-label="BatidBukid home">
            <Image src="/Footer Logo.png" alt="" width={41} height={42} />
            <span>BATID<span>BUKID</span></span>
          </a>
          <p>An agricultural platform connecting Filipino farmers with consumers and buyers through knowledge, market opportunities, and quality local produce.</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://www.facebook.com/BatidBukid" target="_blank" rel="noopener noreferrer" aria-label="BatidBukid on Facebook">f</a>
            <a href="https://www.instagram.com/batidbukid/" target="_blank" rel="noopener noreferrer" aria-label="BatidBukid on Instagram">◎</a>
            <a href="https://www.linkedin.com/company/Batidbukid/" target="_blank" rel="noopener noreferrer" aria-label="BatidBukid on LinkedIn">in</a>
          </div>
        </div>
        <div className="footer-links">
          <h3>EXPLORE</h3>
          <a href="#community">Our Community</a>
          <a href="#what-we-do">What We Do</a>
          <a href="#about">Who We Serve</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#knowledge">Knowledge</a>
        </div>
        <div className="footer-links">
          <h3>ABOUT BATIDBUKID</h3>
          <a href="#community">Our Purpose</a>
          <a href="#about">The Community We Serve</a>
        </div>
      </div>
      <div className="section-container footer-bottom">
        <p>© 2026 BatidBukid</p>
        <div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div>
      </div>
    </footer>
  );
}
