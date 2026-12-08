import { useEffect } from "react";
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

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add("is-visible");
          el.addEventListener(
            "transitionend",
            () => el.style.setProperty("--reveal-delay", "0ms"),
            { once: true },
          );
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return (
    <>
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
    </>
  );
}

export default App;
