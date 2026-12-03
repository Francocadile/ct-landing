import { useState } from "react";
import { semanaTipo } from "../data/modelo";
import { useLang } from "../i18n/LanguageContext.jsx";

const COLOR = {
  emerald: "bg-emerald-500", sky: "bg-sky-500", orange: "bg-orange-500", rose: "bg-rose-500",
  amber: "bg-amber-500", lime: "bg-lime-500", fuchsia: "bg-fuchsia-500",
};

const COPY = {
  es: { eyebrow: "Microciclo", title: "Semana tipo", lead: "Tocá un día para ver cómo se organiza. MD es el día de partido." },
  en: { eyebrow: "Microcycle", title: "Standard week", lead: "Tap a day to see how it's organized. MD is match day." },
};

export default function SemanaTipo() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [dia, setDia] = useState(semanaTipo.length - 1);
  const d = semanaTipo[dia];
  return (
    <div>
      <div className="max-w-3xl mb-10">
        <div className="eyebrow mb-4">{t.eyebrow}</div>
        <h3 className="font-display text-3xl md:text-4xl font-bold text-bone mb-3">{t.title}</h3>
        <p className="text-bone/55">{t.lead}</p>
      </div>
      <div className="rounded-2xl border border-bone/10 bg-ink-950 overflow-hidden">
        <div className="grid grid-cols-7">
          {semanaTipo.map((s, i) => (
            <button
              key={s.dia}
              type="button"
              onClick={() => setDia(i)}
              className={`relative py-4 md:py-6 text-center border-r last:border-r-0 border-bone/10 transition-colors ${dia === i ? "bg-ink-800" : "hover:bg-ink-900"}`}
            >
              <div className={`text-[10px] md:text-xs uppercase tracking-[0.15em] ${dia === i ? "text-bone" : "text-bone/45"}`}>
                <span className="md:hidden">{s.dia.slice(0, 3)}</span>
                <span className="hidden md:inline">{s.dia}</span>
              </div>
              <div className={`mt-2 inline-block text-[10px] md:text-xs font-bold tabular-nums px-1.5 md:px-2 py-0.5 rounded ${dia === i ? "text-ink-900 " + (COLOR[s.carga?.color] || "bg-gold-500") : "text-bone/60 bg-bone/5"}`}>
                {s.carga?.nota}
              </div>
              {dia === i && <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-gold-500" />}
            </button>
          ))}
        </div>
        <div key={dia} className="p-6 md:p-8 border-t border-bone/10 animate-[fadeIn_0.4s_ease-out]">
          <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
          <div className="flex items-baseline gap-3 mb-5">
            <div className="font-display text-2xl font-bold text-bone">{d.dia}</div>
            <div className="text-sm text-gold-500 font-semibold tabular-nums">{d.carga?.nota}</div>
          </div>
          <ol className="grid md:grid-cols-2 gap-3">
            {d.bloques.map((b, i) => (
              <li key={b} className="flex gap-3 items-start bg-ink-900 rounded-xl p-4 border border-bone/5">
                <span className="font-display font-black text-gold-500/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-bone/75 text-sm leading-relaxed">{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
