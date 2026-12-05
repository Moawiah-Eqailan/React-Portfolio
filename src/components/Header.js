import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaBars, FaXmark } from "react-icons/fa6";
import { scrollToSection } from "../utils/scrollToSection";

const links = [
  { id: "Services", label: "Services" },
  { id: "Skills", label: "Skills" },
  { id: "Experience", label: "Experience" },
  { id: "Projects", label: "Projects" },
  { id: "Highlight", label: "About" },
];

function Header({ isDarkMode, toggleDarkMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, 
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => setMenuOpen(false), [location]);

  const goTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (isHome) scrollToSection(id);
    else navigate("/", { state: { scrollTo: id } });
  };

  const contactActive = location.pathname === "/Contact";

  return (
    <header className={`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Moawiah, home">
          Moawiah<span>.</span>
        </Link>

        <nav
          id="site-nav"
          className={`nav${menuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#/`}
              onClick={(e) => goTo(e, id)}
              className={active === id ? "is-active" : ""}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
          <Link
            to="/Contact"
            className={`nav-cta${contactActive ? " is-active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="icon-btn"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;