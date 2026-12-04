// src/components/ArchivoTareas.jsx — archivo completo de tareas en video, filtrable
import { useMemo, useState } from "react";
import { Play, Search, X, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { ARCHIVO, COLECCIONES, TIPOS } from "../data/ejercicios-archivo.js";

const COPY = {
  es: { eyebrow: "Archivo completo", title: <>Todas las <span className="italic text-gold-500">tareas.</span></>, lead: "Los videos de cada sesión de entrenamiento, tal como se trabajaron en el campo.", todas: "Todas", todos: "Todos", tipo: "Tipo de tarea", col: "Colección", buscar: "Buscar (ej. 11 vs 11, salida, sesión 40)", sesion: "Sesión", n: "videos", mas: "Ver más", vacio: "No hay tareas con esos filtros.", yt: "Ver la lista en YouTube", cerrar: "Cerrar" },
  en: { eyebrow: "Full archive", title: <>Every <span className="italic text-gold-500">drill.</span></>, lead: "Videos from every training session, just as they were worked on the pitch.", todas: "All", todos: "All", tipo: "Drill type", col: "Collection", buscar: "Search (e.g. 11 vs 11, build-up, session 40)", sesion: "Session", n: "videos", mas: "Show more", vacio: "No drills match those filters.", yt: "See the playlist on YouTube", cerrar: "Close" },
  pt: { eyebrow: "Arquivo completo", title: <>Todas as <span className="italic text-gold-500">tarefas.</span></>, lead: "Os vídeos de cada sessão de treino, do jeito que foram trabalhados em campo.", todas: "Todas", todos: "Todos", tipo: "Tipo de tarefa", col: "Coleção", buscar: "Buscar (ex. 11 vs 11, saída, sessão 40)", sesion: "Sessão", n: "vídeos", mas: "Ver mais", vacio: "Não há tarefas com esses filtros.", yt: "Ver a lista no YouTube", cerrar: "Fechar" },
};
const TAREA = { es: "Tarea", en: "Drill", pt: "Tarefa" };
const ACTIV = { es: "Activación", en: "Activation", pt: "Ativação" };
const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const chip = (on) =>
  `px-3.5 py-1.5 rounded-full text-sm border whitespace-nowrap transition-colors ${on ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500"}`;

export default function ArchivoTareas({ sinEncabezado = false }) {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const L = (o) => o?.[lang] ?? o?.es;
  const [col, setCol] = useState(null);
  const [tipo, setTipo] = useState(null);
  const [q, setQ] = useState("");
  const [limite, setLimite] = useState(12);
  const [abierto, setAbierto] = useState(null);

  // Títulos "Tarea 01" se traducen; los descriptivos quedan como los escribió el cuerpo técnico
  const titulo = (v) => v.titulo.replace(/^Tarea/, TAREA[lang] ?? "Tarea").replace(/^Activación$/, ACTIV[lang] ?? "Activación");

  const lista = useMemo(() => {
    const nq = norm(q);
    return ARCHIVO.filter((v) =>
      (!col || v.col === col) &&
      (!tipo || v.tipos.includes(tipo)) &&
      (!nq || norm(`${v.titulo} sesion ${v.sesion} session ${v.sesion} ${L(COLECCIONES.find((c) => c.id === v.col))}`).includes(nq))
    );
  }, [col, tipo, q, lang]);

  const tiposDisponibles = TIPOS.filter((x) => ARCHIVO.some((v) => (!col || v.col === col) && v.tipos.includes(x.id)));
  const v = abierto && ARCHIVO.find((x) => x.id === abierto);
  const colAct = col && COLECCIONES.find((c) => c.id === col);

  return (
    <section id="archivo" className={`scroll-mt-20 ${sinEncabezado ? "" : "border-t border-bone/10"}`}>
      <div className={`container-x ${sinEncabezado ? "pt-6 pb-16 md:pb-20" : "py-16 md:py-20"}`}>
        {!sinEncabezado && (
          <>
            <div className="eyebrow mb-4">{t.eyebrow}</div>
            <h2 className="display-2 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-bone">{t.title}</h2>
            <p className="mt-4 text-bone/60 text-lg max-w-2xl">{t.lead}</p>
          </>
        )}

        <div className="mt-8 space-y-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.col}</div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
              <button type="button" className={chip(!col)} onClick={() => { setCol(null); setLimite(12); }}>{t.todas} · {ARCHIVO.length}</button>
              {COLECCIONES.map((c) => (
                <button key={c.id} type="button" className={chip(col === c.id)} onClick={() => { setCol(col === c.id ? null : c.id); setTipo(null); setLimite(12); }}>
                  {L(c)} · {ARCHIVO.filter((v) => v.col === c.id).length}
                </button>
              ))}
            </div>
          </div>
          {tiposDisponibles.length > 1 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.tipo}</div>
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
                <button type="button" className={chip(!tipo)} onClick={() => setTipo(null)}>{t.todos}</button>
                {tiposDisponibles.map((x) => (
                  <button key={x.id} type="button" className={chip(tipo === x.id)} onClick={() => { setTipo(tipo === x.id ? null : x.id); setLimite(12); }}>{L(x)}</button>
                ))}
              </div>
            </div>
          )}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
            <label className="relative sm:w-96">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bone/40" />
              <input value={q} onChange={(e) => { setQ(e.target.value); setLimite(12); }} placeholder={t.buscar}
                className="w-full rounded-full bg-ink-800/60 border border-bone/15 pl-10 pr-4 py-2.5 text-sm text-bone placeholder:text-bone/35 focus:outline-none focus:border-gold-500/60" />
            </label>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-bone/40 tabular-nums">{lista.length} {t.n}</span>
              {colAct && <a href={colAct.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold-500 hover:text-gold-400">{t.yt} <ArrowUpRight size={14} /></a>}
            </div>
          </div>
        </div>

        {lista.length === 0 && <p className="mt-10 text-bone/50">{t.vacio}</p>}
        <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {lista.slice(0, limite).map((x) => (
            <button key={x.id} type="button" onClick={() => setAbierto(x.id)} className="group text-left rounded-xl overflow-hidden border border-bone/10 bg-ink-800/40 hover:border-gold-500/40 transition-colors">
              <div className="relative aspect-video bg-ink-950 overflow-hidden">
                <img src={`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.04] transition" />
                <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-10 h-10 rounded-full bg-gold-500 text-ink-900 grid place-items-center"><Play size={16} className="ml-0.5" fill="currentColor" /></span>
                </span>
                <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-ink-950/80 text-gold-400 rounded px-1.5 py-0.5">{t.sesion} {x.sesion}</span>
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-bone leading-snug line-clamp-2">{titulo(x)}</div>
                <div className="mt-1 text-[11px] text-bone/45 truncate">{x.col === "b26" ? "Bolívar 2026" : "Bolívar 2024"}{x.tipos.length ? ` · ${x.tipos.map((k) => L(TIPOS.find((y) => y.id === k))).join(" · ")}` : ""}</div>
              </div>
            </button>
          ))}
        </div>
        {lista.length > limite && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setLimite(limite + 24)} className="btn-ghost text-sm">{t.mas} ({lista.length - limite})</button>
          </div>
        )}
      </div>

      {v && (
        <div className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur flex items-center justify-center p-3 md:p-8" onClick={() => setAbierto(null)}>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3 gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-500">{L(COLECCIONES.find((c) => c.id === v.col))} · {t.sesion} {v.sesion}</div>
                <div className="font-display text-lg md:text-xl font-bold text-bone leading-tight mt-1">{titulo(v)}</div>
              </div>
              <button type="button" onClick={() => setAbierto(null)} className="p-2 text-bone/70 hover:text-gold-500 shrink-0" aria-label={t.cerrar}><X size={22} /></button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-black">
              <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={titulo(v)} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
