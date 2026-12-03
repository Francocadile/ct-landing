import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext.jsx";

// Textos breves a validar con Flavio antes de publicar.
const COPY = {
  es: {
    eyebrow: "El juego",
    title: (
      <>
        Tres principios que <span className="italic text-gold-500">ordenan todo.</span>
      </>
    ),
    ver: "Verlo en la pizarra",
    items: [
      {
        n: "01",
        titulo: "La pelota ordena",
        texto: "La posesión intencionada organiza al equipo: con la pelota decidimos dónde y cómo jugar.",
        abrir: { modo: "fases", valor: 1 },
      },
      {
        n: "02",
        titulo: "Dibujo equilibrado",
        texto: "Una estructura que ataca y, al mismo tiempo, se prepara para defender.",
        abrir: { modo: "sistemas", valor: "SB" },
      },
      {
        n: "03",
        titulo: "Viajar juntos + cinco segundos",
        texto: "Distancias cortas entre líneas y, tras la pérdida, cinco segundos para recuperar.",
        abrir: { modo: "perdida" },
      },
    ],
  },
  en: {
    eyebrow: "The game",
    title: (
      <>
        Three principles that <span className="italic text-gold-500">order everything.</span>
      </>
    ),
    ver: "See it on the board",
    items: [
      {
        n: "01",
        titulo: "The ball organizes",
        texto: "Purposeful possession organizes the team: with the ball we decide where and how to play.",
        abrir: { modo: "fases", valor: 1 },
      },
      {
        n: "02",
        titulo: "A balanced shape",
        texto: "A structure that attacks while already preparing to defend.",
        abrir: { modo: "sistemas", valor: "SB" },
      },
      {
        n: "03",
        titulo: "Travel together + five seconds",
        texto: "Short distances between lines and, after losing the ball, five seconds to win it back.",
        abrir: { modo: "perdida" },
      },
    ],
  },
  pt: {
    eyebrow: "O jogo",
    title: (
      <>
        Três princípios que <span className="italic text-gold-500">ordenam tudo.</span>
      </>
    ),
    ver: "Ver na prancheta",
    items: [
      {
        n: "01",
        titulo: "A bola organiza",
        texto: "A posse com intenção organiza a equipe: com a bola decidimos onde e como jogar.",
        abrir: { modo: "fases", valor: 1 },
      },
      {
        n: "02",
        titulo: "Uma estrutura equilibrada",
        texto: "Uma estrutura que ataca já se preparando para defender.",
        abrir: { modo: "sistemas", valor: "SB" },
      },
      {
        n: "03",
        titulo: "Viajar juntos + cinco segundos",
        texto: "Distâncias curtas entre linhas e, após perder a bola, cinco segundos para recuperá-la.",
        abrir: { modo: "perdida" },
      },
    ],
  },
};

export function abrirPizarra(detalle) {
  const el = document.getElementById("pizarra") || document.getElementById("juego-posicion");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => window.dispatchEvent(new CustomEvent("pizarra:abrir", { detail: detalle })), 500);
}

export default function Principios() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  return (
    <section id="el-juego" className="bg-ink-950 py-20 md:py-28 border-t scroll-mt-16 border-bone/10">
      <div className="container-x">
        <div className="max-w-3xl mb-12">
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(1.75rem,4vw,3rem)] text-bone leading-[1.05]">{t.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {t.items.map((p, i) => (
            <motion.button
              key={p.n}
              type="button"
              onClick={() => abrirPizarra(p.abrir)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group text-left bg-ink-900 hover:bg-ink-800 transition-colors p-7 md:p-9 flex flex-col"
            >
              <div className="font-display text-5xl font-black text-gold-500/80 tabular-nums leading-none mb-6">{p.n}</div>
              <div className="font-display text-2xl font-bold text-bone leading-tight mb-3">{p.titulo}</div>
              <p className="text-bone/55 leading-relaxed">{p.texto}</p>
              <div className="mt-auto pt-6 inline-flex items-center gap-2 text-xs font-medium text-bone/40 group-hover:text-gold-400 transition-colors">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="1.5" /><line x1="12" y1="5" x2="12" y2="19" /><circle cx="12" cy="12" r="2.5" /></svg>
                {t.ver}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
