import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityIntroduction from "./components/CommunityIntroduction";
import WhatWeDo from "./components/WhatWeDo";
import Participants from "./components/Participants";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CommunityIntroduction />
        <WhatWeDo />
        <Participants />
      </main>
    </>
  );
}
