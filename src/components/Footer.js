import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-title">
          © {new Date().getFullYear()} {f.owner}
        </p>

        <ul className="contact-info">
          <li>
            <FaLocationDot aria-hidden="true" />
            <span>{f.location}</span>
          </li>
          <li>
            <FaEnvelope aria-hidden="true" />
            <a href="mailto:moawiah.eqailan@gmail.com" dir="ltr">
              moawiah.eqailan@gmail.com
            </a>
          </li>
          <li>
            <FaPhone aria-hidden="true" />
            <a href="tel:+962792667253" dir="ltr">
              +962 792667253
            </a>
          </li>
        </ul>

        <div className="social-icons">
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
    </footer>
  );
}

export default Footer;