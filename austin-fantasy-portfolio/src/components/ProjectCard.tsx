import { ExternalLink, Github } from "lucide-react";
import { FaSteam } from "react-icons/fa";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={`project-card ${project.accentClass}`}>
      <div className="project-card__image-wrap">
        <img
          className="project-card__image"
          src={project.image}
          loading="lazy"
          alt={project.imageAlt}
        />
        <span className="project-card__category">{project.category}</span>
      </div>

      <div className="project-card__content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

       <div className="project-card__links">
          {project.readmeUrl && <a href={project.readmeUrl} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" />
            Source code
          </a>}

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={18} aria-hidden="true" />
              Live project
            </a>
          )}

          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              <FaSteam size={18} aria-hidden="true" />
              View on Steam
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
