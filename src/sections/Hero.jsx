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
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img
          src="/img/flavio/flavio-hero.jpg"
          alt="Flavio Robatto"
          className="w-full h-full object-cover object-center md:object-[75%_center] opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-ink-900/40 to-transparent md:from-ink-900/85 md:via-ink-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-transparent to-transparent" />
      </div>

      {/* Contenido */}
      <div className="relative container-x flex flex-col justify-between min-h-[100svh] py-28 md:py-32">
        <div className="max-w-4xl pt-8 md:pt-16">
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
            <a href="#ultimo-proceso" className="btn-ghost">{t.proceso}</a>
            <a href="/manual-modelo" className="btn-ghost">{t.manual}</a>
            <a href="#contacto" className="btn-ghost">{t.cta2}</a>
          </div>
        </div>

        {/* KPIs en la base */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-bone/10 rounded-2xl overflow-hidden">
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
