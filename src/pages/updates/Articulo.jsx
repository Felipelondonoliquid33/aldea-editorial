/**
 * El detalle de un artículo: /updates/:slug
 *
 * El cuerpo viene como Markdown simple. En vez de meter un parser completo (marked,
 * markdown-it) que pesa y trae sanitización, se convierte a HTML con una función corta
 * que cubre lo que el cliente puede escribir desde Decap: párrafos, negrita, cursiva,
 * enlaces y listas.
 *
 * Seguridad: el texto se escapa antes de aplicar el formato. Así un `<script>` escrito
 * en el editor se muestra como texto y no se ejecuta. Es la razón por la que no se usa
 * dangerouslySetInnerHTML con el Markdown crudo.
 */

import { Link, useParams } from "react-router";
import Footer from "../../components/Footer/Footer";
import Transition from "../../components/Transition/Transition";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";
import { ARTICULOS, formatearFecha } from "../../data/articulos";

import "./Articulo.css";

import { ReactLenis, useLenis } from "lenis/react";

/** Escapa los caracteres que el navegador interpretaría como HTML. */
function escapar(texto) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Markdown mínimo → HTML, sobre texto ya escapado. */
function aHtml(markdown) {
  const seguro = escapar(markdown);

  const bloques = seguro.split(/\n{2,}/).map((bloque) => {
    const lineas = bloque.split("\n").filter((l) => l.trim() !== "");
    if (lineas.length === 0) return "";

    // Lista con viñetas
    if (lineas.every((l) => /^\s*[-*]\s+/.test(l))) {
      const items = lineas
        .map((l) => `<li>${enLinea(l.replace(/^\s*[-*]\s+/, ""))}</li>`)
        .join("");
      return `<ul>${items}</ul>`;
    }

    // Título
    const titulo = bloque.match(/^(#{1,3})\s+(.+)$/);
    if (titulo) {
      const nivel = titulo[1].length + 1; // # → h2, para no chocar con el h1 del hero
      return `<h${nivel}>${enLinea(titulo[2])}</h${nivel}>`;
    }

    return `<p>${enLinea(lineas.join(" "))}</p>`;
  });

  return bloques.filter(Boolean).join("\n");
}

/** Formato dentro de una línea: negrita, cursiva y enlaces. */
function enLinea(texto) {
  return texto
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" rel="noopener">$1</a>');
}

const Articulo = () => {
  const { slug } = useParams();
  const lenis = useLenis(({ scroll }) => {});

  const articulo = ARTICULOS.find((a) => a.slug === slug);

  // Si la URL no corresponde a ningún artículo, se avisa en vez de romper la página.
  if (!articulo) {
    return (
      <ReactLenis root>
        <div className="page articulo">
          <section className="articulo-no-encontrado">
            <h1>No encontramos ese artículo</h1>
            <p>Puede que se haya movido o que el enlace esté incompleto.</p>
            <Link className="articulo-volver" to="/updates">
              ← Ver toda la programación
            </Link>
          </section>
          <Footer />
        </div>
      </ReactLenis>
    );
  }

  // El anterior y el siguiente, para que se pueda seguir leyendo.
  const indice = ARTICULOS.indexOf(articulo);
  const anterior = indice > 0 ? ARTICULOS[indice - 1] : null;
  const siguiente = indice < ARTICULOS.length - 1 ? ARTICULOS[indice + 1] : null;

  return (
    <ReactLenis root>
      <div className="page articulo">
        <section className="articulo-hero">
          <div className="articulo-hero-img">
            <ParallaxImage src={articulo.imagen} alt={articulo.titulo} />
          </div>
          <div className="articulo-hero-texto">
            <p className="primary">
              {articulo.categoria} &nbsp; {formatearFecha(articulo.fecha)}
            </p>
            <h1>{articulo.titulo}</h1>
          </div>
        </section>

        <section className="articulo-cuerpo">
          <Link className="articulo-volver" to="/updates">
            ← Ver toda la programación
          </Link>

          {articulo.resumen && (
            <p className="articulo-resumen">{articulo.resumen}</p>
          )}

          <div
            className="articulo-texto"
            // El HTML viene de `aHtml`, que escapa el texto antes de formatear.
            dangerouslySetInnerHTML={{ __html: aHtml(articulo.cuerpo) }}
          />

          <nav className="articulo-vecinos">
            {anterior ? (
              <Link to={`/updates/${anterior.slug}`} className="articulo-vecino">
                <span>← Anterior</span>
                <strong>{anterior.titulo}</strong>
              </Link>
            ) : (
              <span />
            )}
            {siguiente ? (
              <Link to={`/updates/${siguiente.slug}`} className="articulo-vecino articulo-vecino--der">
                <span>Siguiente →</span>
                <strong>{siguiente.titulo}</strong>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </section>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Articulo);
