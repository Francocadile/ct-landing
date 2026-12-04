import { useState } from "react";
import { Target, Brain, Dumbbell } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

// Semana tipo basada en el método del área física (orientación del día por periodización táctica).
// carga: 0 libre · 1 baja · 2 media · 3 alta · 4 partido (cualitativa, no es un valor medido)
const DIAS = {
  es: [
    { dia: "Lunes", corto: "Lun", md: "MD+1", ori: "Descanso", carga: 0,
      obj: "Día libre para el plantel. El cuerpo técnico analiza el rendimiento del partido.",
      tac: ["Análisis de rendimiento del partido"], cog: [], fis: ["Entrenamiento compensatorio individual"] },
    { dia: "Martes", corto: "Mar", md: "MD+2", ori: "Recuperación", carga: 1,
      obj: "Recuperar a los que jugaron y completar la carga de los que no.",
      tac: ["Partido condicionado (suplentes)", "Regenerativo (titulares)"],
      cog: ["Entrenamiento de campo visual"],
      fis: ["Fuerza core · propiocepción dinámica · excéntricos"] },
    { dia: "Miércoles", corto: "Mié", md: "MD-4", ori: "Fuerza", carga: 3,
      obj: "El día de mayor tensión, lejos del partido: fuerza pesada a unas 72 horas.",
      tac: ["Reducido orientado al sistema de juego"],
      cog: ["Memoria en circuito de pases"],
      fis: ["Fuerza-potencia neuromuscular con contrastes", "Bloques: fuerza → pliometría → desaceleración → asistido"] },
    { dia: "Jueves", corto: "Jue", md: "MD-3", ori: "Estructura", carga: 3,
      obj: "El día de volumen: el juego en su estructura completa y con las consignas del modelo.",
      tac: ["Fútbol con consignas en espacios amplios"],
      cog: ["Senso-perceptivo · estímulo auditivo"],
      fis: ["Fuerza core · propiocepción dinámica", "Resistencia: tempo y carreras a alta velocidad"] },
    { dia: "Viernes", corto: "Vie", md: "MD-2", ori: "Velocidad", carga: 2,
      obj: "Velocidad máxima con fatiga baja y el plan contra el rival en la cancha.",
      tac: ["Finalizaciones y transiciones", "Acciones específicas según el rival"],
      cog: ["Toma de decisiones · definición"],
      fis: ["Circuito neuromuscular · velocidad máxima"] },
    { dia: "Sábado", corto: "Sáb", md: "MD-1", ori: "Activación", carga: 1,
      obj: "Llegar frescos, unidos y con el plan claro.",
      tac: ["Repaso: salidas, laterales y balón parado"],
      cog: ["Socio-afectivo · juegos en equipo"],
      fis: ["Activación neuromuscular"] },
    { dia: "Domingo", corto: "Dom", md: "MD", ori: "Partido", carga: 4,
      obj: "Competir. Todo lo de la semana apunta a este día.",
      tac: ["Competencia"], cog: [], fis: [] },
  ],
  en: [
    { dia: "Monday", corto: "Mon", md: "MD+1", ori: "Rest", carga: 0,
      obj: "Day off for the squad. The staff analyzes the match performance.",
      tac: ["Match performance analysis"], cog: [], fis: ["Individual compensatory training"] },
    { dia: "Tuesday", corto: "Tue", md: "MD+2", ori: "Recovery", carga: 1,
      obj: "Recover those who played and top up the load of those who didn't.",
      tac: ["Conditioned game (subs)", "Regenerative session (starters)"],
      cog: ["Visual field training"],
      fis: ["Core strength · dynamic proprioception · eccentrics"] },
    { dia: "Wednesday", corto: "Wed", md: "MD-4", ori: "Strength", carga: 3,
      obj: "The highest-tension day, far from the match: heavy strength about 72 hours out.",
      tac: ["Small-sided game oriented to the playing system"],
      cog: ["Memory in passing circuit"],
      fis: ["Neuromuscular strength-power with contrasts", "Blocks: strength → plyometrics → deceleration → assisted"] },
    { dia: "Thursday", corto: "Thu", md: "MD-3", ori: "Structure", carga: 3,
      obj: "The volume day: the game in its full structure and with the model's instructions.",
      tac: ["Football with instructions in large spaces"],
      cog: ["Sensory-perceptive · auditory stimulus"],
      fis: ["Core strength · dynamic proprioception", "Endurance: tempo and high-speed running"] },
    { dia: "Friday", corto: "Fri", md: "MD-2", ori: "Speed", carga: 2,
      obj: "Top speed with low fatigue, and the plan against the opponent on the pitch.",
      tac: ["Finishing and transitions", "Opponent-specific actions"],
      cog: ["Decision-making · finishing"],
      fis: ["Neuromuscular circuit · top speed"] },
    { dia: "Saturday", corto: "Sat", md: "MD-1", ori: "Activation", carga: 1,
      obj: "Arrive fresh, united and with a clear plan.",
      tac: ["Review: build-up, throw-ins and set pieces"],
      cog: ["Socio-affective · team games"],
      fis: ["Neuromuscular activation"] },
    { dia: "Sunday", corto: "Sun", md: "MD", ori: "Match", carga: 4,
      obj: "Compete. Everything in the week points to this day.",
      tac: ["Competition"], cog: [], fis: [] },
  ],
  pt: [
    { dia: "Segunda", corto: "Seg", md: "MD+1", ori: "Descanso", carga: 0,
      obj: "Folga para o grupo. A comissão analisa o rendimento da partida.",
      tac: ["Análise do rendimento da partida"], cog: [], fis: ["Compensatório individual"] },
    { dia: "Terça", corto: "Ter", md: "MD+2", ori: "Recuperação", carga: 1,
      obj: "Recuperar quem jogou e completar a carga de quem não jogou.",
      tac: ["Jogo condicionado (reservas)", "Regenerativo (titulares)"],
      cog: ["Treino do campo visual"],
      fis: ["Força de core · propriocepção dinâmica · excêntricos"] },
    { dia: "Quarta", corto: "Qua", md: "MD-4", ori: "Força", carga: 3,
      obj: "O dia de maior tensão, longe da partida: força pesada a cerca de 72 horas.",
      tac: ["Jogo reduzido orientado ao sistema de jogo"],
      cog: ["Memória em circuito de passes"],
      fis: ["Força-potência neuromuscular com contrastes", "Blocos: força → pliometria → frenagem → assistidos"] },
    { dia: "Quinta", corto: "Qui", md: "MD-3", ori: "Estrutura", carga: 3,
      obj: "O dia de volume: o jogo em sua estrutura completa e com as instruções do modelo.",
      tac: ["Futebol com instruções em espaços amplos"],
      cog: ["Sensoperceptivo · estímulo auditivo"],
      fis: ["Força de core · propriocepção dinâmica", "Resistência: tempo e corrida em alta velocidade"] },
    { dia: "Sexta", corto: "Sex", md: "MD-2", ori: "Velocidade", carga: 2,
      obj: "Velocidade máxima com pouca fadiga, e o plano contra o adversário no campo.",
      tac: ["Finalização e transições", "Ações específicas contra o adversário"],
      cog: ["Tomada de decisão · finalização"],
      fis: ["Circuito neuromuscular · velocidade máxima"] },
    { dia: "Sábado", corto: "Sáb", md: "MD-1", ori: "Ativação", carga: 1,
      obj: "Chegar descansados, unidos e com o plano claro.",
      tac: ["Revisão: saída de bola, laterais e bolas paradas"],
      cog: ["Socioafetivo · jogos em equipe"],
      fis: ["Ativação neuromuscular"] },
    { dia: "Domingo", corto: "Dom", md: "MD", ori: "Partida", carga: 4,
      obj: "Competir. Tudo na semana aponta para este dia.",
      tac: ["Competição"], cog: [], fis: [] },
  ],
};

