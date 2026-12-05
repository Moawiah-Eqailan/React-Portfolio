import React from "react";
import {
  FaCode,
  FaDatabase,
  FaServer,
  FaLaptopCode,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
  FaLaravel,
  FaReact,
  FaBootstrap,
} from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { SiMariadb, SiPostgresql } from "react-icons/si";
import { FaPlug } from "react-icons/fa6";

const services = [
  {
    title: "Web Development",
    text: "Complete web applications, from requirements and design to development and delivery.",
    Icon: FaLaptopCode,
    tech: [],
  },
  {
    title: "Front End",
    text: "Responsive, user-friendly interfaces built with clean and appealing UI design.",
    Icon: FaCode,
    tech: [
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
      { name: "Bootstrap", Icon: FaBootstrap, color: "#7952B3" },
      { name: "React", Icon: FaReact, color: "#2BB5D4" },
    ],
  },
  {
    title: "Back End",
    text: "Efficient server-side logic, REST APIs and integrations, including custom Moodle LMS development.",
    Icon: FaServer,
    tech: [
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "Laravel", Icon: FaLaravel, color: "#E84332" },
      { name: "REST API", Icon: FaPlug, color: "#2FA67A" },
    ],
  },
  {
    title: "Database",
    text: "SQL database design, integration and queries for efficient data handling.",
    Icon: FaDatabase,
    tech: [
      { name: "MySQL", Icon: GrMysql, color: "#00758F" },
      { name: "MariaDB", Icon: SiMariadb, color: "#4F7A8F" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4A90C2" },
    ],
  },
];

function ServicesSection() {
  return (
    <section className="section" id="Services">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Services</h2>
          <p className="lead">What I can build for you, end to end.</p>
        </div>

        <ul className="service-list">
          {services.map(({ title, text, Icon, tech }) => (
            <li className="service" key={title}>
              <span className="service-icon" aria-hidden="true">
                <Icon />
              </span>
              <div className="service-body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <ul className="tech-row" aria-label={`${title} technologies`}>
                {tech.map(({ name, Icon: T, color }) => (
                  <li key={name} title={name} style={{ "--c": color }}>
                    <T aria-label={name} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServicesSection;