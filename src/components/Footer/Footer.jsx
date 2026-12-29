import React from "react";
import { Link } from "react-router";
import ParallaxImage from "../ParallaxImage/ParallaxImage";

import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-bg">
        <ParallaxImage src="/footer/footer.jpg" alt="" />
      </div>

      <div className="footer-nav">
        <div className="footer-nav-link">
          <Link to="/about">La casa</Link>
        </div>
        <div className="footer-nav-link">
          <Link to="/solutions">Programación</Link>
        </div>
        <div className="footer-nav-link">
          <Link to="/updates">Lo que pasa</Link>
        </div>
        <div className="footer-nav-link">
          <Link to="/contact">Contacto</Link>
        </div>
      </div>

      <div className="footer-outro">
        <div className="footer-col">
          <p>¿Quieres conocer la casa?</p>
          <h3>ESCRÍBENOS</h3>
          <p className="primary">
            hola@aldea.co <br />
            INSTAGRAM / WHATSAPP
          </p>
          <p>© 2025 Aldea</p>
        </div>
        <div className="footer-col">
          <p>¿Tienes un proyecto?</p>
          <h3>Trae lo que haces</h3>
          <p className="primary">
            Bogotá, Colombia <br />
            Horarios por confirmar
          </p>
          <p>Diseño y desarrollo por Sigillabs.agency</p>
        </div>
      </div>

      <div className="footer-form">
        <p className="primary">HAZ PARTE DE LA ALDEA</p>
        <p>La comunidad sigue fuera de la casa</p>

        <span>Déjanos tu correo y te contamos de talleres, ensayos y encuentros</span>

        <div className="footer-ws"></div>

        <div className="footer-input">
          <input type="text" placeholder="Nombre" />
        </div>
        <div className="footer-input">
          <input type="text" placeholder="Apellido" />
        </div>
        <div className="footer-input">
          <input type="email" placeholder="Correo" />
        </div>
        <div className="footer-submit">
          <Link to="/">Enviar</Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
