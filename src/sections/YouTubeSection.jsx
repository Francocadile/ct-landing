import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const VIDEOS = [
  {
    id: "MENg3uZzJdE",
    titulo: { es: "Presión alta mano a mano en inicio rival", en: "High man-to-man press on the opponent's build-up" },
    descripcion: { es: "Agresividad colectiva desde el primer pase del rival", en: "Collective aggression from the opponent's first pass" },
  },
  {
    id: "9mpSMvbfZ8w",
    titulo: { es: "Identidad de juego reconocible", en: "A recognizable playing identity" },
    descripcion: { es: "Juego de posición y principios estructurales", en: "Positional play and structural principles" },
  },
  {
    id: "QJUQSiFhaH4",
    titulo: { es: "Modelo de juego", en: "Playing model" },
    descripcion: { es: "Entrenamiento estructurado bajo los principios del modelo", en: "Structured training under the principles of the model" },
  },
];

const AGUILAS = {
  main: "MwzDwSzAa3E",
  playlists: [
    {
      id: "PLVbQKCfGL-q4",
      count: 21,
      titulo: { es: "Análisis del rival", en: "Opposition analysis" },
      momento: { es: "Antes del partido", en: "Before the match" },
    },
    {
      id: "PLZT7HF7XZ5GU",
      count: 19,
      titulo: { es: "Planes de partido", en: "Match plans" },
      momento: { es: "Cómo lo vamos a jugar", en: "How we'll play it" },
    },
    {
      id: "PLL8q2WP1LhN0",
      count: 16,
      titulo: { es: "Cumplimiento de consignas", en: "Tactical task compliance" },
      momento: { es: "Qué se hizo en cancha", en: "What happened on the pitch" },
    },
  ],
};

const COPY = {
  es: {
    eyebrow: "Contenido",
    title: (
      <>
        Síguenos en <span className="text-gold-500">YouTube</span>
      </>
    ),
    lead: "Análisis tácticos, conceptos del modelo, sesiones de entrenamiento y más contenido exclusivo.",
    cta: "Ver canal completo",
    procEyebrow: "Último proceso · Águilas Doradas 2026-II",
    procTitle: "Así trabajamos, de principio a fin",
    mainTitle: "Nuestra idea de juego",
    mainDesc: "El punto de partida: cómo quiere jugar el equipo.",
    videos: "videos",
    more: "Más del canal",
  },
  en: {
    eyebrow: "Content",
    title: (
      <>
        Follow us on <span className="text-gold-500">YouTube</span>
      </>
    ),
    lead: "Tactical analysis, model concepts, training sessions and more exclusive content.",
    cta: "Visit the full channel",
    procEyebrow: "Latest process · Águilas Doradas 2026-II",
    procTitle: "How we work, start to finish",
    mainTitle: "Our idea of play",
    mainDesc: "The starting point: how the team wants to play.",
    videos: "videos",
    more: "More from the channel",
  },
};

export default function YouTubeSection() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [playing, setPlaying] = useState(false);
  return (
    <section className="bg-ink-950 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12"
        >
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(2rem,5vw,3.75rem)] text-bone mb-6">
            {t.title}
          </h2>
          <p className="text-lg text-bone/60 max-w-xl">
            {t.lead}
          </p>
        </motion.div>

        {/* Último proceso: Águilas Doradas */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <img src="/img/clubs/aguilas-doradas.png" alt="Águilas Doradas" className="w-9 h-9 object-contain" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">{t.procEyebrow}</div>
              <div className="font-display text-2xl md:text-3xl font-bold text-bone leading-tight">{t.procTitle}</div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-gold-500/40 bg-ink-900 mb-6"
          >
            <div className="relative aspect-video bg-ink-800">
              {playing ? (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${AGUILAS.main}?autoplay=1&rel=0`}
                  title={t.mainTitle}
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
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
            {AGUILAS.playlists.map((pl, i) => (
              <motion.a
                key={pl.id}
                href={`https://www.youtube.com/playlist?list=${pl.id}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-ink-800 hover:bg-ink-700 transition-colors p-6 md:p-8 flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="font-display text-4xl font-black text-gold-400/90 tabular-nums leading-none">0{i + 1}</div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-bold text-bone tabular-nums leading-none">{pl.count}</div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-bone/40 mt-1">{t.videos}</div>
                  </div>
                </div>
                <div className="font-display text-xl md:text-2xl font-bold text-bone group-hover:text-gold-400 transition-colors leading-tight">{pl.titulo[lang]}</div>
                <div className="text-sm text-bone/50 mt-1">{pl.momento[lang]}</div>
                <div className="mt-auto pt-6 inline-flex items-center gap-2 text-bone/40 group-hover:text-gold-500 text-xs font-medium transition-colors">
                  YouTube
                  <ArrowUpRight size={12} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="text-[11px] uppercase tracking-[0.2em] text-bone/40 mb-6">{t.more}</div>

        {/* Grid de Videos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {VIDEOS.map((video, i) => (
            <motion.a
              key={i}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group card-dark hover:border-gold-500/50 transition-all"
            >
              {/* Thumbnail del video */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-ink-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/30 transition-colors">
                    <svg className="w-8 h-8 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 16.5l6-4.5-6-4.5v9z"/>
                    </svg>
                  </div>
                </div>
                {/* Thumbnail real de YouTube */}
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.titulo[lang]}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
                  }}
                />
                {/* Overlay oscuro */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Info del video */}
              <h3 className="font-display text-xl font-bold text-bone mb-2 group-hover:text-gold-400 transition-colors">
                {video.titulo[lang]}
              </h3>
              <p className="text-bone/60 text-sm leading-relaxed">
                {video.descripcion[lang]}
              </p>
            </motion.a>
          ))}
        </div>

        {/* CTA - Ver canal completo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://www.youtube.com/@FlavioRobatto"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold group inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            {t.cta}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
