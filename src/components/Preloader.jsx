import { useEffect, useState } from "react";
import "../styles/Preloader.css";

function Preloader({ onFinish }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // A los 3.2 segundos inicia la salida suave
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 3200);

    // A los 3.8 segundos desmonta el preloader
    const finishTimer = setTimeout(() => {
      document.body.style.overflow = "";
      onFinish();
    }, 3800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <div className={`preloader ${fading ? "preloader-exit" : ""}`}>
      <div className="preloader-content">
        <div className="preloader-avatar-wrapper">
          <div className="preloader-glow"></div>
          <div className="preloader-avatar-frame">
            <img
              src="/images/avatar/hola.gif"
              alt="Anthony saludando"
              className="preloader-avatar"
            />
          </div>
        </div>

        <p className="preloader-greeting">Welcome to my world</p>

        <div className="preloader-bar">
          <div className="preloader-progress"></div>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
