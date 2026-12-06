import React from "react";
import { FaCheck } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

function Highlight() {
  const { t } = useLanguage();
  const h = t.highlight;

  return (
    <section className="section" id="Highlight">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{h.title}</h2>
        </div>

        <p className="about-summary">{h.summary}</p>

        <ul className="check-list">
          {h.items.map((text) => (
            <li key={text}>
              <span className="check" aria-hidden="true">
                <FaCheck />
              </span>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Highlight;