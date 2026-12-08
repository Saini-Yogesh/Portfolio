import React from "react";
import { FaRegUser } from "react-icons/fa6";
import "./AboutMeCSS.css";

const profileImage = import.meta.env.BASE_URL + "images/profile";

const AboutMe = () => {
  return (
    <div id="AboutMe" className="about-section">
      <div className="about-container">
        <div className="about-content" data-reveal="up">
          <h2>
            <FaRegUser aria-hidden="true" /> About Me
          </h2>
          <p>
            Hi, I'm <b style={{ color: "var(--primary)", fontSize: "1.2em" }}>Yogesh Saini</b> —
            a <b>Mechanical Engineering</b> graduate from{" "}
            <b>NIT Rourkela</b> who discovered a deep passion for building
            software. Currently a <b>Full-Stack Developer at Ciper Analytics Pvt. Ltd</b>{" "}
            (previously a <b>Data Engineering Intern at Vivriti Capital</b>) and
            a <b>Freelance Full-Stack Developer</b>, I build end-to-end web
            applications, scalable Node.js &amp; FastAPI backends, knowledge graphs,
            and data pipelines using React, TypeScript, PostgreSQL, Neo4j, and PySpark.
            With <b>2,000+ DSA problems</b> solved across competitive programming
            platforms, I bring strong problem-solving skills to every project I build.
          </p>
        </div>
        <div className="about-image" data-reveal="right" style={{ "--reveal-delay": "100ms" }}>
          <img
            src={profileImage + "-400.webp"}
            srcSet={profileImage + "-400.webp 360w, " + profileImage + "-800.webp 560w"}
            sizes="(max-width: 992px) 240px, 280px"
            alt="Yogesh Saini — Full Stack Web Developer, NIT Rourkela"
            draggable="false"
            loading="lazy"
            decoding="async"
            width={280}
            height={280}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
