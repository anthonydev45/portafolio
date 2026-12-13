import "../styles/Hero.css";

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-container">
        <span className="hero-badge">
          Disponible para proyectos freelance y remotos
        </span>

        <h1 className="hero-title">
          Hola, soy <span>Anthony España</span>.<br />
          Ingeniero en Informática &amp; Desarrollador Web.
        </h1>

        <p className="hero-description">
          Construyo aplicaciones web modernas, rápidas y funcionales con React y
          JavaScript. Combino el desarrollo frontend con experiencia real en
          soporte técnico, operaciones e infraestructura para crear soluciones
          sólidas de principio a fin.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="btn-primary">
            Ver mis proyectos
          </a>
          <a href="#contacto" className="btn-secondary">
            Hablemos
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
