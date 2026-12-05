import React from "react";
import { FaCheck } from "react-icons/fa6";

const highlights = [
  "Strong communication and teamwork skills.",
  "Proficient problem solver, adept at collaborating with diverse teams.",
  "Quick learner, open to feedback and committed to continuous growth.",
  "Skilled in time management, organization and task prioritization.",
];

const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Good" },
];

function Highlight() {
  return (
    <section className="section" id="Highlight">
      <div className="container">
        <div className="section-head">
          <h2 className="title">About me</h2>
        </div>

        <p className="about-summary">
          I'm a Full-Stack Developer with a strong foundation in building
          user-centric web applications. I currently work as a PHP Developer at
          Knowledge Beams, and I'm passionate about writing clean, efficient
          code and delivering innovative solutions. I aim to grow within a
          dynamic, forward-thinking web development team.
        </p>

        <ul className="check-list">
          {highlights.map((text) => (
            <li key={text}>
              <span className="check" aria-hidden="true">
                <FaCheck />
              </span>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <div className="about-meta">
          <div>
            <h3>Languages</h3>
            <ul className="chips">
              {languages.map(({ name, level }) => (
                <li key={name}>
                  {name}
                  <small>{level}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlight;
