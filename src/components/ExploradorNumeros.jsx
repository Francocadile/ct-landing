import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SEASONS } from "../data/results";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: {
    title: "Efectividad por temporada",
    todos: "Todos",
    nota: "Efectividad = (G + E/2) / PJ. Fuente: registros del cuerpo técnico. Actualizado: diciembre 2026.",
    pj: "PJ",
  },
  en: {
    title: "Win rate by season",
    todos: "All",
    nota: "Win rate = (W + D/2) / MP. Source: coaching staff records. Updated: December 2026.",
    pj: "MP",
  },
  pt: {
    title: "Aproveitamento por temporada",
    todos: "Todos",
    nota: "Aproveitamento = (V + E/2) / J. Fonte: registros da comissão técnica. Atualizado: dezembro de 2026.",
    pj: "J",
  },
};

export default function ExploradorNumeros() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [club, setClub] = useState(null);

  const temporadas = useMemo(() => {
    return SEASONS.filter((s) => s.team !== "GLOBAL PROCESO" && (s.stats?.pj ?? 0) > 0)
      .map((s) => {
        const { pj = 0, v = 0, e = 0 } = s.stats || {};
        return { ...s, eff: Math.round(((v + e * 0.5) / pj) * 100), pj };
      })
      .sort((a, b) => parseInt(a.year) - parseInt(b.year));
  }, []);

  const clubes = [...new Map(temporadas.map((s) => [s.team, s.logo])).entries()];
  const max = 100;

  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-bone">{t.title}</h3>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setClub(null)} className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${!club ? "border-gold-500/60 bg-gold-500/15 text-gold-400" : "border-bone/15 text-bone/60 hover:text-bone"}`}>{t.todos}</button>
          {clubes.map(([name, logo]) => (
            <button key={name} type="button" onClick={() => setClub(name)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${club === name ? "border-gold-500/60 bg-gold-500/15 text-gold-400" : "border-bone/15 text-bone/60 hover:text-bone"}`}>
              <img src={logo} alt="" className="w-4 h-4 object-contain" />{name}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-bone/10 bg-ink-800 p-5 md:p-8">
        {/* Celular: barras horizontales, de la más reciente a la más antigua */}
        <div className="md:hidden space-y-2.5">
          {[...temporadas].reverse().map((s) => {
            const on = !club || club === s.team;
            return (
              <div key={s.team + s.year} className={`flex items-center gap-3 transition-opacity ${on ? "" : "opacity-30"}`}>
                <img src={s.logo} alt="" className="w-6 h-6 object-contain flex-shrink-0" />
                <div className="w-14 flex-shrink-0">
                  <div className="text-[11px] text-bone/70 tabular-nums leading-tight">{String(s.year).replace("2025 - 2026", "25-26")}</div>
                  <div className="text-[9px] text-bone/35 tabular-nums">{s.pj} {t.pj}</div>
                </div>
                <div className="flex-1 h-2.5 rounded-full bg-bone/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold-700 to-gold-400" style={{ width: `${s.eff}%` }} />
                </div>
                <div className="w-10 text-right text-sm font-bold tabular-nums text-gold-400">{s.eff}%</div>
              </div>
            );
          })}
        </div>
        <div className="hidden md:flex relative h-56 md:h-64 items-end gap-2 md:gap-4">
          {[25, 50, 75].map((g) => (
            <div key={g} className="absolute left-0 right-0 border-t border-dashed border-bone/10" style={{ bottom: `${g}%` }}>
              <span className="absolute -top-2.5 left-0 text-[9px] text-bone/30 tabular-nums">{g}%</span>
            </div>
          ))}
          {temporadas.map((s, i) => {
            const on = !club || club === s.team;
            return (
              <div key={s.team + s.year} className="relative flex-1 h-full flex flex-col justify-end items-center group">
                <div className={`text-[11px] md:text-sm font-bold tabular-nums mb-1 transition-opacity ${on ? "text-gold-400" : "text-bone/20"}`}>{s.eff}%</div>
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(s.eff / max) * 82}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06 }}
                  className={`w-full max-w-[56px] rounded-t-md transition-colors ${on ? "bg-gradient-to-t from-gold-700 to-gold-400" : "bg-bone/10"}`}
                />
                <div className="absolute -bottom-0 translate-y-full pt-2 text-center w-full">
                  <img src={s.logo} alt={s.team} className={`w-5 h-5 md:w-6 md:h-6 mx-auto object-contain transition-opacity ${on ? "opacity-90" : "opacity-25"}`} />
                  <div className={`text-[9px] md:text-[10px] tabular-nums mt-1 ${on ? "text-bone/60" : "text-bone/25"}`}>{String(s.year).replace("2025 - 2026", "25-26")}</div>
                  <div className={`text-[9px] tabular-nums ${on ? "text-bone/35" : "text-bone/15"}`}>{s.pj} {t.pj}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hidden md:block h-16" />
        <p className="mt-5 md:mt-0 text-[11px] text-bone/40 border-t border-bone/10 pt-4">{t.nota}</p>
      </div>
    </div>
  );
}
