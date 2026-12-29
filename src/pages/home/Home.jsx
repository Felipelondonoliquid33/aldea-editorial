import React, { useEffect } from "react";
import { Link } from "react-router";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";
import MusicPlayer from "../../components/MusicPlayer/MusicPlayer";
import { DESTACADOS, formatearFecha } from "../../data/articulos";

import "./Home.css";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";

const Home = () => {
  const lenis = useLenis(({ scroll }) => {});

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
      trigger: ".mix-tape",
      start: "top bottom",
      end: "bottom bottom",
      onUpdate: (self) => {
        gsap.set(".strip", {
          x: self.progress * 300,
        });
      },
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <ReactLenis root>
      <div className="page home">
        <section className="hero">
          <div className="hero-img">
            <ParallaxImage src="/home/hero.jpg" alt="" />
          </div>

          <div className="hero-header">
            <h1>
              Aldea <br /> Cultural
            </h1>
            <p>Una casa para crear, en comunidad. Cowork, música y talleres.</p>
            <div className="stickers">
              <p>Cowork · Taller · Ensayo · Bogotá</p>
            </div>
            <button>
              <Link to="/contact">Escríbenos</Link>
            </button>
          </div>

          <div className="news-article">
            <div className="news-article-title">
              <p className="primary">
                Abierta la convocatoria de talleres
              </p>
            </div>
            <div className="news-article-info">
              <p>Próximamente</p>
              <p>Programación</p>
            </div>
          </div>
        </section>

        <section className="site-intro">
          <div className="intro-col">
            <p className="primary">UNA CASA, MUCHAS FORMAS DE ENCONTRARNOS.</p>
            <p>Escucha lo que se hace aquí</p>

            <MusicPlayer />
          </div>
          <div className="intro-col">
            <p>en el centro de Bogotá hay una casa que no cierra...</p>
            <h2>
              La comunidad <br /> hace la Aldea
            </h2>
            <h3>Trabajar, imprimir, ensayar y encontrarse bajo el mismo techo.</h3>
            <p>
              Tres espacios que se conectan, con una misma idea: hacer comunidad. En Aldea Cowork trabajas en la mesa compartida, al lado de gente con otros proyectos y oficios. Subes la cabeza del portátil y hay alguien imprimiendo en el taller; bajas y suena un ensayo.
            </p>
            <div className="intro-img">
              <div className="intro-img-wrapper">
                <ParallaxImage src="/home/site-intro.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="cover">
          <div className="cover-img">
            <ParallaxImage src="/home/cover.jpg" alt="" />
          </div>

          <div className="cover-copy">
            <h3>Aldea Cowork</h3>
            <h2>Trabajar en compañía</h2>
            <p>
              Un lugar para concentrarte, compartir mesa y cruzar ideas con quienes trabajan a tu lado. Cada quien con su proyecto, sin puertas cerradas.
            </p>
            <br />
            <br />
            <p>
              El cowork es la puerta de entrada a la casa: llegas a trabajar y terminas conociendo a quien puede diseñar tu afiche, grabar tu sonido o sumarse a tu próxima idea. Las personas hacen la Aldea.
            </p>

            <div className="cover-cta">
              <button>
                <Link to="/about">Conoce los espacios</Link>
              </button>
            </div>
          </div>
        </section>

        <section className="mix-tape">
          <p className="primary">Lo que suena en la casa</p>
          <p>Una mezcla de lo que se hace aquí</p>

          <h1>
            Del taller <br />
            al escenario
          </h1>

          <div className="tape">
            <div className="strip">
              <img src="/home/strip.png" alt="" />
            </div>
            <div className="tape-img">
              <img src="/home/tape.png" alt="" />
            </div>
          </div>

          <div className="tape-info">
            <p>
              En Aldea el taller y el ensayo se tocan. Alguien imprime el afiche de un evento que otra persona está mezclando en el cuarto de al lado.
            </p>
            <br />
            <br />
            <p>
              Esa cercanía es el punto. Un taller de serigrafía puede terminar en una portada de disco; una sesión de ensayo puede necesitar un afiche. La programación cultural conecta los espacios y saca lo que se hace adentro hacia afuera.
            </p>

            <div className="sticker">
              <p>Trabajar · Crear · Ensayar</p>
            </div>
          </div>
        </section>

        <section className="latest-updates">
          <h1>Lo que pasa en la Aldea</h1>
          <p className="lp-tagline">
            talleres, ensayos abiertos, encuentros e intervenciones. La programación conecta los espacios de la casa.
          </p>

          <div className="updates-page-link">
            <Link to="/updates">ver toda la programación</Link>
          </div>

          <div className="articles-row">
            {DESTACADOS.map((articulo) => (
              <article className="article" key={articulo.slug}>
                <div className="article-img">
                  <ParallaxImage src={articulo.imagen} alt={articulo.titulo} speed={0.1} />
                </div>
                <div className="article-title">
                  <h3>{articulo.titulo}</h3>
                </div>
                <div className="article-link">
                  <p className="primary">
                    <Link to={`/updates/${articulo.slug}`}>Leer más</Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Home);
