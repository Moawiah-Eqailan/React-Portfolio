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
import { useLanguage } from "../context/LanguageContext";

const services = [
  { id: "web", Icon: FaLaptopCode, tech: [] },
  {
    id: "front",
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
    id: "back",
    Icon: FaServer,
    tech: [
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "Laravel", Icon: FaLaravel, color: "#E84332" },
      { name: "REST API", Icon: FaPlug, color: "#2FA67A" },
    ],
  },
  {
    id: "db",
    Icon: FaDatabase,
    tech: [
      { name: "MySQL", Icon: GrMysql, color: "#00758F" },
      { name: "MariaDB", Icon: SiMariadb, color: "#4F7A8F" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4A90C2" },
    ],
  },
];

function ServicesSection() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section className="section" id="Services">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{s.title}</h2>
          <p className="lead">{s.lead}</p>
        </div>

        <ul className="service-list">
          {services.map(({ id, Icon, tech }) => {
            const { title, text } = s.items[id];
            return (
              <li className="service" key={id}>
                <span className="service-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div className="service-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ul className="tech-row" aria-label={s.techLabel(title)}>
                  {tech.map(({ name, Icon: T, color }) => (
                    <li key={name} title={name} style={{ "--c": color }}>
                      <T aria-label={name} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ServicesSection;