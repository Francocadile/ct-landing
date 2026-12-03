import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext.jsx";
import { CURRENT_PROCESS } from "../data/results";

const AGUILAS = {
  main: "MwzDwSzAa3E",
  playlists: [
    {
      id: "PLVbQKCfGL-q4",
      videos: [
        { id: "edFXH68Dq5Q", label: "DIM" },
        { id: "FHrfojhRJ-s", label: "Once Caldas" },
        { id: "DaSCudvQZ84", label: "Fortaleza CEIF" },
        { id: "QsnDvd7pYVg", label: "Cúcuta Deportivo" },
        { id: "wmCJWJ6S_YQ", label: "Deportes Tolima" },
        { id: "_Z1TXbUKgYY", label: "Deportes Tolima · ocasiones" },
        { id: "zWrIGqBJIbs", label: "Deportes Tolima · goles" },
        { id: "6u6-WTxC-Zw", label: "Atlético Bucaramanga" },
        { id: "PG2UxCsGELk", label: "Alianza FC" },
        { id: "xl2MlYJq2cY", label: "Jaguares de Córdoba" },
        { id: "ow97FDF6iDA", label: "Deportivo Cali" },
        { id: "oxYYyNjfun4", label: "América de Cali" },
        { id: "F9htrf66Hmo", label: "Deportivo Pereira" },
        { id: "bk2IX4iMbQY", label: "Atlético Nacional" },
        { id: "XOmmaoevVV0", label: "Internacional de Bogotá" },
        { id: "yCSFpoxEk0I", label: "Boyacá Chicó FC" },
        { id: "VDhZtYWBkCQ", label: "Millonarios FC" },
        { id: "Ar2RM487zNw", label: "Llaneros FC" },
        { id: "BzjATYPcq0s", label: "Deportivo Pasto" },
        { id: "GTsWgOmOT-o", label: "Independiente Santa Fe" },
      ],
      titulo: { es: "Análisis del rival", en: "Opposition analysis", pt: "Análise do adversário" },
      momento: { es: "Antes del partido", en: "Before the match", pt: "Antes da partida" },
    },
    {
      id: "PLZT7HF7XZ5GU",
      videos: [
        { id: "-iBxxQXTuI8", label: "DIM" },
        { id: "GHHK3nECfYU", label: "Once Caldas" },
        { id: "DM8_X-jYjak", label: "Fortaleza CEIF" },
        { id: "roLeDqvhbBU", label: "Cúcuta Deportivo" },
        { id: "sdvI-thqkTY", label: "Junior FC" },
        { id: "Xdxy4cat5FM", label: "Deportes Tolima" },
        { id: "IXXM4UUoEJk", label: "Deportes Tolima - J15" },
        { id: "6yAPEZDtXbU", label: "Atlético Bucaramanga" },
        { id: "s6cSrMMDnuc", label: "Jaguares de Córdoba" },
        { id: "Xq4MvEEZWSQ", label: "Deportivo Cali" },
        { id: "BmsocYgrCsk", label: "América de Cali" },
        { id: "8MHqKH9bIRY", label: "Deportivo Pereira" },
        { id: "d-KxsJSB5uk", label: "Atlético Nacional" },
        { id: "pv5G3JaHg08", label: "Internacional de Bogotá" },
        { id: "Uce57QDygZE", label: "Boyacá Chicó FC" },
        { id: "941AHgSQNN4", label: "Millonarios FC" },
        { id: "pWQjH7Xl5OU", label: "Llaneros FC" },
        { id: "dSywyGtsU0o", label: "Independiente Santa Fe" },
      ],
      titulo: { es: "Planes de partido", en: "Match plans", pt: "Planos de jogo" },
      momento: { es: "Cómo lo vamos a jugar", en: "How we'll play it", pt: "Como vamos jogar" },
    },
    {
      id: "PLL8q2WP1LhN0",
      videos: [
        { id: "DOxITDl9gLQ", label: "Once Caldas" },
        { id: "VWmiCz72g3k", label: "Junior" },
        { id: "pufAP3HM5tA", label: "Deportes Tolima" },
        { id: "vUxuZzVfd6g", label: "Atlético Bucaramanga" },
        { id: "jguRm_GOpxU", label: "Alianza FC" },
        { id: "0zEd18wk5NQ", label: "Jaguares" },
        { id: "05Vxkni5Bvg", label: "Deportivo Pereira" },
        { id: "SsiU2p44Z_k", label: "Atlético Nacional" },
        { id: "_xroPWUsmPY", label: "Boyacá Chicó FC" },
        { id: "sKROGn6MgVg", label: "Millonarios FC" },
        { id: "-jcZulSsTwo", label: "Llaneros FC" },
        { id: "NilyGgTey9U", label: "Deportivo Pasto" },
        { id: "8s6cIRWP2-A", label: "Independiente Santa Fe" },
      ],
      titulo: { es: "Cumplimiento de consignas", en: "Tactical task compliance", pt: "Cumprimento das instruções" },
      momento: { es: "Qué se hizo en cancha", en: "What happened on the pitch", pt: "O que foi feito em campo" },
    },
  ],
};


