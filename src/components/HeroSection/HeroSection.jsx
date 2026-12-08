import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./HeroSectionCSS.css";

const TechGlobe = lazy(() => import("../TechGlobe/TechGlobe"));

function HeroSection() {
  const globeRef = useRef(null);
  const [showGlobe, setShowGlobe] = useState(false);
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    "matchMedia" in window &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (reducedMotion || showGlobe || !("IntersectionObserver" in window)) return;

    let idleId = null;
    let timeoutId = null;

    const scheduleGlobe = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setShowGlobe(true), { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(() => setShowGlobe(true), 300);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        scheduleGlobe();
      }
    });
    observer.observe(globeRef.current);
    return () => {
      observer.disconnect();
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [reducedMotion, showGlobe]);

  const skills = (
    <ul className="hero-skills" aria-label="Core technologies">
      {["React", "Node.js", "SQL", "PySpark", "Databricks", "MongoDB"].map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  );

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-container">
        <div className="hero-content">
          <div className="availability-badge shine-button">
            <div className="ping-dot" />
            <span>Open to Full-Time Roles</span>
          </div>
          <p className="hero-name">Hi, I'm Yogesh.</p>
          <h1 id="hero-heading">I build things for the WEB</h1>
          <p>Full-Stack Developer · Data Engineer · 2000+ DSA Problems Solved</p>
          <div className="hero-buttons">
            <a
              href="https://drive.google.com/file/d/1-frlPpqVDPKqFLewu8O5xBCd-uHKyQO1/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="join-button shine-button"
            >
              My Resume
            </a>
            <a href="mailto:yogesh.saini4002@gmail.com" className="contact-link shine-button">
              Mail Me
            </a>
          </div>
        </div>
        <div className="hero-visual" ref={globeRef}>
          {showGlobe && !reducedMotion ? (
            <Suspense fallback={skills}>
              <TechGlobe fallback={skills} />
            </Suspense>
          ) : skills}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
