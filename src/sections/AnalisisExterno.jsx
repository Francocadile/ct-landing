// src/sections/AnalisisExterno.jsx — "Lo que dicen los datos": análisis independiente de SportData (@SportData87)
// Números tomados del hilo publicado por SportData el 16-dic-2026, rediseñados con la estética de la web y con su fuente.
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext.jsx";

const HILO = "https://twitter.com/SportData87/status/2133166499044921621";

const COPY = {
  es: {
    eyebrow: "Análisis externo · SportData",
    title: <>Lo que dicen <span className="italic text-gold-500">los datos.</span></>,
    lead: "Un modelo cuantitativo independiente comparó a Flavio Robatto con 368 entrenadores de su misma categoría de evaluación.",
    rank: "entre 368 entrenadores", rankSub: "Modelo de mérito deportivo · valor añadido positivo en ataque y en defensa",
    pctT: "Percentiles frente a entrenadores comparables", pctNota: "P99 = mejor que el 99% de la muestra",
    perfil: [
      ["Presión integrada", 99], ["Proactividad defensiva", 99], ["Prevención territorial", 99], ["Dominio territorial", 97],
      ["Remates por 90'", 96, "15,7"], ["Saldo de goles esperados por 90'", 95, "+0,49"], ["Altura de la línea defensiva", 93], ["Grandes ocasiones por 90'", 85, "2,11"],
    ],
    compT: "Tres claves del modelo",
    comp: [
      { t: "Recupera antes", d: "Recuperaciones cada 100 pases del rival", a: ["Robatto", 16.83], b: ["Mediana comparable", 13.05], fmt: (v) => v.toFixed(2).replace(".", ",") },
      { t: "Ataca con estructura", d: "Origen de las ocasiones (npxG)", a: ["Ataque estructurado", 73.7], b: ["Transiciones", 4.2], fmt: (v) => `${String(v).replace(".", ",")}%` },
      { t: "Rompe bloques bajos", d: "npxG por partido · 61 partidos ante rivales replegados", a: ["Ante bloque bajo", 1.67], b: ["Ante el resto", 1.17], fmt: (v) => v.toFixed(2).replace(".", ",") },
    ],
    tira: [["62,6%", "posesión"], ["408", "pases por 90'"], ["84,3%", "precisión de pase"], ["59,9%", "field tilt"]],
    cita: "Uno de los mejores entrenadores del continente: organización basada en la ocupación racional, presión, posesión productiva y dominio territorial.",
    citaAutor: "SportData",
    hiloT: "La publicación original",
    fuente: "Fuente: SportData (@SportData87), hilo publicado el 16 de diciembre de 2026. Percentiles respecto de 368 entrenadores de la misma categoría de evaluación. Field tilt calculado sobre 22 partidos con datos espaciales.",
    verHilo: "Ver el hilo en X",
  },
  en: {
    eyebrow: "External analysis · SportData",
    title: <>What the data <span className="italic text-gold-500">says.</span></>,
    lead: "An independent quantitative model compared Flavio Robatto with 368 coaches in the same evaluation category.",
    rank: "among 368 coaches", rankSub: "Sporting merit model · positive added value in attack and defense",
    pctT: "Percentiles against comparable coaches", pctNota: "P99 = better than 99% of the sample",
    perfil: [
      ["Integrated pressing", 99], ["Defensive proactivity", 99], ["Territorial prevention", 99], ["Territorial dominance", 97],
      ["Shots per 90", 96, "15.7"], ["Expected goal difference per 90", 95, "+0.49"], ["Defensive line height", 93], ["Big chances per 90", 85, "2.11"],
    ],
    compT: "Three keys to the model",
    comp: [
      { t: "Wins it back sooner", d: "Recoveries per 100 opponent passes", a: ["Robatto", 16.83], b: ["Comparable median", 13.05], fmt: (v) => v.toFixed(2) },
      { t: "Attacks with structure", d: "Where chances come from (npxG)", a: ["Structured attack", 73.7], b: ["Transitions", 4.2], fmt: (v) => `${v}%` },
      { t: "Breaks low blocks", d: "npxG per match · 61 matches against deep blocks", a: ["Against a low block", 1.67], b: ["Against the rest", 1.17], fmt: (v) => v.toFixed(2) },
    ],
    tira: [["62.6%", "possession"], ["408", "passes per 90"], ["84.3%", "pass accuracy"], ["59.9%", "field tilt"]],
    cita: "One of the best coaches on the continent: organization built on rational occupation of space, pressing, productive possession and territorial dominance.",
    citaAutor: "SportData",
    hiloT: "The original post",
    fuente: "Source: SportData (@SportData87), thread published on 16 December 2026. Percentiles relative to 368 coaches in the same evaluation category. Field tilt based on 22 matches with spatial data.",
    verHilo: "See the thread on X",
  },
  pt: {
    eyebrow: "Análise externa · SportData",
    title: <>O que dizem <span className="italic text-gold-500">os dados.</span></>,
    lead: "Um modelo quantitativo independente comparou Flavio Robatto com 368 treinadores da mesma classe de avaliação.",
    rank: "entre 368 treinadores", rankSub: "Modelo de mérito esportivo · valor agregado positivo no ataque e na defesa",
    pctT: "Percentis frente a treinadores comparáveis", pctNota: "P99 = melhor que 99% da amostra",
    perfil: [
      ["Pressão integrada", 99], ["Proatividade defensiva", 99], ["Prevenção territorial", 99], ["Domínio territorial", 97],
      ["Finalizações por 90'", 96, "15,7"], ["Saldo de gols esperados por 90'", 95, "+0,49"], ["Altura da linha defensiva", 93], ["Grandes chances por 90'", 85, "2,11"],
    ],
    compT: "Três chaves do modelo",
    comp: [
      { t: "Recupera antes", d: "Recuperações a cada 100 passes do adversário", a: ["Robatto", 16.83], b: ["Mediana comparável", 13.05], fmt: (v) => v.toFixed(2).replace(".", ",") },
      { t: "Ataca com estrutura", d: "Origem das chances (npxG)", a: ["Ataque estruturado", 73.7], b: ["Transições", 4.2], fmt: (v) => `${String(v).replace(".", ",")}%` },
      { t: "Quebra blocos baixos", d: "npxG por jogo · 61 jogos contra adversários recuados", a: ["Contra bloco baixo", 1.67], b: ["Contra o resto", 1.17], fmt: (v) => v.toFixed(2).replace(".", ",") },
    ],
    tira: [["62,6%", "posse"], ["408", "passes por 90'"], ["84,3%", "precisão de passe"], ["59,9%", "field tilt"]],
    cita: "Um dos melhores treinadores do continente: organização baseada na ocupação racional, pressão, posse produtiva e domínio territorial.",
    citaAutor: "SportData",
    hiloT: "A publicação original",
    fuente: "Fonte: SportData (@SportData87), fio publicado em 16 de dezembro de 2026. Percentis em relação a 368 treinadores da mesma classe de avaliação. Field tilt calculado sobre 22 jogos com dados espaciais.",
    verHilo: "Ver o fio no X",
  },
};


