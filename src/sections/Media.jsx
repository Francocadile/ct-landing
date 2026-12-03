import { useState } from "react";
import { MEDIA, CHANNEL_URL } from "../data/media";
import { EJERCICIOS } from "../data/ejercicios.js";
import { useLang, tx } from "../i18n/LanguageContext.jsx";

const TAGS_PT = { "Sesión de entrenamiento": "Sessão de treino", "Juego posicional": "Jogo posicional", "Pretemporada · Águilas Doradas": "Pré-temporada · Águilas Doradas" };
const tagTxt = (tag, lang) => (lang === "pt" ? TAGS_PT[tag] ?? tag : tag);

const GRUPOS = [
  { id: "todos", es: "Todos", en: "All", pt: "Todos" },
  { id: "ofensiva", es: "Organización ofensiva", en: "Attacking organization", pt: "Organização ofensiva", cats: ["posesion", "progresion", "finalizacion"] },
  { id: "defensiva", es: "Presión y organización defensiva", en: "Pressing and defensive organization", pt: "Pressão e organização defensiva", cats: ["presion", "defensa"] },
];
const ytId = (url) => (url.match(/[?&]v=([^&]+)/) || [])[1];
const catsDe = (url) => EJERCICIOS.find((e) => e.id === ytId(url))?.cats ?? [];
const MAS = { es: "Biblioteca de ejercicios con fichas", en: "Drill library with full cards", pt: "Biblioteca de exercícios com fichas" };

const COPY = {
  es: {
    eyebrow: "Contenido",
    title: (
      <>
        Material<br />
        <span className="italic text-gold-500">audiovisual.</span>
      </>
    ),
    lead: "Sesiones de entrenamiento recientes: así se entrena la idea.",
    canal: "Ver todas las sesiones en YouTube",
    training: "Entrenamientos recientes",
    trainingLead: "Ejercicios y tareas de campo del día a día.",
    videos: "videos",
  },
  en: {
    eyebrow: "Content",
    title: (
      <>
        Video<br />
        <span className="italic text-gold-500">material.</span>
      </>
    ),
    lead: "Recent training sessions: this is how the idea is trained.",
    canal: "See all sessions on YouTube",
    training: "Recent training",
    trainingLead: "Day-to-day drills and field tasks.",
    videos: "videos",
  },
  pt: {
    eyebrow: "Conteúdo",
    title: (
      <>
        Material<br />
        <span className="italic text-gold-500">audiovisual.</span>
      </>
    ),
    lead: "Treinos recentes: assim se treina a ideia.",
    canal: "Ver todas as sessões no YouTube",
    training: "Treinos recentes",
    trainingLead: "Exercícios e tarefas de campo do dia a dia.",
    videos: "vídeos",
  },
};

function getYTId(url) {
  const m = url.match(/[?&]v=([^&]+)/);
  return m ? m[1] : null;
}
function getYTThumb(url) {
  const id = getYTId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

function VideoCard({ video, title, playing, onPlay }) {
  const { lang } = useLang();
  const id = getYTId(video.url);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onPlay}
      onKeyDown={(e) => e.key === "Enter" && onPlay()}
      className={`group block bg-ink-800 rounded-2xl overflow-hidden border transition-all hover:shadow-glow cursor-pointer ${playing ? "border-gold-500/60" : "border-bone/10 hover:border-gold-500/40"}`}
    >
      <div className="aspect-video bg-ink-950 relative overflow-hidden">
        {playing && id ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {getYTThumb(video.url) && (
              <img
                src={getYTThumb(video.url)}
                alt={title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 rounded-full bg-gold-500/90 backdrop-blur flex items-center justify-center">
                <svg className="w-6 h-6 text-ink-900 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="p-5">
        {video.tag && <div className="text-[10px] uppercase tracking-[0.18em] text-gold-500 mb-1.5">{tagTxt(video.tag, lang)}</div>}
        <h3 className="font-display text-lg font-bold text-bone leading-tight line-clamp-2 group-hover:text-gold-500 transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
}

export default function Media() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const title = (v) => tx(v, "title", lang);
  const [playing, setPlaying] = useState(null);
  const [grupo, setGrupo] = useState("todos");
  const g = GRUPOS.find((x) => x.id === grupo);
  const lista = MEDIA.filter((v) => !g.cats || catsDe(v.url).some((c) => g.cats.includes(c)));
  return (
    <section id="media" className="bg-ink-900 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">
        <div className="max-w-3xl mb-16">
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-6 text-lg text-bone/60 max-w-xl">
            {t.lead}
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
          {GRUPOS.map((x) => (
            <button key={x.id} type="button" onClick={() => setGrupo(x.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm border whitespace-nowrap transition-colors ${grupo === x.id ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500"}`}>
              {x[lang] ?? x.es}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lista.map((video) => (
            <VideoCard key={video.url} video={video} title={title(video)} playing={playing === video.url} onPlay={() => setPlaying(video.url)} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="/ejercicios" className="btn-gold text-sm">{MAS[lang] ?? MAS.es} →</a>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">{t.canal}</a>
        </div>
      </div>
    </section>
  );
}
