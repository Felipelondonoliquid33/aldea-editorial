import React from "react";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";

import "./Solutions.css";

import { ReactLenis, useLenis } from "lenis/react";

const Solutions = () => {
  const lenis = useLenis(({ scroll }) => {});

  return (
    <ReactLenis root>
      <div className="page solutions">
        <section className="solutions-hero about-hero">
          <div className="solutions-hero-img">
            <ParallaxImage src="/solutions/hero.jpg" alt="" />
          </div>
          <div className="solutions-hero-header about-hero-header">
            <h1>Programación</h1>
            <div className="stickers">
              <p>Cowork · Taller · Ensayo · Bogotá</p>
            </div>
          </div>
          <div className="solutions-hero-info">
            <p className="primary">Talleres abiertos</p>
            <p className="primary">Sesiones de ensayo</p>
            <p className="primary">Encuentros y charlas</p>
            <p className="primary">Intervenciones</p>
          </div>
        </section>

        <section className="contact-banner">
          <div className="contact-banner-col">
            <div className="contact-banner-header">
              <h2>
                Lo que pasa <br />
                en la casa
              </h2>
              <p className="primary">
                La programación conecta los espacios de Aldea.
              </p>
            </div>

            <div className="banner-contact">
              <p className="primary">hola@aldea.co</p>
              <p>Agenda por anunciar</p>
            </div>
            <div className="banner-info">
              <p>
                Un taller de serigrafía puede terminar en la portada de un
                disco. Una sesión de ensayo puede necesitar un afiche. La
                programación existe para que esos cruces pasen a propósito y no
                por casualidad.
              </p>
            </div>
          </div>
          <div className="contact-banner-col">
            <div className="contact-banner-img">
              <ParallaxImage
                src="/solutions/banner.jpg"
                alt="Los caballetes del taller"
              />
            </div>
          </div>
        </section>

        <section className="features">
          <div className="features-header">
            <div className="features-col">
              <img
                src="/solutions/text-bg.png"
                alt=""
              />
              <h3>
                Talleres <br /> abiertos
              </h3>
            </div>
            <div className="features-col">
              <img src="/solutions/text-bg.png" alt="" />
              <h3>
                Sesiones de <br />
                ensayo
              </h3>
            </div>
          </div>
          <div className="features-copy">
            <div className="features-col feature-title">
              <p>01.</p>
              <p>Talleres y procesos abiertos</p>
            </div>
            <div className="features-col feature-copy">
              <p>
                Serigrafía, grabado e intervenciones artísticas. Espacios para
                aprender con las manos, sin experiencia previa y sin miedo a
                mancharse. Cada taller es una excusa para conocer a alguien más.
              </p>
            </div>
          </div>
          <div className="features-copy">
            <div className="features-col feature-title">
              <p>02.</p>
              <p>Ensayos y encuentros musicales</p>
            </div>
            <div className="features-col feature-copy">
              <p>
                Sesiones de ensayo abiertas y producción electrónica. Un espacio
                para practicar, grabar y explorar el sonido en compañía, con
                tornamesas, consolas y equipo para producir.
              </p>
            </div>
          </div>
          <div className="features-copy">
            <div className="features-col feature-title">
              <p>03.</p>
              <p>Intervenciones y colaboraciones</p>
            </div>
            <div className="features-col feature-copy">
              <p>
                La casa se abre a proyectos de otros: murales, instalaciones,
                publicaciones y colaboraciones con colectivos de la ciudad. Si
                tienes una idea, este es el espacio para proponerla.
              </p>
            </div>
          </div>
          <div className="features-copy">
            <div className="features-col feature-title">
              <p>04.</p>
              <p>Charlas y encuentros</p>
            </div>
            <div className="features-col feature-copy">
              <p>
                Conversaciones sobre oficio, música, arte y ciudad. Encuentros
                para compartir lo que se está haciendo adentro con quienes están
                afuera, y para que la comunidad siga creciendo.
              </p>
            </div>
          </div>
          <div className="features-copy">
            <div className="features-col feature-title">
              <p>05.</p>
              <p>Agenda abierta</p>
            </div>
            <div className="features-col feature-copy">
              <p>
                Las fechas se publican y se actualizan aquí. Mientras tanto,
                escríbenos si quieres proponer una actividad, participar de un
                taller o saber qué viene.
              </p>
            </div>
          </div>
        </section>

        <section className="solutions-callout">
          <div className="callout-bg">
            <ParallaxImage
              src="/solutions/callout-bg.jpg"
              alt="El sound system de Aldea"
            />
          </div>

          <div className="callout-copy">
            <h2>
              Un techo, <br /> tres oficios <br /> y una red
            </h2>
            <p>
              La programación de Aldea nace de los cruces entre espacios. Un
              taller de serigrafía y una sesión de ensayo pueden compartir
              público, materiales y preguntas. Eso es lo que buscamos provocar.
            </p>
            <br />
            <p>
              La casa abre sus puertas a talleres, ensayos abiertos, charlas e
              intervenciones. Si haces algo y quieres compartirlo, aquí hay un
              lugar y una comunidad dispuesta a escuchar.
            </p>
          </div>
        </section>

        <section className="rights">
          <h1>Participa</h1>
          <h3>Tres formas de entrar</h3>

          <p className="tagline">La casa está abierta a quien traiga algo que hacer.</p>
          <p>
            Puedes venir a un taller, proponer una actividad o traer tu propio
            proyecto. No hace falta experiencia previa ni pertenecer a nada: la
            comunidad se arma con quienes llegan.
          </p>
        </section>

        <section className="rights-list">
          <div className="right">
            <div className="right-index">
              <p>(01)</p>
            </div>
            <div className="right-title">
              <h3>Ven a un taller</h3>
            </div>
            <div className="right-desc">
              <div className="right-desc-line">
                <p>Aprende serigrafía</p>
              </div>
              <div className="right-desc-line">
                <p>Prueba el grabado</p>
              </div>
              <div className="right-desc-line">
                <p>Manchate las manos</p>
              </div>
            </div>
          </div>
          <div className="right">
            <div className="right-index">
              <p>(02)</p>
            </div>
            <div className="right-title">
              <h3>Ensaya o produce</h3>
            </div>
            <div className="right-desc">
              <div className="right-desc-line">
                <p>Reserva una sesión</p>
              </div>
              <div className="right-desc-line">
                <p>Graba tu mezcla</p>
              </div>
              <div className="right-desc-line">
                <p>Comparte el equipo</p>
              </div>
            </div>
          </div>
          <div className="right">
            <div className="right-index">
              <p>(03)</p>
            </div>
            <div className="right-title">
              <h3>Propón algo</h3>
            </div>
            <div className="right-desc">
              <div className="right-desc-line">
                <p>Trae tu proyecto</p>
              </div>
              <div className="right-desc-line">
                <p>Ocupa la casa</p>
              </div>
              <div className="right-desc-line">
                <p>Haz comunidad</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-banner">
          <div className="contact-banner-col">
            <div className="contact-banner-header">
              <h2>
                Nos vemos <br />
                en la casa
              </h2>
              <p className="primary">
                Escríbenos y te contamos qué viene.
              </p>
            </div>

            <div className="banner-contact">
              <p className="primary">hola@aldea.co</p>
              <p>Bogotá, Colombia</p>
            </div>
            <div className="banner-info">
              <p>
                Las fechas, los cupos y las condiciones de cada actividad se
                confirman directamente con el equipo de Aldea. Escríbenos si
                quieres proponer un taller, participar de un ensayo abierto o
                saber qué sigue en la programación.
              </p>
            </div>
          </div>
          <div className="contact-banner-col">
            <div className="contact-banner-img">
              <ParallaxImage
                src="/solutions/banner2.jpg"
                alt="El cuarto de ensayo de Aldea"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Solutions);
