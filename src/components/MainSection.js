import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaDownload } from "react-icons/fa6";
import { scrollToSection } from "../utils/scrollToSection";

function MainSection() {
  return (
    <section className="hero" id="Home">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            Available for opportunities
          </p>
          <p className="hero-hello">Hello, I'm</p>
          <h1>Moawiah Eqailan</h1>
          <h2>Full-Stack Developer</h2>
          <p className="hero-description">
            PHP Developer at Knowledge Beams, building user-centric web
            applications with PHP, Laravel, MySQL and React.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection("Projects")}
            >
              View my work
            </button>
            <a
              className="btn btn-ghost"
              href={`${process.env.PUBLIC_URL}/Moawiah_Eqailan-CV.pdf`}
              download
            >
              <FaDownload aria-hidden="true" /> Download CV
            </a>
            <Link to="/Contact" className="btn btn-ghost">
              Contact me
            </Link>
          </div>

          <div className="social-icons" aria-label="Social profiles">
            <a
              href="https://github.com/Moawiah-Eqailan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/moawiah-eqailan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="code-window" aria-hidden="true">
          <div className="code-bar">
            <i /><i /><i />
            <span>moawiah.js</span>
          </div>
          <pre>
            <code>
              <span className="t-k">const</span> <span className="t-v">moawiah</span> = {"{"}
              {"\n  "}role: <span className="t-s">"Full-Stack Developer"</span>,
              {"\n  "}company: <span className="t-s">"Knowledge Beams"</span>,
              {"\n  "}frontend: [<span className="t-s">"React"</span>, <span className="t-s">"JavaScript"</span>],
              {"\n  "}backend: [<span className="t-s">"PHP"</span>, <span className="t-s">"Laravel"</span>],
              {"\n  "}database: <span className="t-s">"MySQL"</span>,
              {"\n  "}os: <span className="t-s">"Linux Mint"</span>,
              {"\n  "}openToWork: <span className="t-k">true</span>,
              {"\n"}{"}"};
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

export default MainSection;