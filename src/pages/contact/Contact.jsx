import React from "react";
import { Link } from "react-router";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";

import "./Contact.css";

import { ReactLenis, useLenis } from "lenis/react";

const Contact = () => {
  const lenis = useLenis(({ scroll }) => {});

  return (
    <ReactLenis root>
      <div className="page contact">
        <section className="contact-hero">
          <div className="contact-hero-img">
            <ParallaxImage src="/contact/hero.jpg" alt="" />
          </div>

          <div className="contact-hero-header">
            <h1>CONTACTO</h1>
            <div className="stickers">
              <p>Cowork · Taller · Ensayo · Bogotá</p>
            </div>
          </div>

          <div className="contact-form">
            <div className="form-col">
              <div className="form-header">
                <p className="primary">
                  TRAE TU PROYECTO. LA CASA ESTÁ ABIERTA.
                </p>
                <p>Hablemos de lo que quieres hacer</p>

                <button>
                  <Link to="/contact">Escríbenos</Link>
                </button>
              </div>
              <div className="form-details">
                <div className="join-our-team">
                  <p className="primary">HAZ PARTE DE LA ALDEA</p>
                  <p>
                  ¿Tienes una idea, un taller o un proyecto? Cuéntanos.
                  </p>
                </div>
                <div className="divider"></div>
                <div className="careers-cta">
                  <p className="primary">
                    <Link to="/solutions">VER LA PROGRAMACIÓN</Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="form-col">
              <div className="form">
                <div className="form-row">
                  <div className="form-item">
                    <input type="text" placeholder="Nombre" />
                  </div>
                  <div className="form-item">
                    <input type="text" placeholder="Apellido" />
                  </div>
                </div>
                <div className="form-item">
                  <input type="email" placeholder="Correo" />
                </div>
                <div className="form-item">
                  <input type="text" placeholder="¿A qué te dedicas?" />
                </div>
                <div className="form-item">
                  <input type="text" placeholder="¿Qué espacio te interesa?" />
                </div>
                <div className="form-item">
                  <textarea
                    name=""
                    id=""
                    rows={8}
                    placeholder="Cuéntanos qué te gustaría hacer en Aldea"
                  ></textarea>
                </div>
                <div className="submit-btn">
                  <p className="primary">
                    <Link to="/contact">Enviar</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-banner">
          <div className="contact-banner-col">
            <div className="contact-banner-header">
              <h2>
                LA ALDEA <br />
                TE ESTÁ ESPERANDO
              </h2>
              <p className="primary">
                Conectemos
              </p>
            </div>

            <div className="banner-contact">
              <p className="primary">hola@aldea.co</p>
              <p>Bogotá, Colombia</p>
            </div>
            <div className="banner-info">
              <p>
                Cowork en mesa compartida, taller de serigrafía y grabado, ensayo musical y programación cultural. Escríbenos y coordinamos una visita para
                que conozcas la casa.
              </p>
            </div>
          </div>
          <div className="contact-banner-col">
            <div className="contact-banner-img">
              <ParallaxImage
                src="/contact/banner.jpg"
                alt="El cowork de Aldea"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Contact);
