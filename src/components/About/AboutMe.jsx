import React from "react";
import { FaRegUser } from "react-icons/fa6";
import "./AboutMeCSS.css";
import { motion } from "framer-motion";

const profileImage = import.meta.env.BASE_URL + "images/profile";

const AboutMe = () => {
  return (
    <>
      <div id="AboutMe" className="about-section">
        <div className="about-container">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <h2>
              <FaRegUser aria-hidden="true" /> About Me
            </h2>
            <p>
              Hi, I'm <b style={{ color: 'var(--primary)', fontSize: "1.2em" }}>Yogesh Saini</b> —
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
          </motion.div>
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 80,
              damping: 11
            }}
          >
            <motion.img
              src={profileImage + "-400.webp"}
              srcSet={profileImage + "-400.webp 400w, " + profileImage + "-800.webp 800w"}
              sizes="(max-width: 992px) 240px, 280px"
              alt="Yogesh Saini — Full Stack Web Developer, NIT Rourkela"
              draggable="false"
              loading="lazy"
              decoding="async"
              width={280}
              height={280}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
            />
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AboutMe;
