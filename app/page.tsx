import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityIntroduction from "./components/CommunityIntroduction";
import WhatWeDo from "./components/WhatWeDo";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CommunityIntroduction />
        <WhatWeDo />
      </main>
    </>
  );
}
