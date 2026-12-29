import React from "react";
import { Link } from "react-router";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/Transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";

import "./About.css";

import { ReactLenis, useLenis } from "lenis/react";

const About = () => {
  const lenis = useLenis(({ scroll }) => {});

  return (
    <ReactLenis root>
      <div className="page about">
        <section className="solutions-hero about-hero">
          <div className="solutions-hero-img">
            <ParallaxImage src="/about/hero.jpg" alt="" />
          </div>
          <div className="solutions-hero-header about-hero-header">
            <h1>La casa</h1>
            <div className="stickers">
              <p>Cowork · Taller · Ensayo · Bogotá</p>
            </div>
          </div>
          <div className="about-hero-info">
            <p>Una casa en Bogotá para trabajar acompañado, crear con las manos y ensayar en compañía</p>
          </div>
        </section>
        <section className="about-us">
          <div className="about-us-col">
            <div className="sign-up-card">
              <div className="sign-up-img">
                <ParallaxImage src="/about/sign-up-card.jpg" alt="" />
              </div>
              <div className="sign-up-card-header">
                <h3>
                  Aldea no es un edificio que alquila metros. Es una red de personas que comparten un techo y se encuentran en lo que hacen.
                </h3>
                <p>cada espacio cuenta</p>
              </div>
              <div className="sign-up-cta">
                <button>
                  <Link to="/contact">Escríbenos</Link>
                </button>
              </div>
            </div>
          </div>
          <div className="about-us-col">
            <h3>
              Tres espacios conviven en la misma casa: un cowork para trabajar acompañado, un taller de serigrafía y grabado, y un cuarto de ensayo y producción musical.
            </h3>
            <p>
              La idea que sostiene todo es simple: las personas hacen el lugar. Puedes venir a trabajar y terminar en un taller; llegar a ensayar y conocer a quien va a imprimir el afiche de tu próximo evento. La comunidad crece en esos cruces, dentro y fuera de las paredes.
            </p>

            <div className="about-us-cta">
              <button>
                <Link to="/contact">Hablemos</Link>
              </button>
            </div>
          </div>
        </section>

        <section className="team">
          <div className="team-bg">
            <ParallaxImage src="/about/team-bg.jpg" alt="" />
          </div>
          <div className="team-header">
            <h3>Los espacios de</h3>
            <h1>LA CASA</h1>
            <div className="join-team-card">
              <h3>Conoce cada rincón</h3>
              <p>
                 Trabajar, crear y ensayar: cada espacio tiene su actividad y comparte algo con los demás. Una idea encuentra otra idea.
              </p>

              <div className="join-team-cta">
                <button>
                  <Link to="/solutions">Ver programación</Link>
                </button>
              </div>
            </div>
          </div>
          <div className="team-list">
            <div className="team-list-row">
              <div className="team-player">
                <div className="player-img">
                  <ParallaxImage
                    src="/about/team1.jpg"
                    alt="Manos sacando una estampa de la prensa de grabado"
                    speed={0.1}
                  />
                </div>
                <div className="player-info">
                  <h3>Taller Aldea</h3>
                  <p>Serigrafía y grabado</p>
                </div>
                <div className="player-desc">
                  <p>
                    Serigrafía, grabado e intervenciones artísticas. Un espacio
                    para aprender con las manos, equivocarse y volver a
                    intentarlo. La tinta se queda en los dedos y eso hace parte
                    del proceso.
                  </p>
                </div>
                <div className="player-social">
                  <Link to="/solutions">Ver talleres</Link>
                </div>
              </div>
              <div className="team-player">
                <div className="player-img">
                  <ParallaxImage
                    src="/about/team2.jpg"
                    alt="El cuarto de ensayo de Aldea"
                    speed={0.1}
                  />
                </div>
                <div className="player-info">
                  <h3>Ensayo Aldea</h3>
                  <p>Tornamesas y producción</p>
                </div>
                <div className="player-desc">
                  <p>
                    Tornamesas, consolas DJ y producción electrónica. Un espacio
                    para practicar, grabar y explorar el sonido en compañía.
                    Puedes venir solo a escuchar o llegar con una idea y ver a
                    dónde llega.
                  </p>
                </div>
                <div className="player-social">
                  <Link to="/solutions">Ver sesiones</Link>
                </div>
              </div>
            </div>
            <div className="team-list-row">
              <div className="team-player">
                <div className="player-img">
                  <ParallaxImage
                    src="/about/team3.jpg"
                    alt="Persona trabajando en la mesa del cowork"
                    speed={0.1}
                  />
                </div>
                <div className="player-info">
                  <h3>Aldea Cowork</h3>
                  <p>Mesa compartida</p>
                </div>
                <div className="player-desc">
                  <p>
                    Un lugar para concentrarte, compartir mesa y cruzar ideas con quienes trabajan a tu lado. Llegas con tu portátil y tu proyecto; te llevas conversaciones, contactos y ganas de probar algo del taller o del cuarto de ensayo. Trabajar acompañado cambia el día.
                  </p>
                </div>
                <div className="player-social">
                  <Link to="/contact">Consultar</Link>
                </div>
              </div>
              <div className="team-player">
                <div className="player-img">
                  <ParallaxImage
                    src="/about/team4.jpg"
                    alt="Almuerzo compartido en la mesa de la casa"
                    speed={0.1}
                  />
                </div>
                <div className="player-info">
                  <h3>La comunidad</h3>
                  <p>Quienes hacen la casa</p>
                </div>
                <div className="player-desc">
                  <p>
                    Aldea se construye con quienes trabajan, ensayan, imprimen,
                    enseñan y aprenden aquí. La casa facilita los encuentros; los
                    vínculos siguen en otros lugares y se vuelven proyectos
                    nuevos.
                  </p>
                </div>
                <div className="player-social">
                  <Link to="/contact">Haz parte</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-marquee">
          <div className="marquee_container">
            <div className="marquee">
              <h1>Trabajar en compañía</h1>
              <h1>Imprimir con las manos</h1>
              <h1>Ensayar sin apuro</h1>
              <h1>Una casa abierta</h1>
              <h1>La comunidad hace la Aldea</h1>
              <h1>Tres espacios, un techo</h1>
              <h1>Del taller al escenario</h1>
              <h1>Oficios que se cruzan</h1>
              <h1>Bogotá, Colombia</h1>
            </div>
            <div className="marquee">
              <h1>Trabajar en compañía</h1>
              <h1>Imprimir con las manos</h1>
              <h1>Ensayar sin apuro</h1>
              <h1>Una casa abierta</h1>
              <h1>La comunidad hace la Aldea</h1>
              <h1>Tres espacios, un techo</h1>
              <h1>Del taller al escenario</h1>
              <h1>Oficios que se cruzan</h1>
              <h1>Bogotá, Colombia</h1>
            </div>
          </div>
        </section>

        <section className="services">
          <div className="service-row">
            <div className="service-title">
              <h3>01.</h3>
              <h3>Un techo compartido</h3>
            </div>
            <div className="service-desc">
              <p>Las personas hacen el lugar</p>
              <p>
                La casa pone las mesas, la prensa y las tornamesas. Lo que pasa
                adentro lo deciden quienes llegan con un proyecto entre manos.
                Esa es la diferencia entre alquilar un espacio y hacer parte de
                una comunidad.
              </p>
            </div>
          </div>
          <div className="service-row">
            <div className="service-title">
              <h3>02.</h3>
              <h3>Oficios que se cruzan</h3>
            </div>
            <div className="service-desc">
              <p>El encuentro hace que pasen cosas</p>
              <p>
                Puedes venir a trabajar y encontrar un taller. Llegar a ensayar
                y conocer a quien diseñará tu próximo afiche. La programación
                cultural existe para provocar esos cruces a propósito.
              </p>
            </div>
          </div>
          <div className="service-row">
            <div className="service-title">
              <h3>03.</h3>
              <h3>Tres espacios, una idea</h3>
            </div>
            <div className="service-desc">
              <p>Cowork, taller y ensayo</p>
              <p>
                Aldea Cowork, Taller Aldea y Ensayo Aldea comparten la misma
                casa y la misma idea de comunidad. Cada uno tiene su actividad y
                su ritmo, y los tres se complementan cuando alguien pasa de uno
                al otro.
              </p>
            </div>
          </div>
          <div className="service-row">
            <div className="service-title">
              <h3>04.</h3>
              <h3>La comunidad sigue afuera</h3>
            </div>
            <div className="service-desc">
              <p>Los vínculos no dependen del edificio</p>
              <p>
                Lo que se arma en Aldea no se queda en Aldea. Los proyectos
                salen a la calle, las colaboraciones siguen por fuera y la red de
                personas crece con cada encuentro. La casa es el punto de
                partida, no el límite.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-banner">
          <div className="contact-banner-col">
            <div className="contact-banner-header">
              <h2>
                Aldea, <br />
                una casa abierta.
              </h2>
              <p className="primary">
                Bogotá, Colombia
              </p>
            </div>

            <div className="banner-contact">
              <p className="primary">hola@aldea.co</p>
              <p>Horarios y tarifas por confirmar</p>
            </div>
            <div className="banner-info">
              <p>
                Aldea reúne coworking, taller de serigrafía y grabado, ensayo
                musical y programación cultural. Los horarios, las tarifas y la
                disponibilidad de cada espacio se confirman directamente con el
                equipo.
              </p>
            </div>
          </div>
          <div className="contact-banner-col">
            <div className="contact-banner-img">
              <ParallaxImage
                src="/about/banner.jpg"
                alt="La casa de Aldea"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(About);
