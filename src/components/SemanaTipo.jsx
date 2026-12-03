import { useState } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";

// Semana tipo basada en el método del área física (orientación del día por periodización táctica).
// carga: 0 libre · 1 baja · 2 media · 3 alta · 4 partido (cualitativa, no es un valor medido)
const DIAS = {
  es: [
    { dia: "Lunes", corto: "Lun", md: "MD+1", ori: "Recuperación", carga: 1,
      obj: "Recuperar a los que jugaron y completar la carga de los que no.",
      campo: ["Titulares: regenerativo y movilidad", "Suplentes: compensatorio con carreras a alta velocidad para completar la semana"],
      gym: ["Titulares: movilidad y gemelo", "Suplentes: fuerza de mantenimiento"] },
    { dia: "Martes", corto: "Mar", md: "MD+2", ori: "Descanso", carga: 0,
      obj: "Día libre para el plantel. El cuerpo técnico analiza el partido y cierra el plan de la semana.",
      campo: [], gym: [] },
    { dia: "Miércoles", corto: "Mié", md: "MD-4", ori: "Fuerza", carga: 3,
      obj: "El día de mayor tensión: fuerza pesada lejos del partido, a unas 72 horas.",
      campo: ["Juegos reducidos con muchas acciones de fuerza: aceleraciones, frenadas y duelos"],
      gym: ["Bloques por patrón: fuerza → pliometría → desaceleración → asistido", "Carga regulada por esfuerzo percibido y velocidad de ejecución"] },
    { dia: "Jueves", corto: "Jue", md: "MD-3", ori: "Estructura", carga: 3,
      obj: "El día de volumen: el juego en su estructura completa y en espacios amplios.",
      campo: ["Partido condicionado 11 vs 11 en espacios grandes", "Resistencia: tempo y carreras a alta velocidad"],
      gym: ["Preventivo y core"] },
    { dia: "Viernes", corto: "Vie", md: "MD-2", ori: "Velocidad", carga: 2,
      obj: "Velocidad máxima con fatiga baja y el plan de partido en la cancha.",
      campo: ["Sprints y velocidad máxima", "Ataques posicionales y plan de partido"],
      gym: ["Activación previa al sprint"] },
    { dia: "Sábado", corto: "Sáb", md: "MD-1", ori: "Activación", carga: 1,
      obj: "Llegar frescos, activados y con el plan claro.",
      campo: ["Activación y velocidad de reacción", "Balón parado y repaso del plan"],
      gym: [] },
    { dia: "Domingo", corto: "Dom", md: "MD", ori: "Partido", carga: 4,
      obj: "Competir. Todo lo de la semana apunta a este día.",
      campo: ["Partido"], gym: [] },
  ],
  en: [
    { dia: "Monday", corto: "Mon", md: "MD+1", ori: "Recovery", carga: 1,
      obj: "Recover those who played and top up the load of those who didn't.",
      campo: ["Starters: regenerative work and mobility", "Subs: compensatory session with high-speed running to complete the week"],
      gym: ["Starters: mobility and calves", "Subs: maintenance strength"] },
    { dia: "Tuesday", corto: "Tue", md: "MD+2", ori: "Rest", carga: 0,
      obj: "Day off for the squad. The staff analyzes the match and closes the week's plan.",
      campo: [], gym: [] },
    { dia: "Wednesday", corto: "Wed", md: "MD-4", ori: "Strength", carga: 3,
      obj: "The highest-tension day: heavy strength far from the match, about 72 hours out.",
      campo: ["Small-sided games with many strength actions: accelerations, braking and duels"],
      gym: ["Blocks by pattern: strength → plyometrics → deceleration → assisted", "Load regulated by perceived effort and lifting velocity"] },
    { dia: "Thursday", corto: "Thu", md: "MD-3", ori: "Structure", carga: 3,
      obj: "The volume day: the game in its full structure and in large spaces.",
      campo: ["Conditioned 11 v 11 in large spaces", "Endurance: tempo and high-speed running"],
      gym: ["Prevention and core"] },
    { dia: "Friday", corto: "Fri", md: "MD-2", ori: "Speed", carga: 2,
      obj: "Top speed with low fatigue, and the match plan on the pitch.",
      campo: ["Sprints and maximum speed", "Positional attacks and match plan"],
      gym: ["Pre-sprint activation"] },
    { dia: "Saturday", corto: "Sat", md: "MD-1", ori: "Activation", carga: 1,
      obj: "Arrive fresh, activated and with a clear plan.",
      campo: ["Activation and reaction speed", "Set pieces and plan review"],
      gym: [] },
    { dia: "Sunday", corto: "Sun", md: "MD", ori: "Match", carga: 4,
      obj: "Compete. Everything in the week points to this day.",
      campo: ["Match"], gym: [] },
  ],
};

