import { Briefcase, Calendar } from "lucide-react";
import "../styles/Experience.css";

const experienceData = [
  {
    id: 1,
    role: "Desarrollador Web Frontend (Freelance / Proyectos)",
    company: "Independiente",
    period: "2025 — Actualidad",
    current: true,
    description:
      "Diseño y desarrollo de interfaces web modernas, responsivas y optimizadas con foco en experiencia de usuario y rendimiento.",
    achievements: [
      "Construcción de aplicaciones modulares con React, Vite y arquitectura CSS basada en variables de tema.",
      "Implementación de animaciones fluidas, diseño mobile-first y buenas prácticas de accesibilidad.",
      "Control de versiones con Git/GitHub y despliegues continuos en entornos productivos.",
    ],
    tags: ["React", "JavaScript", "CSS3", "Vite", "Git"],
  },
  {
    id: 2,
    role: "Especialista en Operaciones & Soporte IT",
    company: "Nombre de tu empresa",
    period: "2023 — 2025",
    current: false,
    description:
      "Gestión operativa de infraestructura tecnológica, soporte técnico de nivel 1 y 2, y optimización de flujos de trabajo diarios.",
    achievements: [
      "Reducción de tiempos de respuesta ante incidencias mediante documentación y estandarización de procesos.",
      "Administración de equipos, redes locales, cuentas de usuario y herramientas corporativas.",
      "Coordinación directa con distintas áreas para asegurar continuidad operativa sin interrupciones.",
    ],
    tags: ["Soporte IT", "Operaciones", "Redes", "Resolución de problemas"],
  },
  {
    id: 3,
    role: "Técnico de Soporte IT",
    company: "Nombre de empresa anterior",
    period: "2021 — 2023",
    current: false,
    description:
      "Atención técnica a usuarios finales, diagnóstico de hardware/software y mantenimiento preventivo de sistemas.",
    achievements: [
      "Resolución diaria de tickets de soporte con alto índice de satisfacción de usuarios.",
      "Configuración y puesta en marcha de estaciones de trabajo y periféricos.",
      "Apoyo en migraciones de software y respaldos periódicos de información crítica.",
    ],
    tags: ["Help Desk", "Hardware", "Windows/Linux", "Atención al cliente"],
  },
];

function Experience() {
  return (
    <section id="experiencia" className="experience">
      <div className="experience-container">
        <div className="experience-header">
          <span className="experience-badge">Trayectoria</span>
          <h2 className="experience-title">
            Experiencia <span>Profesional</span>
          </h2>
          <p className="experience-subtitle">
            Mi evolución combinando soporte técnico, operaciones y desarrollo
            web moderno.
          </p>
        </div>

        <div className="timeline">
          {experienceData.map((item) => (
            <article key={item.id} className="timeline-item">
              <div
                className={`timeline-dot ${item.current ? "current" : ""}`}
              ></div>

              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-company">
                      <Briefcase size={15} />
                      <span>{item.company}</span>
                    </p>
                  </div>

                  <span
                    className={`timeline-period ${item.current ? "active" : ""}`}
                  >
                    <Calendar size={14} />
                    {item.period}
                  </span>
                </div>

                <p className="timeline-description">{item.description}</p>

                <ul className="timeline-achievements">
                  {item.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
