import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import HeroSection from "./components/HeroSection/HeroSection";
import Navbar from "./components/Navbar/Navbar";
import BackgroundParticles from "./components/BackgroundEffect/BackgroundParticles";
import AboutMe from "./components/About/AboutMe";
import Education from "./components/Education/Education";
import Skills from "./components/Skills/Skills";
import TapeSection from "./components/Tape/TapeSection";
import Experience from "./components/Experience/Experience";
import Project from "./components/Project/Project";
import Achievement from "./components/Achievement/Achievement";
import CodingProfilesSection from "./components/CodingProfiles/CodingProfiles";
import Form from "./components/Form/Form";
import Contact from "./components/Contact/Contact";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton";

function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundParticles />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutMe />
        <Education />
        <Skills />
        <TapeSection />
        <Experience />
        <Project />
        <Achievement />
        <CodingProfilesSection />
        <section id="Contact" aria-labelledby="contact-heading">
          <Form />
        </section>
      </main>
      <Contact />
      <ScrollToTopButton />
    </MotionConfig>
  );
}

export default App;
