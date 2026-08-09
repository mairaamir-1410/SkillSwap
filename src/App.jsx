import { useState } from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/home/Hero";
import SkillSearch from "./Components/home/SkillSearch";
import PopularSkills from "./Components/home/PopularSkills";
import HowItWorks from "./Components/home/HowItWorks";
import WhySkillsSwap from "./Components/home/WhySkillSwap";

import About from "./pages/About";
import Explore from "./pages/Explore";

import Features from "./Components/Features";
import CTA from "./Components/CTA";
import FAQ from "./Components/FAQ";
import Footer from "./Components/Footer";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Home Section */}
      <section id="home" className="scroll-mt-24">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24">
        <About />
      </section>

      {/* Explore Section */}
      <section id="explore" className="scroll-mt-24">
        <Explore />
      </section>

      {/* Search Section */}
      <SkillSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Popular Skills Section */}
      <section id="skills" className="scroll-mt-24">
        <PopularSkills
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="scroll-mt-24">
        <HowItWorks />
      </section>

      {/* Community Section */}
      <section id="community" className="scroll-mt-24">
        <WhySkillsSwap />
      </section>

      {/* Share Your Skill Section */}
      <section id="share" className="scroll-mt-24">
        <Features />
      </section>

      {/* Call To Action */}
      <CTA />

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-24">
        <FAQ />
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}