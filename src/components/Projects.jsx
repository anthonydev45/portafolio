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
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Código en GitHub →
                </a>

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target={
                      project.demoUrl.startsWith("http") ? "_blank" : "_self"
                    }
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Ver demo →
                  </a>
                ) : (
                  <span className="project-link disabled">Demo en proceso</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
