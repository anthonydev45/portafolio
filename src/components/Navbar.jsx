import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { Sun, Moon } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    // Si el navegador no soporta View Transitions, cambia con transición CSS normal
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // Coordenadas exactas del centro del botón switch
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Radio necesario para cubrir hasta la esquina más lejana de la pantalla
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        document.documentElement.setAttribute("data-theme", nextTheme);
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 800,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <a href="#inicio" className="navbar-logo" onClick={handleLinkClick}>
          Anthony<span>.dev</span>
        </a>

        <div className="navbar-right">
          <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
            <li>
              <a href="#inicio" onClick={handleLinkClick}>
                Inicio
              </a>
            </li>
            <li>
              <a href="#sobre-mi" onClick={handleLinkClick}>
                Sobre mí
              </a>
            </li>
            <li>
              <a href="#experiencia" onClick={handleLinkClick}>
                Experiencia
              </a>
            </li>
            <li>
              <a href="#proyectos" onClick={handleLinkClick}>
                Proyectos
              </a>
            </li>
            <li>
              <a href="#contacto" onClick={handleLinkClick}>
                Contacto
              </a>
            </li>
          </ul>

          <button
            type="button"
            role="switch"
            aria-checked={theme === "light"}
            className={`theme-switch ${theme === "light" ? "light" : ""}`}
            onClick={toggleTheme}
            aria-label="Cambiar tema de color"
            title={
              theme === "dark"
                ? "Cambiar a modo claro"
                : "Cambiar a modo oscuro"
            }
          >
            <span className="switch-thumb">
              {theme === "dark" ? <Moon size={13} /> : <Sun size={13} />}
            </span>
          </button>

          <button
            type="button"
            className={`navbar-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
