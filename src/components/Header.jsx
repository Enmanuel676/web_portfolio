import { featuredProject, projects } from "../data/projects.js";
import { useLanguage } from "../i18n/languageContext.js";
import { scrollToSelector } from "../utils/smoothScroll.js";
import Reveal from "./Reveal.jsx";

const heroProjects = [featuredProject, ...projects];
const heroPositions = ["tl", "tr", "bl", "br"];

function HeroProjectCard({ project, index }) {
  const position = heroPositions[index] ?? "tl";
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={`hero-card hero-card--${position}`}>
      <span className="hero-card-head">
        <span className="hero-card-label">
          {number} / {project.badge} — {project.name}
        </span>
        <span className="hero-card-arrow" aria-hidden="true">
          {position === "bl" ? "←" : "→"}
        </span>
      </span>
      <span className="hero-card-media">
        <img src={project.image} alt={project.imageAlt} loading="eager" />
      </span>
    </article>
  );
}

function Header() {
  // `cvLink` ya viene resuelto al idioma activo: CV en español o en inglés.
  const { t, cvLink } = useLanguage();

  return (
    <section id="home" className="section hero">
      <Reveal variant="rise">
        <div className="hero-layout">
          <div className="hero-center">
            <h1 className="hero-title">
              Enmanuel
              <br />
              Hurtado
            </h1>
            <p className="hero-subhead">{t.header.subhead}</p>
            <p className="hero-intro muted">{t.header.intro}</p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => scrollToSelector("#projects")}
              >
                {t.header.ctaProjects}
              </button>
              <a
                className="btn btn-ghost"
                href={cvLink}
                target="_blank"
                rel="noreferrer"
              >
                {t.header.ctaCv}
              </a>
              <a
                className="btn btn-ghost"
                href="https://github.com/Enmanuel676"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/enmanuel-hurtado-batista"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>

            <p className="hero-note">
              <b>{t.header.note1}</b>
              {t.header.note2}
            </p>
          </div>

          {heroProjects.map((project, index) => (
            <HeroProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Header;