const TWEET_URL = "https://twitter.com/PSierraR/status/2123896724586430559";

const SUDAMERICA = [
  { club: "Universidad de Chile", pct: 12.09 },
  { club: "River Plate", pct: 11.45 },
  { club: "Colo Colo", pct: 11.37 },
  { club: "Cruzeiro", pct: 11.2 },
  { club: "Águilas Doradas", pct: 11.12, us: true },
];

function Rank({ value, className = "" }) {
  const n = String(value).replace(/[º°o]$/, "");
  return (
    <span className={`font-display font-black text-gold-400 tabular-nums leading-none ${className}`}>
      {n}
      <span className="font-sans font-semibold text-[0.42em] align-top ml-[0.06em] relative top-[0.2em]">º</span>
    </span>
  );
}

function Tweet({ lang }) {
  const ref = useRef(null);
  useEffect(() => {
    const load = () => window.twttr?.widgets?.load(ref.current);
    if (window.twttr?.widgets) return load();
    if (!document.getElementById("twitter-wjs")) {
      const sc = document.createElement("script");
      sc.id = "twitter-wjs";
      sc.async = true;
      sc.src = "https://platform.twitter.com/widgets.js";
      sc.onload = load;
      document.body.appendChild(sc);
    }
  }, []);
  return (
    <div ref={ref} className="[&_.twitter-tweet]:!mx-auto">
      <blockquote className="twitter-tweet" data-theme="dark" data-lang={lang} data-dnt="true">
        <p lang="es" dir="ltr" className="text-bone/80 text-base leading-relaxed">
          🚨 Según @CIES_Football, #ÁguilasDoradas de Flavio Robatto es el mejor equipo en Colombia cuando de intensidad sin balón se trata. Es 5º en el ranking de Sudamérica. En ataque, con una nómina modesta, en el todos contra todos fue el 2º equipo en Colombia con mayor posesión de balón, 2º equipo con mejor índice de Goles Esperados (xG) con un claro estilo de juego definido. 🦅
        </p>
        <p className="mt-4 text-sm text-bone/50">
          — Pipe Sierra (@PSierraR) <a href={TWEET_URL} className="text-gold-400">20 de noviembre de 2026</a>
        </p>
      </blockquote>
    </div>
  );
}

const COPY = {
  es: {
    procEyebrow: "Último proceso · Águilas Doradas 2026-II",
    procTitle: (
      <>
        Así trabajamos,<br />
        <span className="italic text-gold-500">de principio a fin.</span>
      </>
    ),
    statLead: "de Sudamérica en intensidad sin balón",
    statSub: "Mejor equipo de Colombia",
    statMetric: "% de la distancia sin balón recorrida a más de 20 km/h",
    statSource: "Ranking Sudamérica · CIES Football Observatory",
    leagueLabel: "Puesto en la liga colombiana",
    tweetLabel: "Lo que dicen",
    mainTitle: "Nuestra idea de juego",
    mainDesc: "El punto de partida: cómo quiere jugar el equipo.",
    videos: "videos",
    watch: "Ver acá",
    nowPlaying: "Reproduciendo",
  },
  en: {
    procEyebrow: "Latest process · Águilas Doradas 2026-II",
    procTitle: (
      <>
        How we work,<br />
        <span className="italic text-gold-500">start to finish.</span>
      </>
    ),
    statLead: "in South America for out-of-possession intensity",
    statSub: "Best team in Colombia",
    statMetric: "% of out-of-possession distance covered above 20 km/h",
    statSource: "South America ranking · CIES Football Observatory",
    leagueLabel: "Rank in the Colombian league",
    tweetLabel: "What they say",
    mainTitle: "Our idea of play",
    mainDesc: "The starting point: how the team wants to play.",
    videos: "videos",
    watch: "Watch here",
    nowPlaying: "Now playing",
  },
  pt: {
    procEyebrow: "Último processo · Águilas Doradas 2026-II",
    procTitle: (
      <>
        Assim trabalhamos,<br />
        <span className="italic text-gold-500">do início ao fim.</span>
      </>
    ),
    statLead: "na América do Sul em intensidade sem a bola",
    statSub: "Melhor equipe da Colômbia",
    statMetric: "% da distância sem a bola percorrida acima de 20 km/h",
    statSource: "Ranking América do Sul · CIES Football Observatory",
    leagueLabel: "Posição na liga colombiana",
    tweetLabel: "O que dizem",
    mainTitle: "Nossa ideia de jogo",
    mainDesc: "O ponto de partida: como a equipe quer jogar.",
    videos: "vídeos",
    watch: "Assistir aqui",
    nowPlaying: "Reproduzindo",
  },
};

