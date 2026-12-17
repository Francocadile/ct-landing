// scripts/og-pages.mjs — se ejecuta al final de `vite build` (plugin en vite.config.js).
// Genera copias de dist/index.html con la vista previa (Open Graph) propia de cada
// proyecto, para que WhatsApp y las redes muestren su portada al compartir el link.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

export function generarOgPages() {

const BASE = "https://flaviorobatto.com";
const PAGINAS = [
  {
    ruta: "/universidad-catolica-proyecto-2027",
    archivo: "universidad-catolica-proyecto-2027.html",
    titulo: "Proyecto Universidad Católica 2027 · Cuerpo Técnico Flavio Robatto",
    descripcion: "Propuesta de trabajo: juego de posición, Metodología Integrada Estructural, cantera como primera opción y plan de los primeros 90 días.",
    imagen: "/img/og/og-universidad-catolica.jpg",
  },
  {
    ruta: "/uc-proyecto-deportivo-2027",
    archivo: "uc-proyecto-deportivo-2027.html",
    titulo: "Proyecto Deportivo Universidad Católica 2027 · Cuerpo Técnico Flavio Robatto",
    descripcion: "Una identidad cruzada reconocible: protagonismo, juego de posición y cantera. Modelo de juego con el plantel de la UC, metodología, OpenBase y plan de pretemporada.",
    imagen: "/img/og/og-uc-proyecto-deportivo-2027-v2.jpg",
  },
];

const base = readFileSync("dist/index.html", "utf8");
mkdirSync("dist/og", { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const meta = (html, re, valor) => html.replace(re, (m, a) => `${a}${esc(valor)}"`);

for (const p of PAGINAS) {
  let h = base;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.titulo)}</title>`);
  h = meta(h, /(<meta name="description" content=")[^"]*"/, p.descripcion);
  h = meta(h, /(<link rel="canonical" href=")[^"]*"/, BASE + p.ruta);
  h = meta(h, /(<meta property="og:type" content=")[^"]*"/, "website");
  h = meta(h, /(<meta property="og:url" content=")[^"]*"/, BASE + p.ruta);
  h = meta(h, /(<meta property="og:title" content=")[^"]*"/, p.titulo);
  h = meta(h, /(<meta property="og:description" content=")[^"]*"/, p.descripcion);
  h = meta(h, /(<meta property="og:image" content=")[^"]*"/, BASE + p.imagen);
  h = meta(h, /(<meta name="twitter:title" content=")[^"]*"/, p.titulo);
  h = meta(h, /(<meta name="twitter:description" content=")[^"]*"/, p.descripcion);
  h = meta(h, /(<meta name="twitter:image" content=")[^"]*"/, BASE + p.imagen);
  h = h.replace(
    /(<meta property="og:image" content="[^"]*" \/>)/,
    `$1\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
  );
  writeFileSync(`dist/og/${p.archivo}`, h);
  console.log("OG:", p.ruta);
}
}