// Explicaciones en lenguaje simple de cada dato
const EXPLICA = {
  es: {
    guiaT: "Cómo leer estos datos",
    guia: [
      ["Percentil (P)", "Indica en qué lugar está Flavio frente a los 368 entrenadores del estudio. P99 significa que supera al 99%: está en el 1% de arriba. P50 sería el promedio."],
      ["Por 90'", "Promedio por partido completo."],
      ["xG y npxG", "Goles esperados: miden la calidad de las ocasiones según la probabilidad de gol de cada remate. npxG es lo mismo sin contar penales."],
    ],
    top: "Top",
    perfil: [
      "Qué tan coordinada y constante es la presión de todo el equipo para recuperar la pelota.",
      "Cuánto sale el equipo a buscar la pelota en lugar de esperar al rival.",
      "Capacidad de impedir que el rival avance y llegue a zonas de peligro.",
      "Cuánto del juego transcurre en campo rival.",
      "Cantidad de remates que generan sus equipos por partido.",
      "Calidad de las ocasiones creadas menos las concedidas: +0,49 a favor por partido.",
      "Qué tan adelantada defiende la última línea: un equipo que achica lejos de su arco.",
      "Situaciones muy claras de gol que generan por partido.",
    ],
    comp: [
      "Cada 100 pases del rival, sus equipos recuperan la pelota 16,83 veces. El entrenador típico de la muestra, 13,05: casi un 30% más.",
      "Casi tres cuartos de la calidad de sus ocasiones nacen de ataques elaborados y solo un 4,2% de contraataques: crea con su idea, no esperando errores del rival.",
      "Ante rivales que se cierran atrás, genera más peligro que contra el resto: 1,67 contra 1,17 goles esperados por partido, un 43% más.",
    ],
    tira: ["Tiempo con la pelota", "Pases por partido", "Pases que llegan a un compañero", "De las acciones en el último tercio, qué parte es propia: 6 de cada 10"],
  },
  en: {
    guiaT: "How to read this data",
    guia: [
      ["Percentile (P)", "Where Flavio ranks among the 368 coaches in the study. P99 means better than 99%: the top 1%. P50 would be average."],
      ["Per 90'", "Average per full match."],
      ["xG and npxG", "Expected goals: chance quality based on the scoring probability of each shot. npxG excludes penalties."],
    ],
    top: "Top",
    perfil: [
      "How coordinated and constant the whole team's press is to win the ball back.",
      "How much the team goes out to win the ball instead of waiting for the opponent.",
      "Ability to stop the opponent from advancing into dangerous areas.",
      "How much of the game is played in the opponent's half.",
      "Shots his teams generate per match.",
      "Quality of chances created minus chances conceded: +0.49 per match.",
      "How high the back line defends: a team that squeezes far from its own goal.",
      "Very clear scoring chances generated per match.",
    ],
    comp: [
      "For every 100 opponent passes, his teams win the ball back 16.83 times. The typical coach in the sample: 13.05, almost 30% fewer.",
      "Almost three quarters of his chance quality comes from built-up attacks and only 4.2% from counters: he creates through his idea, not by waiting for mistakes.",
      "Against teams that sit deep, he creates more danger than against the rest: 1.67 vs 1.17 expected goals per match, 43% more.",
    ],
    tira: ["Time on the ball", "Passes per match", "Passes that reach a teammate", "Share of final-third actions that are his team's: 6 in 10"],
  },
  pt: {
    guiaT: "Como ler estes dados",
    guia: [
      ["Percentil (P)", "Indica a posição de Flavio frente aos 368 treinadores do estudo. P99 significa que supera 99%: está no 1% do topo. P50 seria a média."],
      ["Por 90'", "Média por jogo completo."],
      ["xG e npxG", "Gols esperados: medem a qualidade das chances pela probabilidade de gol de cada finalização. npxG é o mesmo sem contar pênaltis."],
    ],
    top: "Top",
    perfil: [
      "Quão coordenada e constante é a pressão de toda a equipe para recuperar a bola.",
      "Quanto a equipe sai para buscar a bola em vez de esperar o adversário.",
      "Capacidade de impedir que o adversário avance e chegue a zonas de perigo.",
      "Quanto do jogo acontece no campo adversário.",
      "Finalizações que suas equipes geram por jogo.",
      "Qualidade das chances criadas menos as cedidas: +0,49 a favor por jogo.",
      "Quão adiantada defende a última linha: uma equipe que encurta longe do seu gol.",
      "Situações muito claras de gol geradas por jogo.",
    ],
    comp: [
      "A cada 100 passes do adversário, suas equipes recuperam a bola 16,83 vezes. O treinador típico da amostra, 13,05: quase 30% a mais.",
      "Quase três quartos da qualidade das suas chances nascem de ataques elaborados e só 4,2% de contra-ataques: cria com sua ideia, não esperando erros do adversário.",
      "Contra adversários que se fecham atrás, gera mais perigo que contra o resto: 1,67 contra 1,17 gols esperados por jogo, 43% a mais.",
    ],
    tira: ["Tempo com a bola", "Passes por jogo", "Passes que chegam a um companheiro", "Das ações no último terço, quanto é da própria equipe: 6 de cada 10"],
  },
};