const COPY = {
  es: {
    eyebrow: "El método",
    title: <>Una semana <span className="italic text-gold-500">con intención.</span></>,
    lead: "Cada día tiene una orientación. Tocá un día para ver qué se trabaja en el campo y en el gimnasio.",
    carga: "Perfil de carga",
    niveles: ["Libre", "Baja", "Media", "Alta", "Partido"],
    campo: "Campo", gym: "Gimnasio",
    reglasT: "Reglas de la semana",
    reglas: [
      "La fuerza pesada va lejos del partido (MD-4).",
      "Las carreras a alta velocidad de la semana no superan 1,5 veces las del partido.",
      "Todos los días se mide: GPS, esfuerzo percibido y bienestar, en OpenBase.",
    ],
  },
  en: {
    eyebrow: "The method",
    title: <>A week <span className="italic text-gold-500">with intent.</span></>,
    lead: "Every day has an orientation. Tap a day to see what's done on the pitch and in the gym.",
    carga: "Load profile",
    niveles: ["Off", "Low", "Medium", "High", "Match"],
    campo: "Pitch", gym: "Gym",
    reglasT: "Rules of the week",
    reglas: [
      "Heavy strength stays far from the match (MD-4).",
      "Weekly high-speed running never exceeds 1.5 times the match's.",
      "Every day is measured: GPS, perceived effort and wellness, in OpenBase.",
    ],
  },
};

const ALTO = ["h-[6%]", "h-[30%]", "h-[55%]", "h-[80%]", "h-full"];

export default function SemanaTipo() {
  const { lang } = useLang();
  const t = COPY[lang];
  const dias = DIAS[lang];
  const [i, setI] = useState(2);
  const d = dias[i];

  return (
    <div>
      <div className="max-w-3xl mb-10">
        <div className="eyebrow mb-4">{t.eyebrow}</div>
        <h2 className="display-2 text-[clamp(1.75rem,4vw,3rem)] text-bone leading-[1.05]">{t.title}</h2>
        <p className="mt-4 text-bone/55">{t.lead}</p>
      </div>

      <div className="rounded-2xl border border-bone/10 bg-ink-950 overflow-hidden">
        {/* Perfil de carga: 7 columnas, entra en celular */}
        <div className="px-3 md:px-8 pt-5 md:pt-7">
          <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-3">{t.carga}</div>
          <div className="grid grid-cols-7 gap-1.5 md:gap-3">
            {dias.map((x, k) => {
              const on = k === i;
              return (
                <button key={x.md} type="button" onClick={() => setI(k)} className="group flex flex-col items-center" aria-pressed={on}>
                  <div className="relative w-full h-20 md:h-28 flex items-end">
                    <div className={`w-full rounded-t-md transition-all duration-500 ${ALTO[x.carga]} ${
                      x.carga === 4 ? (on ? "bg-gold-400" : "bg-gold-500/60") : on ? "bg-gold-500" : "bg-bone/15 group-hover:bg-bone/25"}`} />
                  </div>
                  <div className={`mt-2 text-[11px] md:text-xs font-semibold ${on ? "text-bone" : "text-bone/45"}`}>{x.corto}</div>
                  <div className={`text-[9px] md:text-[10px] tabular-nums mb-3 ${on ? "text-gold-400" : "text-bone/30"}`}>{x.md}</div>
                  <div className={`h-0.5 w-full rounded ${on ? "bg-gold-500" : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle del día */}
        <div key={i} className="border-t border-bone/10 p-5 md:p-8 animate-[semFade_0.35s_ease-out]">
          <style>{`@keyframes semFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
            <span className="font-display text-2xl md:text-3xl font-bold text-bone">{d.dia}</span>
            <span className="text-xs font-semibold tabular-nums text-gold-400">{d.md}</span>
            <span className="ml-auto px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.14em] border border-gold-500/50 text-gold-400 bg-gold-500/10">{d.ori}</span>
          </div>
          <p className="text-bone/70 leading-relaxed max-w-2xl">{d.obj}</p>

          {(d.campo.length > 0 || d.gym.length > 0) && (
            <div className="mt-6 grid md:grid-cols-2 gap-3 md:gap-4">
              {[[t.campo, d.campo], [t.gym, d.gym]].filter(([, l]) => l.length).map(([tit, l]) => (
                <div key={tit} className="rounded-xl bg-ink-900 border border-bone/5 p-4 md:p-5">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-3">{tit}</div>
                  <ul className="space-y-2">
                    {l.map((b) => (
                      <li key={b} className="flex gap-2.5 text-sm text-bone/75 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-500/70 flex-shrink-0" />{b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reglas */}
        <div className="border-t border-bone/10 bg-ink-900/60 p-5 md:p-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-4">{t.reglasT}</div>
          <ol className="grid md:grid-cols-3 gap-3 md:gap-6">
            {t.reglas.map((r, k) => (
              <li key={r} className="flex gap-3">
                <span className="font-display text-xl font-black text-gold-500/80 tabular-nums leading-none">0{k + 1}</span>
                <span className="text-sm text-bone/70 leading-relaxed">{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
