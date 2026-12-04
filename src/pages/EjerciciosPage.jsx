// src/pages/EjerciciosPage.jsx — Biblioteca de ejercicios filtrable (fichas desde los videos del canal)
import { useEffect, useMemo, useState } from "react";
import { Play, Clock, Ruler, Users, X } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { EJERCICIOS, CATEGORIAS, FORMATOS } from "../data/ejercicios.js";
import Contacto from "../sections/Contacto.jsx";
import ArchivoTareas from "../components/ArchivoTareas.jsx";

const COPY = {
  es: {
    eyebrow: "El método", title: <>Bitácora de <span className="italic text-gold-500">ejercicios.</span></>,
    lead: "Todo lo que trabajamos en el campo, junto: primero las fichas explicadas y después todas las tareas en video, sesión por sesión.",
    todos: "Todos", momento: "Momento del juego", formato: "Formato", objetivo: "Objetivo", consignas: "Consignas",
    ver: "Ver la tarea", cerrar: "Cerrar", n: "tareas", vacio: "No hay tareas con esos filtros.",
    nota: "Fichas armadas a partir de los videos publicados en el canal de Flavio Robatto. Espacio y duración se indican solo cuando el video los declara.",
  },
  en: {
    eyebrow: "The method", title: <>Drill <span className="italic text-gold-500">log.</span></>,
    lead: "Everything we work on the pitch, together: first the explained drill cards, then every drill on video, session by session.",
    todos: "All", momento: "Moment of the game", formato: "Format", objetivo: "Objective", consignas: "Instructions",
    ver: "Watch the drill", cerrar: "Close", n: "drills", vacio: "No drills match those filters.",
    nota: "Cards built from the videos published on Flavio Robatto's channel. Space and duration are shown only when the video states them.",
  },
  pt: {
    eyebrow: "O método", title: <>Diário de <span className="italic text-gold-500">exercícios.</span></>,
    lead: "Tudo o que trabalhamos em campo, junto: primeiro as fichas explicadas e depois todas as tarefas em vídeo, sessão por sessão.",
    todos: "Todos", momento: "Momento do jogo", formato: "Formato", objetivo: "Objetivo", consignas: "Instruções",
    ver: "Ver a tarefa", cerrar: "Fechar", n: "tarefas", vacio: "Não há tarefas com esses filtros.",
    nota: "Fichas montadas a partir dos vídeos publicados no canal de Flavio Robatto. Espaço e duração aparecem apenas quando o vídeo os informa.",
  },
};

const chip = (on) =>
  `px-3.5 py-1.5 rounded-full text-sm border transition-colors whitespace-nowrap ${
    on ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500 hover:border-gold-500/50"
  }`;

