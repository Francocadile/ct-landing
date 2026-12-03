import { useEffect, useRef } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { FLAVIO_TIMELINE } from "../data/experience";

const CLUBS = [
  { name: "Águilas Doradas", logo: "/img/clubs/aguilas-doradas.png", country: { es: "Colombia", en: "Colombia", pt: "Colômbia" } },
  { name: "Bolívar", logo: "/img/clubs/bolivar.png", country: { es: "Bolivia", en: "Bolivia", pt: "Bolívia" } },
  { name: "Millonarios", logo: "/img/clubs/millonarios.png", country: { es: "Colombia", en: "Colombia", pt: "Colômbia" } },
  { name: "Barcelona SC", logo: "/img/clubs/barcelona-sc.png", country: { es: "Ecuador", en: "Ecuador", pt: "Equador" } },
  { name: "Cúcuta Deportivo", logo: "/img/clubs/cucuta-deportivo.png", country: { es: "Colombia", en: "Colombia", pt: "Colômbia" } },
  { name: "Atlético Huila", logo: "/img/clubs/atletico-huila.png", country: { es: "Colombia", en: "Colombia", pt: "Colômbia" } },
  { name: "Nacional Potosí", logo: "/img/clubs/nacional-potosi.png", country: { es: "Bolivia", en: "Bolivia", pt: "Bolívia" } },
  { name: "Jaguares", logo: "/img/clubs/jaguares-fc.png", country: { es: "Colombia", en: "Colombia", pt: "Colômbia" } },
  { name: "Alianza Atlético Sullana", logo: "/img/clubs/alianza-atletico.png", country: { es: "Perú", en: "Peru", pt: "Peru" } },
];

const PAIS = { Ecuador: { en: "Ecuador", pt: "Equador" }, Colombia: { en: "Colombia", pt: "Colômbia" }, "Perú": { en: "Peru", pt: "Peru" }, Bolivia: { en: "Bolivia", pt: "Bolívia" }, Argentina: { en: "Argentina", pt: "Argentina" } };
const pais = (c, lang) => PAIS[c]?.[lang] ?? c;

const COPY = {
  es: {
    eyebrow: "Trayectoria",
    title: (
      <>
        Clubes en los que<br />
        trabajó el cuerpo técnico
      </>
    ),
    timeline: "Recorrido",
    dt: "Director técnico",
    at: "Asistente técnico",
    hoy: "Hoy",
  },
  en: {
    eyebrow: "Career",
    title: (
      <>
        Clubs where the<br />
        coaching staff has worked
      </>
    ),
    timeline: "Career path",
    dt: "Head coach",
    at: "Assistant coach",
    hoy: "Now",
  },
  pt: {
    eyebrow: "Trajetória",
    title: (
      <>
        Clubes onde a<br />
        comissão técnica trabalhou
      </>
    ),
    timeline: "Trajetória",
    dt: "Treinador principal",
    at: "Auxiliar técnico",
    hoy: "Hoje",
  },
};

export default function ClubsWorked() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const tl = useRef(null);
  useEffect(() => { if (tl.current) tl.current.scrollLeft = tl.current.scrollWidth; }, []);

  return (
    <section id="clubes" className="bg-ink-900 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">
        <div className="max-w-3xl mb-16">
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {CLUBS.map((club) => (
            <div
              key={club.name}
              className="bg-ink-900 hover:bg-ink-800 transition-colors p-4 md:p-8 flex flex-col items-center justify-center min-h-[150px] md:min-h-[180px] group"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-4">
                <img
                  src={club.logo}
                  alt={club.name}
                  className="max-w-full max-h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="font-display font-semibold text-bone text-sm md:text-base text-center leading-tight">
                {club.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-bone/40 mt-1">
                {club.country[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Línea de tiempo */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-bone">{t.timeline}</h3>
            <div className="hidden md:flex items-center gap-4 text-[11px] text-bone/50">
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gold-500" />{t.dt}</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full border border-bone/50" />{t.at}</span>
            </div>
          </div>
          <div ref={tl} className="hidden md:block relative overflow-x-auto pb-4 [scrollbar-width:thin]">
            <ol className="relative flex min-w-max gap-0">
              <div className="absolute left-0 right-0 top-[38px] h-px bg-gradient-to-r from-bone/10 via-gold-500/50 to-gold-500" />
              {FLAVIO_TIMELINE.map((c, i) => {
                const y1 = String(c.start).slice(0, 4);
                const y2 = c.end ? String(c.end).slice(0, 4) : null;
                const dt = c.role === "Director Técnico";
                const actual = !c.end;
                return (
                  <li key={c.team + c.start} className="relative w-36 md:w-40 flex-shrink-0 px-2 text-center group">
                    <div className="text-[11px] tabular-nums text-bone/45 h-5">{y1}{y2 && y2 !== y1 ? `–${y2.slice(2)}` : ""}{actual ? ` · ${t.hoy}` : ""}</div>
                    <div className="relative mx-auto mt-2 w-7 h-7 flex items-center justify-center">
                      <span className={`w-3.5 h-3.5 rounded-full ${dt ? "bg-gold-500" : "bg-ink-900 border border-bone/50"} ${actual ? "ring-4 ring-gold-500/25" : ""}`} />
                    </div>
                    <div className={`mt-3 mx-auto w-14 h-14 rounded-xl flex items-center justify-center ring-1 ${actual ? "bg-ink-800 ring-gold-500/50" : "bg-ink-950 ring-bone/10"} group-hover:ring-gold-500/50 transition`}>
                      <img src={c.logo} alt="" className="w-9 h-9 object-contain" loading="lazy" />
                    </div>
                    <div className={`mt-3 text-sm font-semibold leading-tight ${actual ? "text-gold-400" : "text-bone"}`}>{c.team}</div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-bone/40 mt-1">{dt ? t.dt : t.at}</div>
                    <div className="text-[10px] text-bone/35 mt-0.5">{pais(c.country, lang)}</div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Celular: vertical, del presente hacia atrás */}
          <ol className="md:hidden relative border-l border-gold-500/30 ml-3 space-y-5">
            {[...FLAVIO_TIMELINE].reverse().map((c) => {
              const y1 = String(c.start).slice(0, 4);
              const y2 = c.end ? String(c.end).slice(0, 4) : null;
              const dt = c.role === "Director Técnico";
              const actual = !c.end;
              return (
                <li key={c.team + c.start} className="relative pl-6">
                  <span className={`absolute -left-[7px] top-4 w-3.5 h-3.5 rounded-full ${dt ? "bg-gold-500" : "bg-ink-900 border border-bone/50"} ${actual ? "ring-4 ring-gold-500/25" : ""}`} />
                  <div className={`flex items-center gap-3 rounded-xl p-3 ${actual ? "bg-ink-800 ring-1 ring-gold-500/40" : "bg-ink-950 ring-1 ring-bone/10"}`}>
                    <img src={c.logo} alt="" className="w-9 h-9 object-contain flex-shrink-0" loading="lazy" />
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold leading-tight ${actual ? "text-gold-400" : "text-bone"}`}>{c.team}</div>
                      <div className="text-[11px] text-bone/45 mt-0.5">{dt ? t.dt : t.at} · {pais(c.country, lang)}</div>
                    </div>
                    <div className="ml-auto text-[11px] tabular-nums text-bone/50 text-right flex-shrink-0">{y1}{y2 && y2 !== y1 ? `–${y2.slice(2)}` : ""}{actual ? <div className="text-gold-400">{t.hoy}</div> : null}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
