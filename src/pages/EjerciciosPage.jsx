// src/pages/EjerciciosPage.jsx — Bitácora de ejercicios: una sola lista unificada
// (12 fichas explicadas + 142 tareas en video), con los mismos filtros para todo.
import { useEffect, useMemo, useState } from "react";
import { Play, Search, X, Users, Ruler, Clock, ArrowUpRight, Download, FileText } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { EJERCICIOS } from "../data/ejercicios.js";
import { ARCHIVO } from "../data/ejercicios-archivo.js";
import Contacto from "../sections/Contacto.jsx";

const COPY = {
  es: {
    eyebrow: "El método", title: <>Bitácora de <span className="italic text-gold-500">ejercicios.</span></>,
    lead: "Todas las tareas de nuestros entrenamientos en un solo lugar. Filtrá por tipo, por temporada o buscá lo que necesites.",
    tipo: "Tipo de tarea", col: "Temporada", todos: "Todos", todas: "Todas", buscar: "Buscar (ej. 11 vs 11, salida, sesión 40)",
    n: "tareas", mas: "Ver más", vacio: "No hay tareas con esos filtros.", sesion: "Sesión", ficha: "Ficha",
    objetivo: "Objetivo", consignas: "Consignas", cerrar: "Cerrar", conFicha: "Solo con ficha explicada",
    pdf: "Bitácora 2025 por escrito (PDF)",
    dosT: "Dossier futbolístico · Club Bolívar 2025", dosD: "El proyecto completo: idea de juego, metodología, planificación y resultados.", dosB: "Descargar dossier", dosV: "Ver online",
  },
  en: {
    eyebrow: "The method", title: <>Drill <span className="italic text-gold-500">log.</span></>,
    lead: "Every drill from our training in one place. Filter by type or season, or search for what you need.",
    tipo: "Drill type", col: "Season", todos: "All", todas: "All", buscar: "Search (e.g. 11 vs 11, build-up, session 40)",
    n: "drills", mas: "Show more", vacio: "No drills match those filters.", sesion: "Session", ficha: "Card",
    objetivo: "Objective", consignas: "Instructions", cerrar: "Close", conFicha: "Only explained drills",
    pdf: "Written 2025 log (PDF)",
    dosT: "Football dossier · Club Bolívar 2025", dosD: "The full project: playing idea, methodology, planning and results (in Spanish).", dosB: "Download dossier", dosV: "View online",
  },
  pt: {
    eyebrow: "O método", title: <>Diário de <span className="italic text-gold-500">exercícios.</span></>,
    lead: "Todas as tarefas dos nossos treinos em um só lugar. Filtre por tipo, por temporada ou busque o que precisar.",
    tipo: "Tipo de tarefa", col: "Temporada", todos: "Todos", todas: "Todas", buscar: "Buscar (ex. 11 vs 11, saída, sessão 40)",
    n: "tarefas", mas: "Ver mais", vacio: "Não há tarefas com esses filtros.", sesion: "Sessão", ficha: "Ficha",
    objetivo: "Objetivo", consignas: "Instruções", cerrar: "Fechar", conFicha: "Só com ficha explicada",
    pdf: "Diário 2025 por escrito (PDF)",
    dosT: "Dossiê futebolístico · Club Bolívar 2025", dosD: "O projeto completo: ideia de jogo, metodologia, planejamento e resultados (em espanhol).", dosB: "Baixar dossiê", dosV: "Ver online",
  },
};

// Tipos unificados para las 3 fuentes
const TIPOS = [
  { id: "salida", es: "Salida de balón", en: "Build-up", pt: "Saída de bola" },
  { id: "posesion", es: "Posesión", en: "Possession", pt: "Posse" },
  { id: "progresion", es: "Progresión", en: "Progression", pt: "Progressão" },
  { id: "ataque", es: "Ataque y finalización", en: "Attack and finishing", pt: "Ataque e finalização" },
  { id: "defensa", es: "Defensa y presión", en: "Defending and pressing", pt: "Defesa e pressão" },
  { id: "reducido", es: "Juego reducido", en: "Small-sided", pt: "Jogo reduzido" },
  { id: "partido", es: "Partido / 11 vs 11", en: "Match / 11 v 11", pt: "Jogo / 11 x 11" },
  { id: "abp", es: "Balón parado", en: "Set pieces", pt: "Bola parada" },
  { id: "activacion", es: "Activación", en: "Activation", pt: "Ativação" },
];
const TEMPORADAS = [
  { id: "ag26", es: "Águilas Doradas · 2026", en: "Águilas Doradas · 2026", pt: "Águilas Doradas · 2026" },
  { id: "b26", es: "Bolívar · 2026", en: "Bolívar · 2026", pt: "Bolívar · 2026" },
  { id: "b24", es: "Bolívar · 2024", en: "Bolívar · 2024", pt: "Bolívar · 2024" },
];
const MAP_FICHA = { posesion: "posesion", progresion: "progresion", finalizacion: "ataque", presion: "defensa", defensa: "defensa" };
const TAREA = { es: "Tarea", en: "Drill", pt: "Tarefa" };
const ACTIV = { es: "Activación", en: "Activation", pt: "Ativação" };
const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Lista única: primero las fichas explicadas, después el archivo de más reciente a más antiguo
const TODAS = [
  ...EJERCICIOS.map((e) => ({
    id: e.id, temp: "ag26", ficha: e,
    tipos: [...new Set([...e.cats.map((c) => MAP_FICHA[c]), e.formato === "reducido" ? "reducido" : null, e.formato === "real" ? "partido" : null].filter(Boolean))],
  })),
  ...ARCHIVO.filter((v) => v.col === "b26").map((v) => ({ id: v.id, temp: "b26", sesion: v.sesion, titulo: v.titulo, tipos: v.tipos })),
  ...ARCHIVO.filter((v) => v.col === "b24").map((v) => ({ id: v.id, temp: "b24", sesion: v.sesion, titulo: v.titulo, tipos: v.tipos })),
];