export default function EjerciciosPage() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const L = (o) => o?.[lang] ?? o?.es;
  const [cat, setCat] = useState(null);
  const [fmt, setFmt] = useState(null);
  const [abierto, setAbierto] = useState(null);

  useEffect(() => { document.title = `${lang === "es" ? "Bitácora de ejercicios" : lang === "pt" ? "Diário de exercícios" : "Drill log"} · Flavio Robatto`; }, [lang]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setAbierto(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const lista = useMemo(
    () => EJERCICIOS.filter((e) => (!cat || e.cats.includes(cat)) && (!fmt || e.formato === fmt)),
    [cat, fmt]
  );
  const ej = abierto && EJERCICIOS.find((e) => e.id === abierto);

  return (
    <main>
      <section className="container-x pt-14 md:pt-20 pb-8">
        <div className="eyebrow mb-4">{t.eyebrow}</div>
        <h1 className="display-2 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-bone max-w-3xl">{t.title}</h1>
        <p className="mt-5 text-bone/65 text-lg max-w-2xl leading-relaxed">{t.lead}</p>

        <div className="mt-10 space-y-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.momento}</div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
              <button type="button" className={chip(!cat)} onClick={() => setCat(null)}>{t.todos}</button>
              {CATEGORIAS.map((c) => (
                <button key={c.id} type="button" className={chip(cat === c.id)} onClick={() => setCat(cat === c.id ? null : c.id)}>{L(c)}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.formato}</div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
              <button type="button" className={chip(!fmt)} onClick={() => setFmt(null)}>{t.todos}</button>
              {FORMATOS.map((f) => (
                <button key={f.id} type="button" className={chip(fmt === f.id)} onClick={() => setFmt(fmt === f.id ? null : f.id)}>{L(f)}</button>
              ))}
            </div>
          </div>
          <div className="text-sm text-bone/40 tabular-nums">{lista.length} {t.n}</div>
        </div>
      </section>

      <section className="container-x pb-16">
        {lista.length === 0 && <p className="text-bone/50">{t.vacio}</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((e) => (
            <article key={e.id} className="group rounded-2xl border border-bone/10 bg-ink-800/40 overflow-hidden flex flex-col hover:border-gold-500/40 transition-colors">
              <button type="button" onClick={() => setAbierto(e.id)} className="relative aspect-video bg-ink-950 overflow-hidden text-left">
                <img src={`https://i.ytimg.com/vi/${e.id}/hqdefault.jpg`} alt={L(e.titulo)} loading="lazy" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="w-12 h-12 rounded-full bg-gold-500 text-ink-900 grid place-items-center shadow-lg"><Play size={20} className="ml-0.5" fill="currentColor" /></span>
                </span>
              </button>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {e.cats.map((c) => (
                    <span key={c} className="text-[10px] uppercase tracking-[0.14em] text-gold-500/90 border border-gold-500/25 rounded-full px-2 py-0.5">{L(CATEGORIAS.find((x) => x.id === c))}</span>
                  ))}
                </div>
                <h2 className="font-display text-xl font-bold leading-snug text-bone">{L(e.titulo)}</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-bone/55">
                  <span className="inline-flex items-center gap-1.5"><Users size={13} />{L(e.jugadores)}</span>
                  {e.espacio && <span className="inline-flex items-center gap-1.5"><Ruler size={13} />{e.espacio}</span>}
                  {e.duracion && <span className="inline-flex items-center gap-1.5"><Clock size={13} />{e.duracion}</span>}
                </div>
                <p className="text-sm text-bone/70 leading-relaxed">{L(e.objetivo)}</p>
                <ul className="mt-auto pt-2 space-y-1">
                  {L(e.consignas).map((c) => (
                    <li key={c} className="text-[13px] text-bone/60 flex gap-2"><span className="text-gold-500">·</span>{c}</li>
                  ))}
                </ul>
                <button type="button" onClick={() => setAbierto(e.id)} className="mt-3 self-start text-sm text-gold-500 hover:text-gold-400 font-semibold">{t.ver} →</button>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 text-xs text-bone/40 max-w-2xl">{t.nota}</p>
      </section>

      {ej && (
        <div className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur flex items-center justify-center p-3 md:p-8" onClick={() => setAbierto(null)}>
          <div className="w-full max-w-5xl" onClick={(ev) => ev.stopPropagation()}>
            <div className="flex items-center justify-between mb-3 gap-4">
              <div className="font-display text-lg md:text-xl font-bold text-bone leading-tight">{L(ej.titulo)}</div>
              <button type="button" onClick={() => setAbierto(null)} className="p-2 text-bone/70 hover:text-gold-500 shrink-0" aria-label={t.cerrar}><X size={22} /></button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-black">
              <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${ej.id}?autoplay=1&rel=0`} title={L(ej.titulo)} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
              <div><div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-1">{t.objetivo}</div><p className="text-bone/75 leading-relaxed">{L(ej.objetivo)}</p></div>
              <div><div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-1">{t.consignas}</div><p className="text-bone/75">{L(ej.consignas).join(" · ")}</p></div>
            </div>
          </div>
        </div>
      )}

      <ArchivoTareas />

      <section className="container-x pb-16">
        <a href="/bitacora-entrenamientos-2025" className="group inline-flex items-center gap-3 rounded-xl border border-bone/10 bg-ink-800/40 px-5 py-4 hover:border-gold-500/40 transition-colors">
          <span className="text-gold-500 font-semibold">PDF</span>
          <span className="text-bone/80 group-hover:text-gold-400">{lang === "en" ? "Written training log 2025" : lang === "pt" ? "Diário de treinos 2025 por escrito" : "Bitácora 2025 por escrito"} →</span>
        </a>
      </section>
      <Contacto />
    </main>
  );
}