export default function UltimoProceso() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(null);
  const [vid, setVid] = useState(null);
  const playerRef = useRef(null);
  const activeList = AGUILAS.playlists.find((p) => p.id === active);
  const current = activeList ? activeList.videos.find((v) => v.id === vid) || activeList.videos[0] : null;
  const embedSrc = current
    ? (() => {
        return `https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`;
      })()
    : `https://www.youtube-nocookie.com/embed/${AGUILAS.main}?autoplay=1&rel=0`;
  const openList = (id) => {
    setActive(id);
    setVid(null);
    setPlaying(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="ultimo-proceso" className="bg-ink-900 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">
        {/* Último proceso: Águilas Doradas */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="eyebrow mb-5">{t.procEyebrow}</div>
              <h2 className="display-2 text-[clamp(2rem,5vw,3.75rem)] text-bone">
                {t.procTitle}
              </h2>
            </div>
            <img src="/img/clubs/aguilas-doradas.png" alt="Águilas Doradas" className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-90" />
          </div>

          {/* Estadística destacada + tweet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 rounded-2xl border border-gold-500/30 bg-gradient-to-br from-gold-600/15 to-transparent p-6 md:p-10"
            >
              <div className="flex items-end gap-4 md:gap-6 mb-2">
                <Rank value={CURRENT_PROCESS.highlight.rank} className="text-7xl md:text-8xl" />
                <div className="pb-2">
                  <div className="font-display text-xl md:text-2xl font-bold text-bone leading-tight">{t.statLead}</div>
                  <div className="text-sm text-gold-500 mt-1">{t.statSub}</div>
                </div>
              </div>

              <div className="mt-8">
                <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-3">{t.statMetric}</div>
                <div className="space-y-2">
                  {SUDAMERICA.map((r, i) => (
                    <div key={r.club} className="flex items-center gap-3">
                      <span className={`w-5 text-xs tabular-nums ${r.us ? "text-gold-400 font-bold" : "text-bone/40"}`}>{i + 1}</span>
                      <span className={`w-28 sm:w-40 md:w-48 text-xs sm:text-sm truncate ${r.us ? "text-gold-400 font-semibold" : "text-bone/60"}`}>{r.club}</span>
                      <div className="flex-1 h-2 rounded-full bg-bone/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${((r.pct - 9) / (12.2 - 9)) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.1 * i }}
                          className={`h-full rounded-full ${r.us ? "bg-gold-500" : "bg-bone/25"}`}
                        />
                      </div>
                      <span className={`w-12 sm:w-14 text-right text-xs tabular-nums ${r.us ? "text-gold-400 font-semibold" : "text-bone/50"}`}>{r.pct.toFixed(2).replace(".", ",")}%</span>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-bone/30 mt-3">{t.statSource}</div>
              </div>

              <div className="mt-8 pt-6 border-t border-bone/10">
                <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-3">{t.leagueLabel}</div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-center">
                  {CURRENT_PROCESS.stats.map((st) => (
                    <div key={st.es} className="bg-ink-900/60 rounded-lg p-2">
                      <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1 truncate">{st[lang] ?? st.es}</div>
                      <Rank value={st.rank} className="text-2xl" />
                      <div className="text-[10px] text-bone/50 mt-1 tabular-nums">{st.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 rounded-2xl border border-bone/10 bg-ink-800 p-6 md:p-8 flex flex-col"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-4">{t.tweetLabel}</div>
              <div className="flex-1 flex items-center">
                <div className="w-full"><Tweet lang={lang} /></div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-gold-500/40 bg-ink-900 mb-6 scroll-mt-24"
            ref={playerRef}
          >
            <div className="relative aspect-video bg-ink-800">
              {playing ? (
                <iframe
                  key={embedSrc}
                  className="absolute inset-0 w-full h-full"
                  src={embedSrc}
                  title={activeList ? activeList.titulo[lang] : t.mainTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={t.mainTitle}>
                  <img
                    src={`https://img.youtube.com/vi/${AGUILAS.main}/maxresdefault.jpg`}
                    alt=""
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity"
                    onError={(e) => { e.target.src = `https://img.youtube.com/vi/${AGUILAS.main}/hqdefault.jpg`; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gold-500/25 ring-1 ring-gold-500/60 flex items-center justify-center group-hover:scale-105 group-hover:bg-gold-500/35 transition-all">
                      <svg className="w-10 h-10 text-gold-400 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                  <div className="absolute left-0 bottom-0 p-6 md:p-10 text-left">
                    <div className="font-display text-3xl md:text-5xl font-bold text-bone leading-tight">{t.mainTitle}</div>
                    <div className="text-bone/70 text-sm md:text-base mt-2">{t.mainDesc}</div>
                  </div>
                </button>
              )}
            </div>
            {playing && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-t border-bone/10">
                <div className="font-display text-lg md:text-xl font-bold text-bone">
                  {activeList ? activeList.titulo[lang] : t.mainTitle}
                  {current && <span className="text-bone/50 font-sans font-normal text-sm ml-2">· vs {current.label}</span>}
                </div>
                {activeList && (
                  <button type="button" onClick={() => { setActive(null); setVid(null); }} className="text-xs text-bone/50 hover:text-gold-400 transition-colors">
                    ← {t.mainTitle}
                  </button>
                )}
              </div>
            )}
            {activeList && (
              <div className="px-5 md:px-6 pb-5 -mt-1">
                <div className="flex gap-3 overflow-x-auto pb-3 snap-x [scrollbar-width:thin]">
                  {activeList.videos.map((v, i) => {
                    const on = current?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        ref={on ? (el) => el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }) : undefined}
                        onClick={() => setVid(v.id)}
                        aria-current={on ? "true" : undefined}
                        className={`snap-start flex-shrink-0 w-40 md:w-48 text-left rounded-lg overflow-hidden border transition-all ${on ? "border-gold-500 ring-2 ring-gold-500/40" : "border-bone/10 opacity-70 hover:opacity-100 hover:border-bone/30"}`}
                      >
                        <div className="relative aspect-video bg-ink-800">
                          <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
                          {on && (
                            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                              <span className="text-[10px] uppercase tracking-[0.18em] text-gold-400 font-semibold">{t.nowPlaying}</span>
                            </div>
                          )}
                          <span className="absolute top-1.5 left-1.5 text-[10px] font-semibold tabular-nums bg-black/70 text-bone/80 rounded px-1.5 py-0.5">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <div className={`px-2.5 py-2 text-xs leading-tight truncate ${on ? "text-gold-400 bg-gold-500/10" : "text-bone/70 bg-ink-900"}`}>vs {v.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
            {AGUILAS.playlists.map((pl, i) => (
              <motion.button
                type="button"
                key={pl.id}
                onClick={() => openList(pl.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group text-left transition-colors p-6 md:p-8 flex flex-col ${active === pl.id ? "bg-ink-700 ring-1 ring-inset ring-gold-500/50" : "bg-ink-800 hover:bg-ink-700"}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="font-display text-4xl font-black text-gold-400/90 tabular-nums leading-none">0{i + 1}</div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-bold text-bone tabular-nums leading-none">{pl.videos.length}</div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-bone/40 mt-1">{t.videos}</div>
                  </div>
                </div>
                <div className="font-display text-xl md:text-2xl font-bold text-bone group-hover:text-gold-400 transition-colors leading-tight">{pl.titulo[lang]}</div>
                <div className="text-sm text-bone/50 mt-1">{pl.momento[lang]}</div>
                <div className="mt-auto pt-6 inline-flex items-center gap-2 text-bone/40 group-hover:text-gold-500 text-xs font-medium transition-colors">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  {active === pl.id ? t.nowPlaying : t.watch}
                </div>
              </motion.button>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}
