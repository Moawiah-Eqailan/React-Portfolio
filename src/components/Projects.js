import React, { useEffect, useState } from "react";
import { GrMysql } from "react-icons/gr";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
  FaLaravel,
  FaReact,
  FaPlay,
  FaGithub,
  FaXmark,
  FaFolderOpen,
} from "react-icons/fa6";
import GamiFytech from "../assets/images/GamiFytech.png";
import GoMovies from "../assets/images/GoMovies.png";
import MovieMaze from "../assets/images/MovieMaze.png";
import { useLanguage } from "../context/LanguageContext";

const SHOW_VIDEOS = false;

const SHOW_IMAGES = false;

const projects = [
  {
    id: "gomovies",
    image: GoMovies,
    repo: "https://github.com/Moawiah-Eqailan/Movies-Project-React-LarvelApi/tree/main",
    video: "https://drive.google.com/file/d/1q2s8vRgR2aoVECPQy8ClU8eJnM1r37NZf/preview",
    tech: [
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
      { name: "React", Icon: FaReact, color: "#2BB5D4" },
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "Laravel", Icon: FaLaravel, color: "#E84332" },
      { name: "MySQL", Icon: GrMysql, color: "#00758F" },
    ],
  },
  {
    id: "gamifytech",
    image: GamiFytech,
    repo: "https://github.com/Moawiah-Eqailan/GamifyTech",
    video: "https://drive.google.com/file/d/1waXXNcHEIgm7UJk-jz4HhTAGXuF5QAtm/preview",
    tech: [
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "MySQL", Icon: GrMysql, color: "#00758F" },
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
    ],
  },
  {
    id: "moviemaze",
    image: MovieMaze,
    repo: "https://github.com/Moawiah-Eqailan/Movies-Web-App",
    video: "https://drive.google.com/file/d/1VmCGD3FHWbIELZ5j97AXKOHT4gDPXjdt/preview",
    tech: [
      { name: "HTML5", Icon: FaHtml5, color: "#E8512F" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#3A7BF4" },
      { name: "JavaScript", Icon: FaJs, color: "#E8B400" },
    ],
  },
];

function Projects() {
  const { t } = useLanguage();
  const pt = t.projects;
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  const activeTitle = active ? pt.items[active.id].title : "";

  return (
    <section className="section section-alt" id="Projects">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{pt.title}</h2>
          <p className="lead">{SHOW_VIDEOS ? pt.leadWithVideos : pt.leadSourceOnly}</p>
        </div>

        <div className={`projects${SHOW_IMAGES ? "" : " no-media"}`}>
          {projects.map((p) => {
            const { title, note, text } = pt.items[p.id];
            return (
              <article className="project" key={p.id}>
                {SHOW_IMAGES && (SHOW_VIDEOS ? (
                  <button
                    type="button"
                    className="project-media"
                    onClick={() => setActive(p)}
                    aria-label={pt.watchAria(title)}
                  >
                    <img src={p.image} alt={pt.screenshotAlt(title)} loading="lazy" />
                    <span className="play" aria-hidden="true">
                      <FaPlay />
                    </span>
                  </button>
                ) : (
                  <div className="project-media is-static">
                    <img src={p.image} alt={pt.screenshotAlt(title)} loading="lazy" />
                  </div>
                ))}

                <div className="project-info">
                  {!SHOW_IMAGES && (
                    <span className="project-folder" aria-hidden="true">
                      <FaFolderOpen />
                    </span>
                  )}
                  <h3>{title}</h3>
                  {note && <p className="project-note">{note}</p>}
                  <p>{text}</p>
                  <ul className="tech-row" aria-label={pt.techLabel(title)}>
                    {p.tech.map(({ name, Icon, color }) => (
                      <li key={name} title={name} style={{ "--c": color }}>
                        <Icon aria-label={name} />
                      </li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    {SHOW_VIDEOS && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setActive(p)}
                      >
                        <FaPlay aria-hidden="true" /> {pt.watchDemo}
                      </button>
                    )}
                    <a
                      className={`btn btn-sm ${SHOW_VIDEOS ? "btn-ghost" : "btn-primary"}`}
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub aria-hidden="true" /> {pt.sourceCode}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {SHOW_VIDEOS && active && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={pt.dialogLabel(activeTitle)}
          onClick={(e) => e.target === e.currentTarget && setActive(null)}
        >
          <div className="modal-box">
            <button
              type="button"
              className="modal-close"
              onClick={() => setActive(null)}
              aria-label={pt.closeVideo}
              autoFocus
            >
              <FaXmark />
            </button>
            <div className="video-frame">
              <iframe
                src={active.video}
                allow="autoplay; fullscreen"
                allowFullScreen
                title={pt.iframeTitle(activeTitle)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;