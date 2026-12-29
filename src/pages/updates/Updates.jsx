import React from "react";
import { Link } from "react-router";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/Transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";
import { ARTICULOS, formatearFecha } from "../../data/articulos";

import "./Updates.css";

import { ReactLenis, useLenis } from "lenis/react";

const Updates = () => {
  const lenis = useLenis(({ scroll }) => {});

  // Los artículos salen de content/articulos/*.md. Para publicar uno nuevo no se
  // toca este archivo: se crea el .md desde /admin y aparece aquí solo.
  // Se agrupan de a dos porque el CSS de .articles-row es una fila de dos columnas.
  const filas = [];
  for (let i = 0; i < ARTICULOS.length; i += 2) {
    filas.push(ARTICULOS.slice(i, i + 2));
  }

  return (
    <ReactLenis root>
      <div className="page updates">
        <section className="updates-hero">
          <h1>Lo que pasa</h1>
        </section>

        <section className="articles">
          {filas.map((fila, indiceFila) => (
            <div className="articles-row" key={indiceFila}>
              {fila.map((articulo) => (
                <article className="article" key={articulo.slug}>
                  <div className="article-img">
                    <ParallaxImage
                      src={articulo.imagen}
                      alt={articulo.titulo}
                      speed={0.1}
                    />
                    <div className="article-date">
                      <p>
                        {articulo.categoria} &nbsp; {formatearFecha(articulo.fecha)}
                      </p>
                    </div>
                  </div>
                  <div className="article-title">
                    <h3>{articulo.titulo}</h3>
                  </div>
                  {articulo.resumen && (
                    <p className="article-resumen">{articulo.resumen}</p>
                  )}
                  <div className="article-link">
                    <p className="primary">
                      <Link to={`/updates/${articulo.slug}`}>Leer más</Link>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ))}

          {ARTICULOS.length === 0 && (
            <p className="articles-vacio">
              Todavía no hay artículos publicados. La programación se anuncia pronto.
            </p>
          )}
        </section>

        <section className="contact-banner">
          <div className="contact-banner-col">
            <div className="contact-banner-header">
              <h2>
                Nos vemos <br />
                en la casa
              </h2>
              <p className="primary">Escríbenos y te contamos qué viene.</p>
            </div>

            <div className="banner-contact">
              <p className="primary">hola@aldea.co</p>
              <p>Bogotá, Colombia</p>
            </div>
            <div className="banner-info">
              <p>
                Las fechas, los cupos y las condiciones de cada actividad se
                confirman directamente con el equipo de Aldea. La agenda se
                actualiza aquí a medida que se cierran las programaciones.
              </p>
            </div>
          </div>
          <div className="contact-banner-col">
            <div className="contact-banner-img">
              <ParallaxImage
                src="/updates/banner.jpg"
                alt="La casa de Aldea de noche"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Updates);
