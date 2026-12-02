import { useState } from "react";
import { MEDIA, TRAINING, TRAINING_LISTS } from "../data/media";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: {
    eyebrow: "Contenido",
    title: (
      <>
        Material<br />
        <span className="italic text-gold-500">audiovisual.</span>
      </>
    ),
    lead: "Videos, análisis tácticos y entrenamientos del cuerpo técnico.",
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
    lead: "Videos, tactical analysis and training sessions from the coaching staff.",
    training: "Recent training",
    trainingLead: "Day-to-day drills and field tasks.",
    videos: "videos",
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
        {video.tag && <div className="text-[10px] uppercase tracking-[0.18em] text-gold-500 mb-1.5">{video.tag}</div>}
        <h3 className="font-display text-lg font-bold text-bone leading-tight line-clamp-2 group-hover:text-gold-500 transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
}

export default function Media() {
  const { lang } = useLang();
  const t = COPY[lang];
  const title = (v) => (lang === "en" ? v.title_en ?? v.title : v.title);
  const [playing, setPlaying] = useState(null);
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEDIA.map((video) => (
            <VideoCard key={video.url} video={video} title={title(video)} playing={playing === video.url} onPlay={() => setPlaying(video.url)} />
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-bone">{t.training}</h3>
            <p className="text-bone/50 mt-2">{t.trainingLead}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {TRAINING_LISTS.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-bone/15 text-xs text-bone/70 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                {title(l)} <span className="text-bone/40">· {l.count} {t.videos}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAINING.map((video) => (
            <VideoCard key={video.url} video={video} title={title(video)} playing={playing === video.url} onPlay={() => setPlaying(video.url)} />
          ))}
        </div>
      </div>
    </section>
  );
}
