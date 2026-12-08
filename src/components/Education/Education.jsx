import React from "react";
import { motion } from "framer-motion";
import { FaUserGraduate } from "react-icons/fa6";
import "./EducationCSS.css";

const educationData = [
  {
    institute: "National Institute of Technology, Rourkela",
    location: "Rourkela, India",
    degree: "B.Tech in Mechanical Engineering",
    year: "2022 – 2026",
  },
  {
    institute: "Cleared JEE Main",
    location: "Sikar, India",
    degree: "Admission at NIT Rourkela",
    year: "AIR – 24,000",
  },
  {
    institute: "Modern Children Sr Sec School",
    location: "Neem Ka Thana, Sikar, India",
    degree: "12th Grade (PCM)",
    year: "Intermediate – 95.20%, May 2021",
  },
  {
    institute: "Modern Children Sr Sec School",
    location: "Neem Ka Thana, Sikar, India",
    degree: "10th Grade",
    year: "High School – 75.50%, May 2019",
  },
];

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
  hover: {
    y: -6,
    transition: { type: "spring", stiffness: 400, damping: 15 },
  },
};

const Education = () => {
  return (
    <div id="Education" className="education-section">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <FaUserGraduate aria-hidden="true" /> Education
      </motion.h2>

      <div className="education-list">
        {educationData.map((item, index) => (
          <motion.div
            key={index}
            className="education-item"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ amount: 0.2, once: true }}
          >
            <div className="education-row">
              <span className="institute">{item.institute}</span>
              <span className="location">{item.location}</span>
            </div>
            <div className="education-row">
              <span className="degree">{item.degree}</span>
              <span className="year">{item.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Education;
