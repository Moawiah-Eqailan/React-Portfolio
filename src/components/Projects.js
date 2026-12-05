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

const SHOW_VIDEOS = false;

const SHOW_IMAGES = false;

const projects = [
  {
    title: "Go Movies",
    image: GoMovies,
    text: "A movie streaming website with dynamic content, movie categories, detailed movie pages and easy navigation. I worked on the front end, database integration and performance optimization.",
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
    title: "Gamify Tech",
    note: "Team of five",
    image: GamiFytech,
    text: "A dynamic, responsive gaming accessories store. I worked on the front end, database integration and performance optimization to meet gamers' needs.",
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
    title: "Movie Maze",
    note: "Led a team of five as Scrum Master",
    image: MovieMaze,
    text: "A movie website with a dynamic, responsive interface and real-time movie data from a custom API. I managed project progress and team collaboration.",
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

  return (
    <section className="section section-alt" id="Projects">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Projects</h2>
          <p className="lead">
            {SHOW_VIDEOS
              ? "A few things I've built. Watch the demo or read the code."
              : "A few things I've built. Open the source code to see how they work."}
          </p>
        </div>

        <div className={`projects${SHOW_IMAGES ? "" : " no-media"}`}>
          {projects.map((p) => (
            <article className="project" key={p.title}>
              {SHOW_IMAGES && (SHOW_VIDEOS ? (
                <button
                  type="button"
                  className="project-media"
                  onClick={() => setActive(p)}
                  aria-label={`Watch the ${p.title} demo`}
                >
                  <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                  <span className="play" aria-hidden="true">
                    <FaPlay />
                  </span>
                </button>
              ) : (
                <div className="project-media is-static">
                  <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                </div>
              ))}

              <div className="project-info">
                {!SHOW_IMAGES && (
                  <span className="project-folder" aria-hidden="true">
                    <FaFolderOpen />
                  </span>
                )}
                <h3>{p.title}</h3>
                {p.note && <p className="project-note">{p.note}</p>}
                <p>{p.text}</p>
                <ul className="tech-row" aria-label={`${p.title} technologies`}>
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
                      <FaPlay aria-hidden="true" /> Watch demo
                    </button>
                  )}
                  <a
                    className={`btn btn-sm ${SHOW_VIDEOS ? "btn-ghost" : "btn-primary"}`}
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub aria-hidden="true" /> Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {SHOW_VIDEOS && active && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} demo video`}
          onClick={(e) => e.target === e.currentTarget && setActive(null)}
        >
          <div className="modal-box">
            <button
              type="button"
              className="modal-close"
              onClick={() => setActive(null)}
              aria-label="Close video"
              autoFocus
            >
              <FaXmark />
            </button>
            <div className="video-frame">
              <iframe
                src={active.video}
                allow="autoplay; fullscreen"
                allowFullScreen
                title={`${active.title} demo`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;