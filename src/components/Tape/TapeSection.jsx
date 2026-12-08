import React, { Fragment } from "react";
import "./TapeSectionCSS.css";

const words = [
  "End-to-End Web App",
  "Reliable",
  "Responsive",
  "Robust",
  "Scalable",
  "Secure",
  "Accessible",
  "User Friendly",
  "Maintainable",
  "Interactive",
  "Optimized",
  "Usable",
  "Rapid Prototyping",
  "Feature-Rich",
];

const TapeSection = () => {
  return (
    <div className="tape-section">
      <div className="tape-gradient">
        <div className="tape-container">
          <div className="tape-scroll">
            {[...Array(2)].map((_, idx) => (
              <Fragment key={idx}>
                {words.map((word) => (
                  <div key={`${idx}-${word}`} className="tape-item">
                    <span>{word}</span>
                    <svg aria-hidden="true" className="star-icon" viewBox="0 0 24 24">
                      <path
                        d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TapeSection;
