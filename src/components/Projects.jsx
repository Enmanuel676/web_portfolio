import { useCallback, useState } from "react";
import { featuredProject, projects } from "../data/projects.js";
import { useLanguage } from "../i18n/languageContext.js";
import ProjectModal from "./ProjectModal.jsx";
import Reveal from "./Reveal.jsx";

function ProjectCard({ project, featured, lang, labels, onOpen }) {
  return (
    <article className={featured ? "card project-card project-featured" : "card project-card"}>
      {project.image && (
        <div className={featured ? "project-media project-media-featured" : "project-media"}>
          <img src={project.image} alt={project.imageAlt} />
          <span className={featured ? "badge badge-featured" : "badge"}>{project.badge}</span>
          {project.siteUnavailable && (
            <span className="project-status-ribbon">{labels.siteUnavailable}</span>
          )}
        </div>
      )}
      <div className={featured ? "project-body project-body-featured" : "project-body"}>
        <div className={featured ? "project-name project-name-featured" : "project-name"}>
          {project.name}
        </div>
        <div className="project-actions">
          {!project.siteUnavailable && (
            <a
              className="btn btn-ghost project-btn"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              {project.text[lang].linkLabel}
            </a>
          )}
          <button
            className="btn btn-ghost btn-icon"
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`${labels.detailsAria} ${project.name}`}
          >
            !
          </button>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [openProject, setOpenProject] = useState(null);
  const closeModal = useCallback(() => setOpenProject(null), []);
  const { lang, t } = useLanguage();

  return (
    <section id="projects" className="section section-gap">
      <header className="section-header">
        <div className="section-title-row">
          <span className="tag">{t.projects.tag}</span>
          <span className="line"></span>
        </div>
        <h2 className="h2">{t.projects.title}</h2>
        <p className="text muted">{t.projects.subtitle}</p>
      </header>

      <Reveal variant="zoom">
        <ProjectCard
          project={featuredProject}
          featured
          lang={lang}
          labels={t.projects}
          onOpen={setOpenProject}
        />

        <div className="projects-grid projects-grid-rest">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              labels={t.projects}
              onOpen={setOpenProject}
            />
          ))}
        </div>
      </Reveal>

      <ProjectModal project={openProject} onClose={closeModal} />
    </section>
  );
}

export default Projects;
