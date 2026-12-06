import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaBars, FaXmark, FaLanguage } from "react-icons/fa6";
import { scrollToSection } from "../utils/scrollToSection";
import { useLanguage } from "../context/LanguageContext";

const linkIds = ["Services", "Skills", "Experience", "Projects", "Highlight"];

function Header({ isDarkMode, toggleDarkMode }) {
  const { t, toggleLang } = useLanguage();
  const h = t.header;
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
    linkIds.forEach((id) => {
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
        <Link to="/" className="logo" aria-label={h.logoLabel}>
          {h.logoName}<span>.</span>
        </Link>

        <nav
          id="site-nav"
          className={`nav${menuOpen ? " is-open" : ""}`}
          aria-label={h.primaryNav}
        >
          {linkIds.map((id) => (
            <a
              key={id}
              href={`#/`}
              onClick={(e) => goTo(e, id)}
              className={active === id ? "is-active" : ""}
              aria-current={active === id ? "true" : undefined}
            >
              {h.nav[id]}
            </a>
          ))}
          <Link
            to="/Contact"
            className={`nav-cta${contactActive ? " is-active" : ""}`}
          >
            {h.contact}
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={toggleLang}
            className="icon-btn lang-btn"
            aria-label={t.language.switchLabel}
            title={t.language.switchLabel}
          >
            <FaLanguage aria-hidden="true" />
            <span lang={t.language.switchLang}>{t.language.switchText}</span>
          </button>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="icon-btn"
            aria-label={isDarkMode ? h.toLight : h.toDark}
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? h.closeMenu : h.openMenu}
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