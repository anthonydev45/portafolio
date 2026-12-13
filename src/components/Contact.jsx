import "../styles/Contact.css";

function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="contact-container">
        <h2 className="section-title">
          ¿Trabajamos <span>juntos</span>?
        </h2>
        <p className="contact-text">
          Si tienes un proyecto web en mente, necesitas soporte técnico
          especializado o quieres conversar sobre oportunidades laborales o
          freelance, escríbeme directamente por cualquiera de estos canales:
        </p>

        <div className="contact-cards">
          <a
            href="https://wa.me/584242235990"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-label">WhatsApp</span>
            <span className="contact-value">Enviar mensaje directo →</span>
          </a>

          <a href="mailto:anthonydev45@gmail.com" className="contact-card">
            <span className="contact-label">Correo electrónico</span>
            <span className="contact-value">anthonydev45@gmail.com</span>
          </a>

          <a
            href="https://github.com/anthonydev4514"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-label">GitHub</span>
            <span className="contact-value">@anthonydev4514</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
