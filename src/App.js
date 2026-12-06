import React, { useEffect } from "react";
import { HashRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import MainSection from "./components/MainSection";
import ServicesSection from "./components/ServicesSection";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Highlight from "./components/Highlight";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useDarkMode from "./hooks/useDarkMode";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { scrollToSection } from "./utils/scrollToSection";
import "./assets/css/style.css";
import "./assets/css/i18n.css";

function App() {
  const location = useLocation();
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const { t } = useLanguage();

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      const timer = setTimeout(() => scrollToSection(target), 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <a className="skip-link" href="#main">{t.skipLink}</a>
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <main id="main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <MainSection />
                <ServicesSection />
                <Skills />
                <Experience />
                <Projects />
                <Highlight />
              </>
            }
          />
          <Route path="/Contact" element={<Contact />} />
          <Route path="*" element={<MainSection />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default function WrappedApp() {
  return (
    <LanguageProvider>
      <Router>
        <App />
      </Router>
    </LanguageProvider>
  );
}