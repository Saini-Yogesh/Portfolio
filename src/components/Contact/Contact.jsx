import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaUser } from "react-icons/fa6";
import "./ContactCSS.css";

const Contact = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand-logo">YOGESH SAINI</div>
            <div className="brand-subtitle">Full-Stack Developer & Data Engineer</div>
          </div>

          <div className="footer-icons">
            <p className="footer-find-text">You can find me here✌</p>
            <div className="icon-links">
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/yogesh-saini-203153265/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="footer-icon" aria-hidden="true"><FaLinkedin /></span>
              </a>
              <a
                aria-label="GitHub"
                href="https://github.com/Saini-Yogesh"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="footer-icon" aria-hidden="true"><FaGithub /></span>
              </a>
              <a aria-label="Email Yogesh" href="mailto:yogesh.saini4002@gmail.com">
                <span className="footer-icon" aria-hidden="true"><FaEnvelope /></span>
              </a>
              <a
                aria-label="Codolio"
                href="https://codolio.com/profile/yogesh_1___"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="footer-icon" aria-hidden="true"><FaUser /></span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-border">
          <p className="footer-text">
            {new Date().getFullYear()} ❤️ © Designed and built by Yogesh Saini.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Contact;
