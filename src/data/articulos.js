/**
 * Los artículos de «Lo que pasa», leídos desde content/articulos/*.md
 *
 * Antes estaban escritos a mano dentro de Updates.jsx y Home.jsx: cada artículo era
 * un bloque de JSX repetido, y publicar uno nuevo obligaba a tocar código y volver a
 * desplegar. Ahora cada artículo es un archivo Markdown con frontmatter, y el cliente
 * los edita desde /admin (Decap CMS) sin ver el código.
 *
 * `import.meta.glob` de Vite resuelve esto en build time: los archivos se leen cuando
 * se compila, no en el navegador. El resultado es un objeto con las rutas como claves.
 */

// eager: true trae el contenido en el bundle en vez de crear un import dinámico por
// archivo. query: '?raw' devuelve el texto tal cual, sin intentar interpretarlo.
const archivos = import.meta.glob('/content/articulos/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

// Los archivos que no son artículos (LEEME, notas de trabajo) no deben salir en el
// sitio: se descartan por nombre antes de parsear nada.
const IGNORADOS = new Set(['leeme', 'readme', 'index']);

const soloArticulos = Object.entries(archivos).filter(([ruta]) => {
  const nombre = ruta.split('/').pop().replace(/\.md$/, '').toLowerCase();
  return !IGNORADOS.has(nombre);
});

/**
 * Parser mínimo de frontmatter.
 *
 * No se usa gray-matter ni js-yaml a propósito: el formato que escribe Decap es
 * YAML simple (clave: valor, strings entre comillas, booleanos y números), y una
 * dependencia extra para eso no se justifica. Si algún día hace falta YAML complejo,
 * se cambia esta función y nada más.
 */
function leerFrontmatter(texto) {
  const coincidencia = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!coincidencia) return { datos: {}, cuerpo: texto.trim() };

  const [, bloque, cuerpo] = coincidencia;
  const datos = {};

  for (const linea of bloque.split(/\r?\n/)) {
    const corte = linea.indexOf(':');
    if (corte === -1) continue; // línea vacía o comentario

    const clave = linea.slice(0, corte).trim();
    if (!clave) continue;

    let valor = linea.slice(corte + 1).trim();

    // Quitar comillas envolventes (simples o dobles)
    if (
      (valor.startsWith('"') && valor.endsWith('"')) ||
      (valor.startsWith("'") && valor.endsWith("'"))
    ) {
      valor = valor.slice(1, -1);
    }

    // Booleanos y números: Decap los escribe sin comillas
    if (valor === 'true') datos[clave] = true;
    else if (valor === 'false') datos[clave] = false;
    else if (valor !== '' && !Number.isNaN(Number(valor))) datos[clave] = Number(valor);
    else datos[clave] = valor;
  }

  return { datos, cuerpo: cuerpo.trim() };
}

/** Saca el slug del nombre del archivo: /content/articulos/taller-x.md → taller-x */
function slugDeRuta(ruta) {
  return ruta.split('/').pop().replace(/\.md$/, '');
}

/**
 * Todos los artículos, ordenados.
 *
 * Orden: primero por `orden` ascendente si existe, y si no por fecha descendente.
 * Así el cliente puede fijar un orden manual sin pelearse con las fechas.
 */
export const ARTICULOS = soloArticulos
  .map(([ruta, texto]) => {
    const { datos, cuerpo } = leerFrontmatter(texto);
    return {
      slug: slugDeRuta(ruta),
      titulo: datos.titulo ?? 'Sin título',
      categoria: datos.categoria ?? 'General',
      fecha: datos.fecha ?? '',
      imagen: datos.imagen ?? '/updates/article1.jpg',
      resumen: datos.resumen ?? '',
      destacado: datos.destacado === true,
      orden: typeof datos.orden === 'number' ? datos.orden : null,
      cuerpo,
    };
  })
  .sort((a, b) => {
    if (a.orden !== null && b.orden !== null) return a.orden - b.orden;
    if (a.orden !== null) return -1;
    if (b.orden !== null) return 1;
    return String(b.fecha).localeCompare(String(a.fecha));
  });

/** Los que salen en el home: los marcados como destacados, o los dos primeros. */
export const DESTACADOS = (() => {
  const marcados = ARTICULOS.filter((a) => a.destacado);
  return (marcados.length ? marcados : ARTICULOS).slice(0, 2);
})();

/**
 * Formatea una fecha ISO (2026-11-12) como «12 nov 2026».
 * Se hace a mano para no depender de la zona horaria del navegador: `new Date('2026-11-12')`
 * se interpreta como UTC y en Colombia puede mostrar el día anterior.
 */
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function formatearFecha(iso) {
  if (!iso) return 'Por anunciar';
  const partes = String(iso).split('-');
  if (partes.length !== 3) return String(iso);
  const [anio, mes, dia] = partes;
  const indice = Number(mes) - 1;
  if (indice < 0 || indice > 11) return String(iso);
  return `${Number(dia)} ${MESES[indice]} ${anio}`;
}
