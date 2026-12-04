// src/pages/BlogIndex.jsx — Artículos (revista «Las formas importan»), con buscador y categorías
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowUpRight } from "lucide-react";
import { POSTS } from "../data/blog";
import { useLang } from "../i18n/LanguageContext.jsx";
import Contacto from "../sections/Contacto.jsx";

const COPY = {
  es: { eyebrow: "El pensamiento · Revista", title: <>Las formas <span className="italic text-gold-500">importan.</span></>, lead: "Artículos del cuerpo técnico sobre táctica, metodología y rendimiento.", buscar: "Buscar artículos", todos: "Todos", leer: "Leer artículo", vacio: "No hay artículos con esa búsqueda.", min: "min de lectura" },
  en: { eyebrow: "The thinking · Journal", title: <>The way <span className="italic text-gold-500">matters.</span></>, lead: "Articles by the coaching staff on tactics, methodology and performance (in Spanish).", buscar: "Search articles", todos: "All", leer: "Read article", vacio: "No articles match that search.", min: "min read" },
  pt: { eyebrow: "O pensamento · Revista", title: <>A forma <span className="italic text-gold-500">importa.</span></>, lead: "Artigos da comissão técnica sobre tática, metodologia e rendimento (em espanhol).", buscar: "Buscar artigos", todos: "Todos", leer: "Ler artigo", vacio: "Nenhum artigo encontrado.", min: "min de leitura" },
};
const LOCALE = { es: "es-AR", en: "en-US", pt: "pt-BR" };

const texto = (p) => [p.title, p.excerpt, ...(p.sections || []).flatMap((s) => [s.h2, ...(s.p || []), ...(s.bullets || []), ...(s.p2 || [])])].filter(Boolean).join(" ");
const minutos = (p) => Math.max(2, Math.round(texto(p).split(/\s+/).length / 200));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function BlogIndex() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const [q, setQ] = useState("");
  const [tag, setTag] = useState(null);
  useEffect(() => { document.title = `${lang === "en" ? "Journal" : "Revista"} · Flavio Robatto`; }, [lang]);

  const posts = useMemo(() => [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1)), []);
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags || []))], [posts]);
  const lista = posts.filter((p) => (!tag || (p.tags || []).includes(tag)) && (!q || norm(texto(p)).includes(norm(q))));
  const fecha = (d) => new Date(d).toLocaleDateString(LOCALE[lang] ?? "es-AR", { day: "numeric", month: "long", year: "numeric" });
  const [destacado, ...resto] = lista;

  return (
    <main className="bg-ink-900">
      <section className="container-x pt-14 md:pt-20 pb-10">
        <div className="eyebrow mb-4">{t.eyebrow}</div>
        <h1 className="display-2 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] text-bone">{t.title}</h1>
        <p className="mt-5 text-bone/60 text-lg max-w-2xl">{t.lead}</p>

        <div className="mt-10 flex flex-col md:flex-row md:items-center gap-4">
          <label className="relative md:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bone/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.buscar}
              className="w-full rounded-full bg-ink-800/60 border border-bone/15 pl-10 pr-4 py-2.5 text-sm text-bone placeholder:text-bone/35 focus:outline-none focus:border-gold-500/60" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
            {[null, ...tags].map((x) => (
              <button key={x ?? "todos"} type="button" onClick={() => setTag(x)}
                className={`px-3.5 py-1.5 rounded-full text-sm border whitespace-nowrap transition-colors ${tag === x ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500"}`}>
                {x ?? t.todos}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        {!destacado && <p className="text-bone/50">{t.vacio}</p>}

        {destacado && (
          <Link to={`/blog/${destacado.slug}`} className="group grid lg:grid-cols-[1.3fr_1fr] gap-0 rounded-2xl overflow-hidden border border-bone/10 bg-ink-800/40 hover:border-gold-500/40 transition-colors mb-8">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-ink-950">
              {destacado.cover && <img src={destacado.cover} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />}
            </div>
            <div className="p-6 md:p-10 flex flex-col justify-center">
              <div className="text-[11px] uppercase tracking-[0.18em] text-gold-500/90">{fecha(destacado.date)} · {minutos(destacado)} {t.min}</div>
              <h2 className="mt-3 font-display text-2xl md:text-4xl font-bold text-bone leading-tight group-hover:text-gold-400 transition-colors">{destacado.title}</h2>
              <p className="mt-4 text-bone/65 leading-relaxed">{destacado.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-500">{t.leer} <ArrowUpRight size={16} /></span>
            </div>
          </Link>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resto.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-2xl overflow-hidden border border-bone/10 bg-ink-800/40 hover:border-gold-500/40 transition-colors flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-ink-950">
                {p.cover && <img src={p.cover} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-500/90">{fecha(p.date)} · {minutos(p)} {t.min}</div>
                <h2 className="mt-2 font-display text-xl font-bold text-bone leading-snug group-hover:text-gold-400 transition-colors">{p.title}</h2>
                <p className="mt-2 text-sm text-bone/60 leading-relaxed line-clamp-3">{p.excerpt}</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-500">{t.leer} <ArrowUpRight size={15} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Contacto />
    </main>
  );
}
