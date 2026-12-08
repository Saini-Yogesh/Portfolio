import React from "react";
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

const Education = () => {
  return (
    <div id="Education" className="education-section">
      <h2 data-reveal="fade">
        <FaUserGraduate aria-hidden="true" /> Education
      </h2>

      <div className="education-list">
        {educationData.map((item, index) => (
          <div
            key={index}
            className="education-item"
            data-reveal="pop"
            style={{ "--reveal-delay": `${index * 70}ms` }}
          >
            <div className="education-row">
              <span className="institute">{item.institute}</span>
              <span className="location">{item.location}</span>
            </div>
            <div className="education-row">
              <span className="degree">{item.degree}</span>
              <span className="year">{item.year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
