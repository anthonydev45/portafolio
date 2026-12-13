import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container">
        <a href="#inicio" className="navbar-logo">
          Anthony<span>.dev</span>
        </a>

        <ul className="navbar-links">
          <li>
            <a href="#inicio">Inicio</a>
          </li>
          <li>
            <a href="#sobre-mi">Sobre mí</a>
          </li>
          <li>
            <a href="#proyectos">Proyectos</a>
          </li>
          <li>
            <a href="#contacto">Contacto</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
