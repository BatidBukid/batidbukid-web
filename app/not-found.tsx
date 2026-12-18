import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="status-page">
        <div className="status-card">
          <span className="status-code">404 · Page Not Found</span>
          <h1>This field looks empty</h1>
          <p>
            The page you are looking for might have moved or does not exist.
            Let&apos;s bring you back to BatidBukid.
          </p>
          <div className="status-actions">
            <Link href="/" className="dn-primary-btn">
              Go to Home
            </Link>
            <Link href="/sulong-tech" className="dn-secondary-btn">
              About SULONG-TECH
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
