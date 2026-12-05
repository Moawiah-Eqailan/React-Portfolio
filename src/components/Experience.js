import React from "react";

const experience = [
  {
    role: "PHP Developer",
    place: "Knowledge Beams, Amman, Jordan",
    date: "03/2025 – Present",
    points: [
      "Developed and maintained back-end systems for an e-learning platform in PHP, customizing and extending Moodle.",
      "Customized Moodle LMS plugins, enhanced features and configured the system to support educational needs.",
      "Managed and integrated databases with Moodle, writing queries for efficient data handling and performance.",
      "Completed individual tasks and took part in team projects, from requirement analysis to implementation.",
    ],
  },
  {
    role: "Full-Stack Web Development Trainee",
    place: "Orange Coding Academy, Amman, Jordan",
    date: "09/2024 – 01/2025",
    points: [
      "Front end: built interactive, responsive interfaces with HTML5, CSS3, JavaScript and React.js.",
      "Back end: developed applications with PHP and Laravel, focusing on data management and service integration.",
      "Database: created and ran MySQL queries for efficient data retrieval.",
      "Applied these skills in real-world team projects, integrating front-end and back-end systems.",
    ],
  },
];

const education = [
  {
    role: "Full-Stack Development Bootcamp",
    place: "Orange Coding Academy",
    date: "09/2024 – 01/2025",
    text: "Intensive Full-Stack Web Development course in collaboration with Simplon.co and Princess Sumaya University for Technology (PSUT).",
  },
  {
    role: "Bachelor's degree in Software Engineering",
    place: "Philadelphia University",
    date: "2019 – 2024",
    text: "Graduation project: Import X, built with ASP.NET Core 7. A platform that simplifies importing cars from the USA by guiding users through regulations and compliance with transparency and efficiency.",
  },
];

function Experience() {
  return (
    <section className="section" id="Experience">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Experience</h2>
          <p className="lead">Where I've worked and studied.</p>
        </div>

        <ol className="timeline">
          {experience.map(({ role, place, date, points }) => (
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

        <h3 className="subhead">Education</h3>
        <ol className="timeline">
          {education.map(({ role, place, date, text }) => (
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