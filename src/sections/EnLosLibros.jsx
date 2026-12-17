// Sección «En los libros»: el capítulo sobre Flavio en «ADN Barça en Sudamérica» (Kevin Vidaña).
// Citas breves del capítulo (pp. 152-157) y el post original del autor, con botón para compartir.
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Share2, Check, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext.jsx";

const POST = "https://twitter.com/kevinvidana/status/2133657028736565584";
const URL_SECCION = "https://flaviorobatto.com/#libro";

const COPY = {
  es: {
    eyebrow: "En los libros",
    title: "Un capítulo con su nombre",
    lead: "Kevin Vidaña, entrenador con recorrido en España, China, Chile, Ecuador, Venezuela, Bolivia, Nicaragua y Perú, le dedica a Flavio un capítulo de su libro sobre la escuela del Barça en el continente.",
    libro: "ADN Barça", libro2: "en Sudamérica", autor: "Kevin Vidaña", cap: "Capítulo · págs. 152–157",
    citaPrincipal: "el entrenador que mejor encarna el «ADN Barça» en Sudamérica",
    citaPie: "Título del capítulo",
    bloques: [
      { k: "La idea", cita: "logra unir, como pocos, la teoría futbolística con el trabajo real en la cancha", tr: null,
        txt: "El autor lo ubica entre los técnicos que derribaron el mito de que el juego de posición no funciona en las canchas y los contextos sudamericanos." },
      { k: "El jugador", cita: "Lo que ha hecho Robatto es devolverle el juego al jugador", tr: null,
        txt: "Describe un entrenamiento que no ensaya movimientos de memoria: pone al futbolista a resolver el juego, con valores como el respeto, la empatía y la cooperación." },
      { k: "El cuerpo técnico", cita: null, tr: null,
        txt: "El capítulo nombra a Gabriel González y Diego Fernández como parte central de la idea: comparten la misma mirada y la bajan al trabajo de todos los días." },
    ],
    partido: { k: "La noche ante Flamengo", d: "El libro recuerda el partido del Bolívar de Flavio contra el Flamengo de Tite:",
      stats: [["75%", "de posesión"], ["22 – 8", "remates"], ["488 – 173", "pases"], ["3", "tiros en los palos"]] },
    original: "La publicación del autor", verPost: "Ver en X",
    compartir: "Compartir", copiado: "Link copiado",
    shareText: "Flavio Robatto, «el entrenador que mejor encarna el ADN Barça en Sudamérica» — un capítulo del libro de Kevin Vidaña.",
    fuente: "Fuente: Kevin Vidaña, «ADN Barça en Sudamérica», capítulo «Flavio Robatto: el entrenador que mejor encarna el ADN Barça en Sudamérica», págs. 152–157. Fotos publicadas por el autor en X el 17/12/2026.",
  },
  en: {
    eyebrow: "In print",
    title: "A chapter with his name",
    lead: "Kevin Vidaña, a coach with experience in Spain, China, Chile, Ecuador, Venezuela, Bolivia, Nicaragua and Peru, devotes a chapter of his book on the Barça school in South America to Flavio.",
    libro: "ADN Barça", libro2: "en Sudamérica", autor: "Kevin Vidaña", cap: "Chapter · pp. 152–157",
    citaPrincipal: "el entrenador que mejor encarna el «ADN Barça» en Sudamérica",
    citaTr: "the coach who best embodies “Barça DNA” in South America",
    citaPie: "Chapter title",
    bloques: [
      { k: "The idea", cita: "logra unir, como pocos, la teoría futbolística con el trabajo real en la cancha", tr: "like few others, he brings together football theory and real work on the pitch",
        txt: "The author places him among the coaches who broke the myth that positional play cannot work on South American pitches and in South American contexts." },
      { k: "The player", cita: "Lo que ha hecho Robatto es devolverle el juego al jugador", tr: "What Robatto has done is give the game back to the player",
        txt: "He describes training that does not rehearse movements by rote: it puts players in charge of solving the game, with values such as respect, empathy and cooperation." },
      { k: "The staff", cita: null, tr: null,
        txt: "The chapter names Gabriel González and Diego Fernández as central to the idea: they share the same outlook and turn it into everyday work." },
    ],
    partido: { k: "The night against Flamengo", d: "The book recalls Flavio's Bolívar against Tite's Flamengo:",
      stats: [["75%", "possession"], ["22 – 8", "shots"], ["488 – 173", "passes"], ["3", "shots off the woodwork"]] },
    original: "The author's post", verPost: "View on X",
    compartir: "Share", copiado: "Link copied",
    shareText: "Flavio Robatto, “the coach who best embodies Barça DNA in South America” — a chapter in Kevin Vidaña's book.",
    fuente: "Source: Kevin Vidaña, “ADN Barça en Sudamérica”, chapter on Flavio Robatto, pp. 152–157. Photos posted by the author on X on 17/12/2026. Translations are ours.",
  },
  pt: {
    eyebrow: "Nos livros",
    title: "Um capítulo com o seu nome",
    lead: "Kevin Vidaña, treinador com passagens por Espanha, China, Chile, Equador, Venezuela, Bolívia, Nicarágua e Peru, dedica a Flavio um capítulo do seu livro sobre a escola do Barça no continente.",
    libro: "ADN Barça", libro2: "en Sudamérica", autor: "Kevin Vidaña", cap: "Capítulo · págs. 152–157",
    citaPrincipal: "el entrenador que mejor encarna el «ADN Barça» en Sudamérica",
    citaTr: "o treinador que melhor encarna o «DNA Barça» na América do Sul",
    citaPie: "Título do capítulo",
    bloques: [
      { k: "A ideia", cita: "logra unir, como pocos, la teoría futbolística con el trabajo real en la cancha", tr: "consegue unir, como poucos, a teoria do futebol com o trabalho real em campo",
        txt: "O autor o coloca entre os técnicos que derrubaram o mito de que o jogo de posição não funciona nos campos e contextos sul-americanos." },
      { k: "O jogador", cita: "Lo que ha hecho Robatto es devolverle el juego al jugador", tr: "O que Robatto fez foi devolver o jogo ao jogador",
        txt: "Descreve um treino que não ensaia movimentos decorados: coloca o jogador para resolver o jogo, com valores como respeito, empatia e cooperação." },
      { k: "A comissão técnica", cita: null, tr: null,
        txt: "O capítulo cita Gabriel González e Diego Fernández como parte central da ideia: compartilham o mesmo olhar e o levam ao trabalho do dia a dia." },
    ],
    partido: { k: "A noite contra o Flamengo", d: "O livro lembra o jogo do Bolívar de Flavio contra o Flamengo de Tite:",
      stats: [["75%", "de posse"], ["22 – 8", "finalizações"], ["488 – 173", "passes"], ["3", "bolas na trave"]] },
    original: "A publicação do autor", verPost: "Ver no X",
    compartir: "Compartilhar", copiado: "Link copiado",
    shareText: "Flavio Robatto, «o treinador que melhor encarna o DNA Barça na América do Sul» — um capítulo do livro de Kevin Vidaña.",
    fuente: "Fonte: Kevin Vidaña, «ADN Barça en Sudamérica», capítulo sobre Flavio Robatto, págs. 152–157. Fotos publicadas pelo autor no X em 17/12/2026. Traduções nossas.",
  },
};

