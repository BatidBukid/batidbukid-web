import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityIntroduction from "./components/CommunityIntroduction";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CommunityIntroduction />
      </main>
    </>
  );
}