const chip = (on) =>
  `px-3.5 py-1.5 rounded-full text-sm border whitespace-nowrap transition-colors ${on ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500"}`;

export default function EjerciciosPage() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const L = (o) => o?.[lang] ?? o?.es;
  const [tipo, setTipo] = useState(null);
  const [temp, setTemp] = useState(null);
  const [soloFicha, setSoloFicha] = useState(false);
  const [q, setQ] = useState("");
  const [limite, setLimite] = useState(24);
  const [abierto, setAbierto] = useState(null);

  useEffect(() => {
    document.title = `${lang === "en" ? "Drill log" : lang === "pt" ? "Diário de exercícios" : "Bitácora de ejercicios"} · Flavio Robatto`;
  }, [lang]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setAbierto(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { setLimite(24); }, [tipo, temp, soloFicha, q]);

  const titulo = (x) => (x.ficha ? L(x.ficha.titulo) : x.titulo.replace(/^Tarea/, TAREA[lang] ?? "Tarea").replace(/^Activación$/, ACTIV[lang] ?? "Activación"));
  const buscable = (x) => norm([titulo(x), x.ficha && L(x.ficha.objetivo), x.ficha && L(x.ficha.jugadores), x.ficha && L(x.ficha.consignas).join(" "), x.sesion && `sesion ${x.sesion} session ${x.sesion} sessao ${x.sesion}`, L(TEMPORADAS.find((s) => s.id === x.temp))].filter(Boolean).join(" "));

  const lista = useMemo(() => {
    const nq = norm(q);
    return TODAS.filter((x) => (!tipo || x.tipos.includes(tipo)) && (!temp || x.temp === temp) && (!soloFicha || x.ficha) && (!nq || buscable(x).includes(nq)));
  }, [tipo, temp, soloFicha, q, lang]);

  const cuenta = (pred) => TODAS.filter(pred).length;
  const x = abierto && TODAS.find((y) => y.id === abierto);

  return (
    <main className="bg-ink-900">
      <section className="container-x pt-14 md:pt-20 pb-6">
        <div className="eyebrow mb-4">{t.eyebrow}</div>
        <h1 className="display-2 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-bone max-w-3xl">{t.title}</h1>
        <p className="mt-5 text-bone/65 text-lg max-w-2xl leading-relaxed">{t.lead}</p>

        <div className="mt-8 max-w-3xl rounded-2xl border border-gold-500/50 bg-gradient-to-r from-gold-500/15 via-gold-500/5 to-transparent p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-5 shadow-[0_0_40px_-12px_rgba(212,162,76,0.45)]">
          <div className="flex items-start gap-4 flex-1">
            <span className="w-12 h-12 rounded-xl bg-gold-500 text-ink-900 grid place-items-center shrink-0"><FileText size={24} /></span>
            <div>
              <div className="font-display text-lg md:text-xl font-bold text-bone leading-tight">{t.dosT}</div>
              <div className="mt-1 text-sm text-bone/60">{t.dosD}</div>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_auto] sm:flex gap-2 shrink-0">
            <a href="/docs/dossier-bolivar-2025.pdf" download className="btn-gold inline-flex items-center justify-center gap-2 whitespace-nowrap"><Download size={16} />{t.dosB}</a>
            <a href="/dossier-bolivar-2025" className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-bone/20 px-4 py-2.5 text-sm text-bone/80 hover:text-gold-500 hover:border-gold-500/50">{t.dosV}</a>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.tipo}</div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
              <button type="button" className={chip(!tipo)} onClick={() => setTipo(null)}>{t.todos}</button>
              {TIPOS.map((c) => (
                <button key={c.id} type="button" className={chip(tipo === c.id)} onClick={() => setTipo(tipo === c.id ? null : c.id)}>
                  {L(c)} <span className="opacity-50 tabular-nums">{cuenta((y) => y.tipos.includes(c.id))}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-2">{t.col}</div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
              <button type="button" className={chip(!temp)} onClick={() => setTemp(null)}>{t.todas}</button>
              {TEMPORADAS.map((s) => (
                <button key={s.id} type="button" className={chip(temp === s.id)} onClick={() => setTemp(temp === s.id ? null : s.id)}>
                  {L(s)} <span className="opacity-50 tabular-nums">{cuenta((y) => y.temp === s.id)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between pt-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label className="relative sm:w-96">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bone/40" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.buscar}
                  className="w-full rounded-full bg-ink-800/60 border border-bone/15 pl-10 pr-4 py-2.5 text-sm text-bone placeholder:text-bone/35 focus:outline-none focus:border-gold-500/60" />
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-bone/70 cursor-pointer select-none">
                <input type="checkbox" checked={soloFicha} onChange={(e) => setSoloFicha(e.target.checked)} className="accent-[#D4A24C]" />
                {t.conFicha}
              </label>
            </div>
            <span className="text-sm text-bone/40 tabular-nums">{lista.length} {t.n}</span>
          </div>
        </div>
      </section>

      <section id="archivo" className="container-x pb-14 scroll-mt-20">
        {lista.length === 0 && <p className="text-bone/50">{t.vacio}</p>}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {lista.slice(0, limite).map((y) => {
            const f = y.ficha;
            return (
              <button key={y.id + y.temp} type="button" onClick={() => setAbierto(y.id)}
                className={`group text-left rounded-xl overflow-hidden border bg-ink-800/40 hover:border-gold-500/50 transition-colors flex flex-col ${f ? "border-gold-500/30" : "border-bone/10"}`}>
                <div className="relative aspect-video bg-ink-950 overflow-hidden">
                  <img src={`https://i.ytimg.com/vi/${y.id}/mqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.04] transition" />
                  <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-10 h-10 rounded-full bg-gold-500 text-ink-900 grid place-items-center"><Play size={16} className="ml-0.5" fill="currentColor" /></span>
                  </span>
                  <span className={`absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider rounded px-1.5 py-0.5 ${f ? "bg-gold-500 text-ink-900" : "bg-ink-950/80 text-gold-400"}`}>
                    {f ? t.ficha : `${t.sesion} ${y.sesion}`}
                  </span>
                </div>
                <div className="p-3 flex flex-col gap-1 flex-1">
                  <div className="text-sm font-semibold text-bone leading-snug line-clamp-2">{titulo(y)}</div>
                  {f && <div className="text-[12px] text-bone/55 leading-snug line-clamp-2">{L(f.objetivo)}</div>}
                  <div className="mt-auto pt-1 text-[11px] text-bone/40 truncate">
                    {L(TEMPORADAS.find((s) => s.id === y.temp))}{y.tipos.length ? ` · ${y.tipos.map((k) => L(TIPOS.find((z) => z.id === k))).join(" · ")}` : ""}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {lista.length > limite && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setLimite(limite + 24)} className="btn-ghost text-sm">{t.mas} ({lista.length - limite})</button>
          </div>
        )}
        <div className="mt-12">
          <a href="/bitacora-entrenamientos-2025" className="inline-flex items-center gap-2 text-sm text-bone/60 hover:text-gold-500">{t.pdf} <ArrowUpRight size={14} /></a>
        </div>
      </section>

      {x && (
        <div className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur flex items-center justify-center p-3 md:p-8 overflow-y-auto" onClick={() => setAbierto(null)}>
          <div className="w-full max-w-5xl my-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-3 gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-500">{L(TEMPORADAS.find((s) => s.id === x.temp))}{x.sesion ? ` · ${t.sesion} ${x.sesion}` : ""}</div>
                <div className="font-display text-lg md:text-2xl font-bold text-bone leading-tight mt-1">{titulo(x)}</div>
              </div>
              <button type="button" onClick={() => setAbierto(null)} className="p-2 text-bone/70 hover:text-gold-500 shrink-0" aria-label={t.cerrar}><X size={22} /></button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-black">
              <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&rel=0`} title={titulo(x)} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
            {x.ficha && (
              <div className="mt-4 grid md:grid-cols-2 gap-5 text-sm">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-1">{t.objetivo}</div>
                  <p className="text-bone/75 leading-relaxed">{L(x.ficha.objetivo)}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-bone/55">
                    <span className="inline-flex items-center gap-1.5"><Users size={13} />{L(x.ficha.jugadores)}</span>
                    {x.ficha.espacio && <span className="inline-flex items-center gap-1.5"><Ruler size={13} />{x.ficha.espacio}</span>}
                    {x.ficha.duracion && <span className="inline-flex items-center gap-1.5"><Clock size={13} />{x.ficha.duracion}</span>}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-1">{t.consignas}</div>
                  <ul className="space-y-1">{L(x.ficha.consignas).map((c) => <li key={c} className="text-bone/75 flex gap-2"><span className="text-gold-500">·</span>{c}</li>)}</ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Contacto />
    </main>
  );
}
