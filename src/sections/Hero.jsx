import { useEffect, useState } from "react";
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
  pt: {
    eyebrow: "Comissão Técnica · Flavio Robatto",
    h1: (
      <>
        A forma<br />
        <span className="italic text-gold-500">importa.</span>
      </>
    ),
    lead:
      "Podemos mudar estruturas, alturas, posições e estratégias. O que nunca negociamos é a forma, porque é nela que vive a nossa identidade.",
    cta1: "O projeto em 90 segundos",
    cta2: "Contato direto",
    proceso: "Último processo",
    manual: "Manual do Modelo",
    kpis: [
      { value: "5", label: "Títulos como treinador principal" },
      { value: "5", label: "Países" },
      { value: "257", label: "Jogos dirigidos" },
      { value: "67%", label: "Aproveitamento" },
    ],
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [tour, setTour] = useState(false);
  useEffect(() => {
    const chk = () => { if (window.location.hash === "#tour") { setTour(true); history.replaceState(null, "", "/"); } };
    chk();
    window.addEventListener("hashchange", chk);
    return () => window.removeEventListener("hashchange", chk);
  }, []);

  const flecha = (
    <svg viewBox="0 0 160 60" className="w-full h-auto overflow-visible" fill="none" aria-hidden="true">
      <path d="M155 40 C 115 52, 70 50, 12 22" stroke="#D4A24C" strokeWidth="2.2" strokeDasharray="7 6" className="hero-pase" />
      <path d="M22 14 L10 21 L23 29" stroke="#D4A24C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <section className="relative min-h-[100svh] bg-ink-900 overflow-hidden">
      <style>{`
        .hero-pase { stroke-dashoffset: 120; animation: heroPase 1.4s 0.6s ease-out forwards; opacity: 0; }
        @keyframes heroPase { to { stroke-dashoffset: 0; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .hero-pase { animation: none; opacity: 1; stroke-dashoffset: 0; } }
      `}</style>

      {/* Fondo propio: la pizarra en dorado tenue */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(212,162,76,0.16),transparent_45%)] md:bg-[radial-gradient(ellipse_at_78%_40%,rgba(212,162,76,0.20),transparent_55%)]" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.09]" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#D4A24C" strokeWidth="1.4">
          <rect x="40" y="60" width="1360" height="800" />
          <line x1="720" y1="60" x2="720" y2="860" />
          <circle cx="720" cy="460" r="95" />
          <rect x="1180" y="250" width="220" height="420" />
          <rect x="1310" y="360" width="90" height="200" />
          <rect x="40" y="250" width="220" height="420" />
          <g fill="#D4A24C" stroke="none">
            <circle cx="430" cy="300" r="9" /><circle cx="470" cy="610" r="9" /><circle cx="610" cy="455" r="9" />
            <circle cx="880" cy="330" r="9" /><circle cx="900" cy="590" r="9" /><circle cx="1040" cy="460" r="9" />
          </g>
          <path d="M430 300 L610 455 L880 330" strokeDasharray="8 8" />
          <path d="M610 455 L900 590 L1040 460" strokeDasharray="8 8" />
        </svg>
        {/* Compu: Flavio a la derecha, señalando el título */}
        <div className="hidden md:block absolute bottom-0 md:right-[-10%] lg:right-[6%] xl:right-[14%] md:h-[76%] lg:h-[86%] aspect-[1024/2051]">
          <img src="/img/flavio/flavio-hero.webp" alt="Flavio Robatto" fetchpriority="high" className="absolute inset-0 w-full h-full object-contain object-bottom select-none" />
        </div>
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-ink-900 via-ink-900/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900 via-ink-900/70 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="relative container-x flex flex-col justify-between min-h-[100svh] pt-16 pb-14 md:py-32">
        <div className="max-w-4xl md:pt-16">
          {/* Celular: el título al lado de Flavio, que lo señala */}
          <div className="md:hidden relative h-[60svh] -mx-5">
            <div className="absolute bottom-0 right-[-4%] h-full aspect-[1024/2051]">
              <img src="/img/flavio/flavio-hero.webp" alt="Flavio Robatto" fetchpriority="high" className="absolute inset-0 w-full h-full object-contain object-bottom select-none [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)]" />
            </div>
            <div className="relative z-10 px-5 pt-[2svh] max-w-[64%]">
              <div className="eyebrow mb-4 leading-relaxed">{t.eyebrow}</div>
              <h1 className="display-1 text-[clamp(2.6rem,13vw,3.6rem)] leading-[0.95] [text-shadow:_0_2px_12px_rgb(0_0_0_/_80%)]">{t.h1}</h1>
            </div>
          </div>

          {/* Compu */}
          <div className="hidden md:block">
            <div className="eyebrow mb-6">{t.eyebrow}</div>
            <h1 className="display-1 text-[clamp(2.75rem,8vw,7rem)] [text-shadow:_0_2px_12px_rgb(0_0_0_/_80%)]">{t.h1}</h1>
          </div>

          <p className="mt-6 md:mt-8 text-lg md:text-xl text-bone/70 max-w-2xl leading-relaxed">
            {t.lead}
          </p>

          <div className="mt-8 md:mt-10 flex flex-wrap gap-3">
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