function PostEmbebido({ lang, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const load = () => window.twttr?.widgets?.load(ref.current);
    if (window.twttr?.widgets) return load();
    const prev = document.getElementById("twitter-wjs");
    if (prev) { prev.addEventListener("load", load); return; }
    const sc = document.createElement("script");
    sc.id = "twitter-wjs"; sc.async = true; sc.src = "https://platform.twitter.com/widgets.js"; sc.onload = load;
    document.body.appendChild(sc);
  }, []);
  return (
    <div ref={ref} className="[&_.twitter-tweet]:!mx-auto [&_.twitter-tweet]:!my-0">
      <blockquote className="twitter-tweet" data-theme="dark" data-lang={lang} data-dnt="true" data-conversation="none">
        <p lang="pt" dir="ltr" className="text-bone/80 text-base leading-relaxed">
          Flavio Robatto 🇦🇷 — o jogo posicional como instrumento de domínio. 5ª posição entre 368 treinadores no nosso modelo de mérito esportivo.
        </p>
        <p className="mt-3 text-sm text-bone/50">— SportData (@SportData87) <a href={HILO} className="text-gold-400">{label}</a></p>
      </blockquote>
    </div>
  );
}

export default function AnalisisExterno() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const x = EXPLICA[lang] ?? EXPLICA.es;

  return (
    <section id="datos" className="bg-ink-950 py-24 md:py-32 border-t border-bone/10 relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] w-[600px] h-[600px] rounded-full bg-gold-500/[0.07] blur-3xl" />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start mb-14">
          <div>
            <div className="eyebrow mb-5">{t.eyebrow}</div>
            <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone leading-[1.05]">{t.title}</h2>
            <p className="mt-6 text-lg text-bone/60 max-w-2xl">{t.lead}</p>
            <figure className="mt-10">
              <blockquote className="font-display italic text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug text-bone">
                <span className="text-gold-500">“</span>{t.cita}<span className="text-gold-500">”</span>
              </blockquote>
              <figcaption className="mt-4 text-sm uppercase tracking-[0.2em] text-gold-500">— {t.citaAutor}</figcaption>
            </figure>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-bone/40 mb-3">{t.hiloT}</div>
            <PostEmbebido lang={lang} label={t.verHilo} />
          </div>
        </div>

        <div className="mb-10 rounded-2xl border border-bone/10 bg-ink-900/50 p-5 md:p-6">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500 mb-4">{x.guiaT}</div>
          <dl className="grid md:grid-cols-3 gap-5">
            {x.guia.map(([term, def]) => (
              <div key={term}>
                <dt className="font-display text-lg font-bold text-bone">{term}</dt>
                <dd className="mt-1 text-sm text-bone/60 leading-relaxed">{def}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-8 lg:gap-12 items-start">
          {/* Dato principal */}
          <div className="rounded-2xl border border-gold-500/40 bg-gradient-to-br from-gold-500/15 via-gold-500/5 to-transparent p-8 md:p-10 lg:sticky lg:top-24">
            <div className="flex items-start leading-none">
              <span className="font-display font-black text-gold-400 text-[clamp(6rem,16vw,10rem)] tracking-tight">5</span>
              <span className="font-display font-bold text-gold-400 text-[clamp(2.4rem,6vw,4rem)] mt-[0.12em]">º</span>
            </div>
            <div className="mt-2 font-display text-2xl md:text-3xl font-bold text-bone">{t.rank}</div>
            <p className="mt-3 text-sm text-bone/60 leading-relaxed">{t.rankSub}</p>
            <a href={HILO} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-ink-900/60 px-3 py-1.5 text-xs text-bone/80 hover:text-gold-400 hover:border-gold-500/70 transition-colors">
              <span className="text-gold-500 font-semibold uppercase tracking-[0.14em]">{lang === "en" ? "Source" : lang === "pt" ? "Fonte" : "Fuente"}</span>
              SportData · @SportData87 ↗
            </a>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {t.tira.map(([v, l], k) => (
                <div key={l} className="rounded-xl bg-ink-900/70 border border-bone/10 px-3 py-3">
                  <div className="font-display text-2xl font-black text-bone tabular-nums leading-none">{v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-bone/60">{l}</div>
                  <div className="mt-1.5 text-[11px] text-bone/45 leading-snug">{x.tira[k]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Percentiles */}
          <div className="rounded-2xl border border-bone/10 bg-ink-900/60 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">{t.pctT}</div>
              <div className="text-[11px] text-bone/40">{t.pctNota}</div>
            </div>
            <div className="space-y-4">
              {t.perfil.map(([nombre, p, valor], i) => (
                <div key={nombre}>
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <span className="text-sm text-bone/80">{nombre}{valor && <span className="text-bone/40"> · {valor}</span>}</span>
                    <span className="shrink-0 flex items-baseline gap-2">
                      <span className="text-[10px] uppercase tracking-wider text-bone/45">{x.top} {100 - p}%</span>
                      <span className={`font-display font-black tabular-nums ${p >= 97 ? "text-gold-400" : "text-bone/80"}`}>P{p}</span>
                    </span>
                  </div>
                  <div className="-mt-1 mb-1.5 text-[12px] text-bone/45 leading-snug">{x.perfil[i]}</div>
                  <div className="h-2 rounded-full bg-bone/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${p}%` }} viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${p >= 97 ? "bg-gradient-to-r from-gold-600 to-gold-400" : "bg-gradient-to-r from-bone/30 to-bone/60"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comparaciones */}
        <div className="mt-14">
          <div className="text-[11px] uppercase tracking-[0.2em] text-bone/40 mb-5">{t.compT}</div>
          <div className="grid md:grid-cols-3 gap-5">
            {t.comp.map((c, ci) => {
              const max = Math.max(c.a[1], c.b[1]);
              return (
                <div key={c.t} className="rounded-2xl border border-bone/10 bg-ink-900/60 p-6 flex flex-col">
                  <div className="font-display text-xl font-bold text-bone">{c.t}</div>
                  <div className="mt-1 text-xs text-bone/50 leading-snug">{c.d}</div>
                  <div className="mt-6 space-y-4">
                    {[c.a, c.b].map(([lab, v], k) => (
                      <div key={lab}>
                        <div className="flex items-baseline justify-between mb-1.5">
                          <span className={`text-xs ${k === 0 ? "text-bone/80" : "text-bone/45"}`}>{lab}</span>
                          <span className={`font-display font-black tabular-nums ${k === 0 ? "text-gold-400 text-2xl" : "text-bone/50 text-lg"}`}>{c.fmt(v)}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-bone/10 overflow-hidden">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${(v / max) * 100}%` }} viewport={{ once: true }}
                            transition={{ duration: 1, delay: k * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className={`h-full rounded-full ${k === 0 ? "bg-gradient-to-r from-gold-600 to-gold-400" : "bg-bone/30"}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 pt-4 border-t border-bone/10 text-[13px] text-bone/60 leading-relaxed">{x.comp[ci]}</p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-xs text-bone/40 max-w-3xl leading-relaxed">
          {t.fuente} <a href={HILO} target="_blank" rel="noopener noreferrer" className="text-gold-500/80 hover:text-gold-400 underline underline-offset-2">{t.verHilo}</a>
        </p>
      </div>
    </section>
  );
}
