import Header from "./components/Header";
import Hero from "./components/Hero";
import CommunityIntroduction from "./components/CommunityIntroduction";
import WhatWeDo from "./components/WhatWeDo";
import Participants from "./components/Participants";
import HowItWorks from "./components/HowItWorks";
import Knowledge from "./components/Knowledge";
import Footer from "./components/Footer";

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
        <Knowledge />
      </main>
      <Footer />
    </>
  );
}
