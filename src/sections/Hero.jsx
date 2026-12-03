import { useState } from "react";
import { Play } from "lucide-react";
import Recorrido90 from "../components/Recorrido90.jsx";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: {
    eyebrow: "Cuerpo Técnico · Flavio Robatto",
    h1: (
      <>
        Las formas<br />
        <span className="italic text-gold-500">importan.</span>
      </>
    ),
    lead:
      "Podemos cambiar estructuras, alturas, posiciones y estrategias. Lo que nunca negociamos son las formas, porque allí vive nuestra identidad.",
    cta1: "El proyecto en 90 segundos",
    cta2: "Contacto directo",
    proceso: "Último proceso",
    manual: "Manual del Modelo",
    kpis: [
      { value: "5", label: "Títulos como entrenador principal" },
      { value: "5", label: "Países" },
      { value: "257", label: "Partidos dirigidos" },
      { value: "67%", label: "Efectividad" },
    ],
  },
  en: {
    eyebrow: "Coaching Staff · Flavio Robatto",
    h1: (
      <>
        The way<br />
        <span className="italic text-gold-500">matters.</span>
      </>
    ),
    lead:
      "We can change structures, heights, positions and strategies. What we never negotiate is the way we play, because that is where our identity lives.",
    cta1: "The project in 90 seconds",
    cta2: "Direct contact",
    proceso: "Latest process",
    manual: "The Model Manual",
    kpis: [
      { value: "5", label: "Titles as head coach" },
      { value: "5", label: "Countries" },
      { value: "257", label: "Matches managed" },
      { value: "67%", label: "Win rate" },
    ],
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [tour, setTour] = useState(false);

  return (
    <section className="relative min-h-[100svh] bg-ink-900 overflow-hidden">
      {/* Fondo propio: negro, resplandor dorado y líneas de cancha */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(212,162,76,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(212,162,76,0.08),transparent_50%)]" />
        <svg className="absolute right-[-30%] md:right-[-6%] top-[8%] h-[85%] md:h-[92%] w-auto opacity-[0.10]" viewBox="0 0 380 600" fill="none" stroke="#D4A24C" strokeWidth="1.5">
          <rect x="10" y="10" width="360" height="580" />
          <line x1="10" y1="300" x2="370" y2="300" />
          <circle cx="190" cy="300" r="55" />
          <circle cx="190" cy="300" r="3" fill="#D4A24C" />
          <rect x="95" y="10" width="190" height="95" />
          <rect x="145" y="10" width="90" height="35" />
          <rect x="95" y="495" width="190" height="95" />
          <rect x="145" y="555" width="90" height="35" />
          <path d="M150 105 A55 55 0 0 0 230 105" />
          <path d="M150 495 A55 55 0 0 1 230 495" />
        </svg>
        <img
          src="/img/flavio/flavio-hero-recorte.webp"
          alt="Flavio Robatto"
          fetchpriority="high"
          className="hidden md:block absolute bottom-0 md:right-[2%] lg:right-[6%] md:h-[86%] w-auto max-w-none object-contain object-bottom select-none"
        />
        <img
          src="/img/flavio/flavio-hero-recorte.webp"
          alt=""
          fetchpriority="high"
          className="md:hidden absolute top-14 left-1/2 -translate-x-1/2 h-[54svh] w-auto max-w-none object-contain object-top select-none [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
        />
        <div className="md:hidden absolute inset-x-0 top-[28svh] bottom-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,11,0.85)_35%,rgba(10,10,11,0.97)_60%,rgba(10,10,11,0.97)_100%)]" />
        {/* Velos para leer el texto */}
                <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-ink-900 via-ink-900/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900 via-ink-900/70 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="relative container-x flex flex-col justify-between min-h-[100svh] pt-[44svh] pb-16 md:py-32">
        <div className="max-w-4xl md:pt-16">
          <div className="eyebrow mb-6">{t.eyebrow}</div>

          <h1 className="display-1 text-[clamp(2.75rem,8vw,7rem)] [text-shadow:_0_2px_12px_rgb(0_0_0_/_80%)]">
            {t.h1}
          </h1>

          <p className="mt-8 text-lg md:text-xl text-bone/70 max-w-2xl leading-relaxed">
            {t.lead}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => setTour(true)} className="btn-gold">
              <Play size={16} className="fill-current" /> {t.cta1}
            </button>
            <a href="#ultimo-proceso" className="btn-ghost max-md:text-sm max-md:px-4 max-md:py-2.5">{t.proceso}</a>
            <a href="/manual-modelo" className="btn-ghost max-md:text-sm max-md:px-4 max-md:py-2.5">{t.manual}</a>
            <a href="#contacto" className="btn-ghost max-md:text-sm max-md:px-4 max-md:py-2.5">{t.cta2}</a>
          </div>
        </div>

        {/* KPIs en la base */}
        <div className="relative z-10 mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-bone/10 rounded-2xl overflow-hidden">
          {t.kpis.map((k) => (
            <div key={k.label} className="bg-ink-900/80 backdrop-blur p-5 md:p-7">
              <div className="font-display font-black text-4xl md:text-6xl text-bone leading-none tracking-tightest">
                {k.value}
              </div>
              <div className="mt-2 text-[11px] md:text-xs uppercase tracking-[0.18em] text-bone/60">
                {k.label}
              </div>
            </div>
          ))}
        </div>
      </div>
      {tour && <Recorrido90 onClose={() => setTour(false)} />}
    </section>
  );
}