function PostAutor({ lang, label }) {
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
        <p lang="es" dir="ltr" className="text-bone/80 text-base leading-relaxed">
          Flavio Robatto (@DtFlavioRobatto): el entrenador que mejor encarna el ADN Barça en Sudamérica.
        </p>
        <p className="mt-3 text-sm text-bone/50">— Kevin Vidaña (@kevinvidana) <a href={POST} className="text-gold-400">{label}</a></p>
      </blockquote>
    </div>
  );
}

function Libro({ t }) {
  // Libro dibujado con nuestro diseño (no es la tapa original)
  return (
    <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
      className="relative mx-auto w-[210px] md:w-[240px] aspect-[2/3]">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-r-md rounded-l-sm bg-black/50 blur-md" />
      <div className="absolute inset-0 rounded-r-md rounded-l-sm overflow-hidden border border-bone/15 bg-gradient-to-br from-[#1b1610] via-[#14110d] to-[#0c0b0a]">
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #F5F2ED 0 1px, transparent 1px 4px)" }} />
        <div className="relative h-full flex flex-col justify-between p-6">
          <div className="text-[10px] uppercase tracking-[0.28em] text-gold-500/80">{t.autor}</div>
          <div>
            <div className="font-display font-black text-[44px] md:text-[50px] leading-[0.9] text-bone">{t.libro}</div>
            <div className="mt-2 font-display italic text-lg text-gold-400">{t.libro2}</div>
            <div className="mt-5 h-px w-12 bg-gold-500/60" />
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] whitespace-nowrap text-bone/45">{t.cap}</div>
        </div>
      </div>
    </motion.div>
  );
}

