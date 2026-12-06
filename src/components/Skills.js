import React, { useState } from "react";
import { GrMysql } from "react-icons/gr";
import { VscVscode } from "react-icons/vsc";
import { SiLinuxmint, SiMariadb, SiPostgresql } from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
  FaLaravel,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";
import { FaRotate, FaLayerGroup, FaPlug, FaDatabase, FaBolt } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

const groups = [
  {
    id: "frontend",
    items: [
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
      { name: "Bootstrap", Icon: FaBootstrap, color: "#7952B3" },
      { name: "React.js", Icon: FaReact, color: "#2BB5D4" },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "Laravel", Icon: FaLaravel, color: "#E84332" },
      { name: "REST API", Icon: FaPlug, color: "#2FA67A" },
      { name: "SQL", Icon: FaDatabase, color: "#E38C2D" },
      { name: "MySQL", Icon: GrMysql, color: "#00758F" },
      { name: "MariaDB", Icon: SiMariadb, color: "#4F7A8F" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4A90C2" },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "VS Code", Icon: VscVscode, color: "#2F8FDB" },
      { name: "GitHub", Icon: FaGithub, color: "var(--ink)" },
      { name: "Git Bash", Icon: FaGitAlt, color: "#F05032" },
      { name: "Figma", Icon: FaFigma, color: "#A259FF" },
      { name: "Laragon", Icon: FaBolt, color: "#1E9BD7" },
      { name: "Linux Mint", Icon: SiLinuxmint, color: "#5FA52A" },
    ],
  },
  {
    id: "practices",
    items: [
      { name: "Agile", Icon: FaRotate, color: "var(--accent)" },
      { name: "Waterfall", Icon: FaLayerGroup, color: "var(--accent)" },
    ],
  },
];

function Skills() {
  const { t } = useLanguage();
  const s = t.skills;
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? groups : groups.filter((g) => g.id === filter);

  const filters = [
    { id: "all", label: s.all },
    ...groups.map((g) => ({ id: g.id, label: s.groups[g.id].short })),
  ];

  return (
    <section className="section section-alt" id="Skills">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{s.title}</h2>
          <p className="lead">{s.lead}</p>
        </div>

        <div className="skill-filter" role="group" aria-label={s.filterLabel}>
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={filter === id ? "is-active" : ""}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {visible.map(({ id, items }) => (
          <div className="skill-group" key={id}>
            <h3>{s.groups[id].title}</h3>
            <ul className="skill-grid">
              {items.map(({ name, Icon, color }) => (
                <li className="skill" key={name} style={{ "--c": color }}>
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;