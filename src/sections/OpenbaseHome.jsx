import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarRange, Activity, Clapperboard, FileBarChart } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const DEMO = "MUE6Bb-ZfDo";

const COPY = {
  es: {
    eyebrow: "Sistema propio",
    title: <>No usamos un software.<br /><span className="italic text-gold-500">Lo hicimos.</span></>,
    lead: "OPENBASE es la plataforma desarrollada dentro del cuerpo técnico. Une la planificación, la carga, el video y los informes en un solo lugar, para decidir con datos y a tiempo.",
    demo: "Ver la demo",
    modulos: [
      { icon: CalendarRange, t: "Planificación", d: "Microciclos, sesiones y tareas con la visión completa del proceso." },
      { icon: Activity, t: "Carga y bienestar", d: "GPS, esfuerzo percibido y bienestar de cada jugador, día a día." },
      { icon: Clapperboard, t: "Video", d: "Clips, consignas y análisis compartidos con el plantel." },
      { icon: FileBarChart, t: "Informes", d: "Del entrenamiento al plan de partido, con informes claros." },
    ],
    ciclo: ["Planificamos", "Medimos", "Decidimos"],
    cicloD: ["La semana y cada sesión, con su orientación.", "Lo que realmente pasó en el campo.", "Ajustamos la carga a tiempo, jugador por jugador."],
    cta: "Conocer OPENBASE",
    propio: "Desarrollo propio",
  },
  en: {
    eyebrow: "Our own system",
    title: <>We don't use software.<br /><span className="italic text-gold-500">We built it.</span></>,
    lead: "OPENBASE is the platform developed within the coaching staff. It brings planning, load, video and reports together, to decide with data and on time.",
    demo: "Watch the demo",
    modulos: [
      { icon: CalendarRange, t: "Planning", d: "Microcycles, sessions and drills with the full view of the process." },
      { icon: Activity, t: "Load & wellness", d: "GPS, perceived effort and wellness of every player, day by day." },
      { icon: Clapperboard, t: "Video", d: "Clips, instructions and analysis shared with the squad." },
      { icon: FileBarChart, t: "Reports", d: "From training to the match plan, with clear reports." },
    ],
    ciclo: ["We plan", "We measure", "We decide"],
    cicloD: ["The week and every session, with its orientation.", "What really happened on the pitch.", "We adjust load on time, player by player."],
    cta: "Discover OPENBASE",
    propio: "Built in-house",
  },
  pt: {
    eyebrow: "Sistema próprio",
    title: <>Não usamos um software.<br /><span className="italic text-gold-500">Nós o criamos.</span></>,
    lead: "OPENBASE é a plataforma desenvolvida dentro da comissão técnica. Reúne planejamento, carga, vídeo e relatórios, para decidir com dados e no tempo certo.",
    demo: "Ver a demo",
    modulos: [
      { icon: CalendarRange, t: "Planejamento", d: "Microciclos, sessões e tarefas com a visão completa do processo." },
      { icon: Activity, t: "Carga e bem-estar", d: "GPS, esforço percebido e bem-estar de cada jogador, dia a dia." },
      { icon: Clapperboard, t: "Vídeo", d: "Clipes, instruções e análises compartilhados com o grupo." },
      { icon: FileBarChart, t: "Relatórios", d: "Do treino ao plano de jogo, com relatórios claros." },
    ],
    ciclo: ["Planejamos", "Medimos", "Decidimos"],
    cicloD: ["A semana e cada sessão, com sua orientação.", "O que realmente aconteceu no campo.", "Ajustamos a carga a tempo, jogador por jogador."],
    cta: "Conhecer o OPENBASE",
    propio: "Desenvolvimento próprio",
  },
};

export default function OpenbaseHome() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [play, setPlay] = useState(false);

  return (
    <section id="openbase" className="relative bg-ink-950 py-20 md:py-32 border-t border-gold-500/20 overflow-hidden scroll-mt-16">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gold-500/[0.07] rounded-full blur-3xl pointer-events-none" />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/40 bg-gold-500/10 text-[11px] uppercase tracking-[0.2em] text-gold-400 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> {t.eyebrow}
            </div>
            <div className="font-display text-sm tracking-[0.35em] text-bone/50 mb-3">OPENBASE</div>
            <h2 className="display-2 text-[clamp(2rem,5vw,3.75rem)] text-bone leading-[1.02]">{t.title}</h2>
            <p className="mt-6 text-bone/65 text-base md:text-lg leading-relaxed">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/openbase" className="btn-gold">{t.cta} <ArrowUpRight size={16} /></a>
            </div>
          </div>

          {/* Demo en marco de pantalla */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-bone/15 bg-ink-900 shadow-2xl shadow-black/60 overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-bone/10 bg-ink-800">
                <span className="w-2.5 h-2.5 rounded-full bg-bone/20" /><span className="w-2.5 h-2.5 rounded-full bg-bone/20" /><span className="w-2.5 h-2.5 rounded-full bg-bone/20" />
                <span className="ml-3 text-[11px] text-bone/40 tabular-nums">openbase</span>
                <span className="ml-auto text-[10px] uppercase tracking-[0.18em] text-gold-500/80">{t.propio}</span>
              </div>
              <div className="relative aspect-video bg-ink-950">
                {play ? (
                  <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${DEMO}?autoplay=1&rel=0`} title="OPENBASE demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                ) : (
                  <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 w-full h-full" aria-label={t.demo}>
                    <img src={`https://img.youtube.com/vi/${DEMO}/maxresdefault.jpg`} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-85 transition-opacity"
                      onError={(e) => { e.target.src = `https://img.youtube.com/vi/${DEMO}/hqdefault.jpg`; }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold-500 text-ink-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                    </div>
                    <div className="absolute left-4 bottom-3 text-sm text-bone/80">{t.demo}</div>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Módulos */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {t.modulos.map(({ icon: Icon, t: tt, d }) => (
            <div key={tt} className="bg-ink-900 p-5 md:p-7">
              <Icon size={22} className="text-gold-400" />
              <div className="font-display text-lg md:text-xl font-bold text-bone mt-4 leading-tight">{tt}</div>
              <p className="text-xs md:text-sm text-bone/50 mt-2 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        {/* Ciclo: vertical en celular */}
        <ol className="mt-6 grid md:grid-cols-3 gap-3">
          {t.ciclo.map((c, k) => (
            <li key={c} className="relative flex md:block gap-4 items-start rounded-2xl border border-bone/10 bg-ink-900/60 p-5 md:p-6">
              <span className="font-display text-3xl font-black text-gold-500 tabular-nums leading-none">0{k + 1}</span>
              <div className="md:mt-4">
                <div className="font-display text-xl font-bold text-bone">{c}</div>
                <p className="text-sm text-bone/55 mt-1 leading-relaxed">{t.cicloD[k]}</p>
              </div>
              {k < 2 && <span className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 text-gold-500/70 z-10">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
