import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityIntroduction from "./components/CommunityIntroduction";
import WhatWeDo from "./components/WhatWeDo";
import Participants from "./components/Participants";
import HowItWorks from "./components/HowItWorks";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CommunityIntroduction />
        <WhatWeDo />
        <Participants />
        <HowItWorks />
      </main>
    </>
  );
}
