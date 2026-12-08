import { useContext, useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { ThemeContext } from "../../ThemeContext";
import "./NavbarCSS.css";

const links = [
  { label: "About Me", id: "AboutMe" },
  { label: "Education", id: "Education" },
  { label: "Skills", id: "Skills" },
  { label: "Experience", id: "Experience" },
  { label: "Projects", id: "Projects" },
  { label: "Achievement", id: "Achievement" },
  { label: "Coding Profiles", id: "Coding-profiles" },
  { label: "Contact", id: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("");
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
        else visible.delete(entry.target.id);
      }
      const [active] = [...visible.entries()].sort((a, b) => b[1] - a[1]);
      setCurrentSection(active?.[0] ?? "");
    }, { rootMargin: "-15% 0px -60% 0px", threshold: [0, 0.25, 0.5] });

    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <nav className="navbar" aria-label="Primary" ref={navRef}>
      <a className="logo" href={import.meta.env.BASE_URL}>
        <img
          src={import.meta.env.BASE_URL + "images/logo.webp"}
          alt="Yogesh Saini Portfolio"
          className="logo-img"
          width={42}
          height={42}
          decoding="async"
        />
      </a>
      <div className="navbar-right">
        <button
          ref={menuButtonRef}
          type="button"
          className="navbar-menu-icon"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="primary-links"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <AiOutlineClose aria-hidden="true" /> : <GiHamburgerMenu aria-hidden="true" />}
        </button>
        <div id="primary-links" className={`navbar-center ${menuOpen ? "active" : ""}`}>
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                const section = document.getElementById(id);
                if (section) {
                  if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
                  section.focus({ preventScroll: true });
                }
                setMenuOpen(false);
                setCurrentSection(id);
              }}
              aria-current={currentSection === id ? "location" : undefined}
              className={`nav-link-animated ${currentSection === id ? "active-link" : ""}`}
            >
              {label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
        >
          {theme === "light" ? (
            <MdDarkMode className="theme-icon" aria-hidden="true" />
          ) : (
            <MdLightMode className="theme-icon" aria-hidden="true" />
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
