import FlashCards from "../../pages/FlashCards";
import Footer from "../../pages/Footer";
import Hero from "../../pages/Hero";
import HowItWorks from "../../pages/HowItWorks";
import Intro from "../three/Intro";
import ScrollReveal from "./ScrollReveal";

const LandingPage = () => {
  return (
    <main className="w-full bg-black overflow-x-hidden">

      <section className="relative h-[3200px]">
        <Intro />
      </section>

      <section className="relative z-20 bg-black">

        <Hero />

        <ScrollReveal> 
        <HowItWorks />
        </ScrollReveal>

        <FlashCards />

        <Footer />

      </section>

    </main>
  );
};

export default LandingPage;