const COPY = {
  es: {
    eyebrow: "El método",
    title: <>Una semana <span className="italic text-gold-500">con intención.</span></>,
    lead: "Cada día tiene una orientación. Tocá un día para ver qué se trabaja en lo táctico, lo cognitivo y lo físico.",
    carga: "Perfil de carga",
    niveles: ["Libre", "Baja", "Media", "Alta", "Partido"],
    tac: "Táctico", cog: "Cognitivo", fis: "Físico",
    reglasT: "Reglas de la semana",
    reglas: [
      "Todos los días hay trabajo compensatorio individual-grupal.",
      "La fuerza pesada va lejos del partido (MD-4).",
      "Las carreras a alta velocidad de la semana no superan 1,5 veces las del partido.",
      "Todos los días se mide: GPS, esfuerzo percibido y bienestar, en OpenBase.",
    ],
  },
  en: {
    eyebrow: "The method",
    title: <>A week <span className="italic text-gold-500">with intent.</span></>,
    lead: "Every day has an orientation. Tap a day to see the tactical, cognitive and physical work.",
    carga: "Load profile",
    niveles: ["Off", "Low", "Medium", "High", "Match"],
    tac: "Tactical", cog: "Cognitive", fis: "Physical",
    reglasT: "Rules of the week",
    reglas: [
      "Every day includes individual-group compensatory work.",
      "Heavy strength stays far from the match (MD-4).",
      "Weekly high-speed running never exceeds 1.5 times the match's.",
      "Every day is measured: GPS, perceived effort and wellness, in OpenBase.",
    ],
  },
  pt: {
    eyebrow: "O método",
    title: <>Uma semana <span className="italic text-gold-500">com intenção.</span></>,
    lead: "Cada dia tem uma orientação. Toque em um dia para ver o trabalho tático, cognitivo e físico.",
    carga: "Perfil de carga",
    niveles: ["Livre", "Baixa", "Média", "Alta", "Partida"],
    tac: "Tático", cog: "Cognitivo", fis: "Físico",
    reglasT: "Regras da semana",
    reglas: [
      "Todo dia inclui trabalho compensatório individual-grupal.",
      "A força pesada fica longe da partida (MD-4).",
      "A corrida em alta velocidade da semana nunca passa de 1,5 vez a da partida.",
      "Todo dia é medido: GPS, esforço percebido e bem-estar, no OpenBase.",
    ],
  },
};