function Compartir({ t }) {
  const [ok, setOk] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: "Flavio Robatto", text: t.shareText, url: URL_SECCION }); return; }
      await navigator.clipboard.writeText(`${t.shareText} ${URL_SECCION}`);
      setOk(true); setTimeout(() => setOk(false), 2200);
    } catch { /* cancelado */ }
  };
  const wa = `https://wa.me/?text=${encodeURIComponent(`${t.shareText} ${URL_SECCION}`)}`;
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(t.shareText)}&url=${encodeURIComponent(URL_SECCION)}`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={share} className="inline-flex items-center gap-2 rounded-full bg-gold-500 text-ink px-5 py-2.5 text-sm font-semibold hover:bg-gold-400 transition">
        {ok ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}{ok ? t.copiado : t.compartir}
      </button>
      <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full border border-bone/20 px-4 py-2.5 text-sm text-bone/80 hover:border-gold-500 hover:text-gold-400 transition">WhatsApp</a>
      <a href={x} target="_blank" rel="noopener noreferrer" className="rounded-full border border-bone/20 px-4 py-2.5 text-sm text-bone/80 hover:border-gold-500 hover:text-gold-400 transition">X</a>
    </div>
  );
}

export default function EnLosLibros() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  return (
    <section id="libro" className="bg-ink py-24 md:py-32 border-t border-bone/10 relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-[-10%] w-[560px] h-[560px] rounded-full bg-gold-500/[0.06] blur-3xl" />
      <div className="container-x relative">
        {/* Cabecera: libro + cita */}
        <div className="grid lg:grid-cols-[auto_1fr] gap-12 lg:gap-20 items-center">
          <Libro t={t} />
          <div>
            <div className="eyebrow mb-5 inline-flex items-center gap-2"><BookOpen className="w-3.5 h-3.5" />{t.eyebrow}</div>
            <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone leading-[1.05]">{t.title}</h2>
            <p className="mt-6 text-lg text-bone/60 max-w-2xl">{t.lead}</p>
            <figure className="mt-10">
              <blockquote className="font-display italic text-[clamp(1.6rem,3.2vw,2.6rem)] leading-tight text-bone">
                <span className="text-gold-500">“</span>{t.citaPrincipal}<span className="text-gold-500">”</span>
              </blockquote>
              {t.citaTr && <div className="mt-2 text-bone/50 italic">{t.citaTr}</div>}
              <figcaption className="mt-3 text-[12px] uppercase tracking-[0.18em] text-bone/45">— Kevin Vidaña · {t.citaPie}</figcaption>
            </figure>
            <div className="mt-8"><Compartir t={t} /></div>
          </div>
        </div>

        {/* Ideas del capítulo */}
        <div className="mt-20 grid md:grid-cols-3 gap-5">
          {t.bloques.map((b, i) => (
            <motion.div key={b.k} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-bone/10 bg-ink-900/60 p-6 md:p-7">
              <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">{b.k}</div>
              {b.cita && (
                <p className="mt-4 font-display italic text-xl leading-snug text-bone">«{b.cita}»</p>
              )}
              {b.tr && <p className="mt-1.5 text-sm italic text-bone/45">{b.tr}</p>}
              <p className={`${b.cita ? "mt-4" : "mt-4 text-[15px]"} text-sm text-bone/65 leading-relaxed`}>{b.txt}</p>
            </motion.div>
          ))}
        </div>

        {/* El partido + post original */}
        <div className="mt-5 grid lg:grid-cols-[1.1fr_1fr] gap-5 items-start">
          <div className="rounded-2xl border border-gold-500/25 bg-gold-500/[0.05] p-6 md:p-8">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">{t.partido.k}</div>
            <p className="mt-2 text-sm text-bone/60">{t.partido.d}</p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6">
              {t.partido.stats.map(([v, l]) => (
                <div key={l}>
                  <div className="font-display font-black text-[clamp(2rem,4vw,3rem)] leading-none text-gold-400 tabular-nums">{v}</div>
                  <div className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-bone/55">{l}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[12px] text-bone/45">Bolívar – Flamengo</p>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-[11px] uppercase tracking-[0.2em] text-bone/50">{t.original}</div>
              <a href={POST} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[12px] text-gold-400 hover:text-gold-500">{t.verPost} <ArrowUpRight className="w-3.5 h-3.5" /></a>
            </div>
            <PostAutor lang={lang} label={t.verPost} />
          </div>
        </div>

        <p className="mt-10 text-[12px] text-bone/40 max-w-3xl">{t.fuente}</p>
      </div>
    </section>
  );
}
