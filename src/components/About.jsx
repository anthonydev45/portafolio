import "../styles/About.css";

const skillCategories = [
  {
    title: "Frontend & Diseño Web",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React",
      "Vite",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    title: "Backend & Bases de Datos",
    skills: ["PHP", "Yii2 Framework", "SQL / MySQL", "APIs REST"],
  },
  {
    title: "Herramientas, Soporte & Flujo",
    skills: [
      "Git & GitHub",
      "Jira",
      "Diagnóstico de Hardware/Software",
      "Redes & Infraestructura",
    ],
  },
];

function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="about-container">
        <h2 className="section-title">
          Sobre <span>mí</span>
        </h2>
        <p className="section-subtitle">
          Perfil técnico, experiencia y herramientas con las que trabajo.
        </p>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Soy <strong>Ingeniero en Informática</strong> (Universidad
              Alejandro Humboldt) con experiencia tanto en{" "}
              <strong>desarrollo web</strong> como en{" "}
              <strong>soporte técnico y operaciones de sistemas</strong> en
              entornos reales de alta demanda.
            </p>
            <p>
              He trabajado manteniendo y desarrollando plataformas web
              corporativas, sistemas de facturación electrónica y flujos
              operativos, además de diagnosticar y replicar incidencias críticas
              en aplicaciones móviles y web de uso masivo.
            </p>
            <p>
              Actualmente enfoco mi desarrollo en construir aplicaciones web
              modernas, modulares y escalables con{" "}
              <strong>React y JavaScript</strong>, cuidando tanto la experiencia
              del usuario como la limpieza del código.
            </p>
          </div>

          <div className="skills-grid">
            {skillCategories.map((category) => (
              <div key={category.title} className="skill-card">
                <h3>{category.title}</h3>
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