const ALTO = ["h-[6%]", "h-[30%]", "h-[55%]", "h-[80%]", "h-full"];
// Color por intensidad de carga (solo en esta sección: acá el color codifica información)
const CARGA_COLOR = ["#4A4A50", "#5FA383", "#E0A63E", "#DB6B3F", "#E8C26A"];
// Color por dimensión: táctico dorado · cognitivo azul acero · físico terracota
const DIM = {
  tac: { color: "#D4A24C", Icon: Target },
  cog: { color: "#7FA6CF", Icon: Brain },
  fis: { color: "#CF7556", Icon: Dumbbell },
};

export default function SemanaTipo() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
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
                    <div className={`w-full rounded-t-md transition-all duration-500 ${ALTO[x.carga]} ${on ? "" : "opacity-55 group-hover:opacity-85"}`}
                      style={{ background: `linear-gradient(to top, ${CARGA_COLOR[x.carga]}55, ${CARGA_COLOR[x.carga]})`, boxShadow: on ? `0 0 24px -4px ${CARGA_COLOR[x.carga]}` : "none" }} />
                  </div>
                  <div className={`mt-2 text-[11px] md:text-xs font-semibold ${on ? "text-bone" : "text-bone/45"}`}>{x.corto}</div>
                  <div className={`text-[9px] md:text-[10px] tabular-nums mb-3 ${on ? "text-gold-400" : "text-bone/30"}`}>{x.md}</div>
                  <div className="h-0.5 w-full rounded" style={{ background: on ? CARGA_COLOR[x.carga] : "transparent" }} />
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pb-4 pt-1 text-[10px] uppercase tracking-[0.14em] text-bone/45">
            {t.niveles.map((n, k) => (
              <span key={n} className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: CARGA_COLOR[k] }} />{n}</span>
            ))}
          </div>
        </div>

        {/* Detalle del día */}
        <div key={i} className="border-t border-bone/10 p-5 md:p-8 animate-[semFade_0.35s_ease-out]">
          <style>{`@keyframes semFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
          <div className="flex flex-wrap items-end gap-x-4 gap-y-2 mb-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">{d.dia} · <span className="tabular-nums">{d.md}</span></div>
              <div className="font-display text-4xl md:text-6xl font-black leading-none mt-1" style={{ color: d.carga === 0 ? "#B8B4AA" : CARGA_COLOR[d.carga] }}>{d.ori}</div>
            </div>
            <span className="mb-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] border" style={{ color: d.carga === 0 ? "#B8B4AA" : CARGA_COLOR[d.carga], borderColor: `${CARGA_COLOR[d.carga]}66`, background: `${CARGA_COLOR[d.carga]}14` }}>
              <span className="w-2 h-2 rounded-full" style={{ background: CARGA_COLOR[d.carga] }} />{lang === "en" ? "Load" : "Carga"}: {t.niveles[d.carga]}
            </span>
          </div>
          <p className="text-bone/70 leading-relaxed max-w-2xl">{d.obj}</p>

          {(d.tac.length + d.cog.length + d.fis.length) > 0 && (
            <div className="mt-6 grid md:grid-cols-3 gap-3 md:gap-4">
              {[[t.tac, d.tac, "tac"], [t.cog, d.cog, "cog"], [t.fis, d.fis, "fis"]].filter(([, l]) => l.length).map(([tit, l, k]) => {
                const { color, Icon } = DIM[k];
                return (
                  <div key={tit} className="rounded-xl p-4 md:p-5 border border-t-2" style={{ background: `${color}0D`, borderColor: `${color}33`, borderTopColor: color }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-7 h-7 rounded-lg grid place-items-center" style={{ background: `${color}22`, color }}><Icon size={15} /></span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color }}>{tit}</span>
                    </div>
                    <ul className="space-y-2">
                      {l.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm text-bone/80 leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Reglas */}
        <div className="border-t border-bone/10 bg-ink-900/60 p-5 md:p-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-bone/40 mb-4">{t.reglasT}</div>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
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
