import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {currentYear} <span>Anthony España</span>. Desarrollado con React
        &amp; Vite.
      </p>
    </footer>
  );
}

export default Footer;
