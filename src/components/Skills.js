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

const groups = [
  {
    title: "Frontend",
    short: "Frontend",
    items: [
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
      { name: "Bootstrap", Icon: FaBootstrap, color: "#7952B3" },
      { name: "React.js", Icon: FaReact, color: "#2BB5D4" },
    ],
  },
  {
    title: "Backend and database",
    short: "Backend",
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
    title: "Tools and environment",
    short: "Tools",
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
    title: "Development practices",
    short: "Practices",
    items: [
      { name: "Agile", Icon: FaRotate, color: "var(--accent)" },
      { name: "Waterfall", Icon: FaLayerGroup, color: "var(--accent)" },
    ],
  },
];

function Skills() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? groups : groups.filter((g) => g.short === filter);

  return (
    <section className="section section-alt" id="Skills">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Skills</h2>
          <p className="lead">The tools and methods I use every day.</p>
        </div>

        <div className="skill-filter" role="group" aria-label="Filter skills">
          {["All", ...groups.map((g) => g.short)].map((name) => (
            <button
              key={name}
              type="button"
              className={filter === name ? "is-active" : ""}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        {visible.map(({ title, items }) => (
          <div className="skill-group" key={title}>
            <h3>{title}</h3>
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