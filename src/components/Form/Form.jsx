import React, { useRef, useState } from "react";
import { FaSpinner, FaUser } from "react-icons/fa6";
import "./FormCSS.css";

const Form = () => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  });

  const inFlight = useRef(false);
  const [status, setStatus] = useState("idle");
  const buttonBlock = status === "sending";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("sending");

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        "service_lwd4z2k",
        "template_9s610sh",
        formData,
        { publicKey: "yhe7iUd8gmUgVzmh6" },
      );
      setStatus("success");
      setFormData({
        user_name: "",
        user_email: "",
        subject: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <div className="contact-form" data-reveal="up">
      <h2 id="contact-heading" data-reveal="fade">
        <FaUser aria-hidden="true" /> Contact Me
      </h2>

      <form onSubmit={handleSubmit}>
        <div role="status" aria-atomic="true">
          {status === "sending" && <p className="status-message">Sending your message…</p>}
          {status === "success" && (
            <p className="status-message success">Message sent successfully!</p>
          )}
        </div>
        <div role="alert" aria-atomic="true">
          {status === "error" && (
            <p className="status-message error">
              The message could not be sent. Please try again or{" "}
              <a href="mailto:yogesh.saini4002@gmail.com">email me directly</a>.
            </p>
          )}
        </div>

        <div className="row" data-reveal="up" style={{ "--reveal-delay": "60ms" }}>
          <div className="form-group floating-group">
            <input
              type="text"
              id="user_name"
              name="user_name"
              value={formData.user_name}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label htmlFor="user_name">Name</label>
            <span className="input-focus-line"></span>
          </div>
          <div className="form-group floating-group">
            <input
              type="email"
              id="user_email"
              name="user_email"
              value={formData.user_email}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label htmlFor="user_email">Email</label>
            <span className="input-focus-line"></span>
          </div>
        </div>

        <div className="form-group floating-group" data-reveal="up" style={{ "--reveal-delay": "120ms" }}>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder=" "
          />
          <label htmlFor="subject">Subject</label>
          <span className="input-focus-line"></span>
        </div>

        <div className="form-group floating-group" data-reveal="up" style={{ "--reveal-delay": "180ms" }}>
          <textarea
            id="message"
            name="message"
            rows="3"
            value={formData.message}
            onChange={handleChange}
            placeholder=" "
            required
          ></textarea>
          <label htmlFor="message">Message...</label>
          <span className="input-focus-line"></span>
        </div>

        <button
          type="submit"
          disabled={buttonBlock}
          style={{
            opacity: buttonBlock ? 0.6 : 1,
            cursor: buttonBlock ? "not-allowed" : "pointer",
            pointerEvents: buttonBlock ? "none" : "auto",
          }}
        >
          {buttonBlock ? (
            <>
              <FaSpinner className="spinner-icon" aria-hidden="true" />
              Sending...
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
};

export default Form;
