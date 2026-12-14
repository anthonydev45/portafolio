import { ExternalLink, Code2, Lock, Clock } from "lucide-react";
import { projectsData } from "../data/projects";
import "../styles/Projects.css";

function Projects() {
  return (
    <section id="proyectos" className="projects">
      <div className="projects-container">
        <h2 className="section-title">
          Mis <span>Proyectos</span>
        </h2>
        <p className="section-subtitle">
          Aplicaciones y desarrollos en los que trabajo y sigo construyendo.
        </p>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-image-wrapper">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Vista previa de ${project.title}`}
                    className="project-image"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    Vista previa próximamente
                  </div>
                )}
              </div>

              <div className="project-content">
                <div>
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target={
                        project.demoUrl.startsWith("http") ? "_blank" : "_self"
                      }
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={16} />
                      <span>Ver demo</span>
                    </a>
                  ) : (
                    <span className="project-link disabled">
                      <Clock size={15} />
                      <span>Demo en proceso</span>
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Code2 size={16} />
                      <span>Código</span>
                    </a>
                  ) : (
                    <span className="project-link disabled">
                      <Lock size={15} />
                      <span>Código privado</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
