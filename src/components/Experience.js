import React from "react";
import { useLanguage } from "../context/LanguageContext";

function Experience() {
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section className="section" id="Experience">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{e.title}</h2>
          <p className="lead">{e.lead}</p>
        </div>

        <ol className="timeline">
          {e.jobs.map(({ role, place, date, points }) => (
            <li className="timeline-item" key={role}>
              <p className="timeline-date">{date}</p>
              <div className="timeline-body">
                <h3>{role}</h3>
                <p className="timeline-place">{place}</p>
                <ul className="bullets">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="subhead">{e.educationTitle}</h3>
        <ol className="timeline">
          {e.education.map(({ role, place, date, text }) => (
            <li className="timeline-item" key={role}>
              <p className="timeline-date">{date}</p>
              <div className="timeline-body">
                <h3>{role}</h3>
                <p className="timeline-place">{place}</p>
                <p className="timeline-text">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;