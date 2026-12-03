import { useEffect, useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLang, tx } from "../i18n/LanguageContext.jsx";
import { TEAM } from "../data/staff";
import { RECORDS, CURRENT_PROCESS } from "../data/results";

const DURACION = 18000; // 5 pantallas × 18 s = 90 s

const COPY = {
  es: {
    titulo: "El proyecto en 90 segundos",
    cerrar: "Cerrar",
    pasos: ["Quiénes somos", "Cómo jugamos", "Qué logramos", "Dónde estamos hoy", "Hablemos"],
    s1: { t: "Un cuerpo técnico con idea propia.", d: "Una idea que no depende del rival, del presupuesto ni del escenario." },
    kpis: [["257", "partidos dirigidos"], ["67%", "efectividad"], ["5", "países"]],
    s2: { t: "Las formas importan.", d: "Tres principios que ordenan todo lo que hacemos." },
    principios: ["La pelota ordena", "Dibujo equilibrado", "Viajar juntos + cinco segundos"],
    s3: { t: "Resultados que respaldan la idea." },
    s4: { t: "Águilas Doradas 2026-II" },
    s5: { t: "Conversemos sobre su proyecto.", d: "Le enviamos el dossier completo y una propuesta adaptada a su club." },
    mail: "Escribir al cuerpo técnico",
    dossier: "Ver dossier Bolívar",
    ver: "Ver la pizarra",
  },
  en: {
    titulo: "The project in 90 seconds",
    cerrar: "Close",
    pasos: ["Who we are", "How we play", "What we achieved", "Where we are today", "Let's talk"],
    s1: { t: "A coaching staff with its own idea.", d: "An idea that doesn't depend on the opponent, the budget or the stage." },
    kpis: [["257", "matches managed"], ["67%", "win rate"], ["5", "countries"]],
    s2: { t: "The way matters.", d: "Three principles that order everything we do." },
    principios: ["The ball organizes", "A balanced shape", "Travel together + five seconds"],
    s3: { t: "Results that back the idea." },
    s4: { t: "Águilas Doradas 2026-II" },
    s5: { t: "Let's talk about your project.", d: "We'll send you the full dossier and a proposal tailored to your club." },
    mail: "Write to the coaching staff",
    dossier: "See Bolívar dossier",
    ver: "See the board",
  },
  pt: {
    titulo: "O projeto em 90 segundos",
    cerrar: "Fechar",
    pasos: ["Quem somos", "Como jogamos", "O que conquistamos", "Onde estamos hoje", "Vamos conversar"],
    s1: { t: "Uma comissão técnica com ideia própria.", d: "Uma ideia que não depende do adversário, do orçamento nem do cenário." },
    kpis: [["257", "jogos dirigidos"], ["67%", "aproveitamento"], ["5", "países"]],
    s2: { t: "A forma importa.", d: "Três princípios que ordenam tudo o que fazemos." },
    principios: ["A bola organiza", "Uma estrutura equilibrada", "Viajar juntos + cinco segundos"],
    s3: { t: "Resultados que sustentam a ideia." },
    s4: { t: "Águilas Doradas 2026-II" },
    s5: { t: "Vamos conversar sobre o seu projeto.", d: "Enviamos o dossiê completo e uma proposta pensada para o seu clube." },
    mail: "Escrever para a comissão técnica",
    dossier: "Ver dossiê Bolívar",
    ver: "Ver a prancheta",
  },
};

function Ordinal({ v, className = "" }) {
  return (
    <span className={`font-display font-black text-gold-400 tabular-nums leading-none ${className}`}>
      {String(v).replace(/º$/, "")}
      <span className="font-sans font-semibold text-[0.42em] align-top relative top-[0.2em] ml-[0.05em]">º</span>
    </span>
  );
}

export default function Recorrido90({ onClose }) {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [paso, setPaso] = useState(0);
  const [t0, setT0] = useState(Date.now());
  const [prog, setProg] = useState(0);
  const [pausa, setPausa] = useState(false);
  const total = 5;

  const ir = useCallback((n) => {
    if (n >= total) return onClose();
    setPaso(Math.max(0, n));
    setT0(Date.now());
    setProg(0);
  }, [onClose]);

  useEffect(() => {
    if (pausa) return;
    const start = Date.now() - prog * DURACION;
    const id = setInterval(() => {
      const p = (Date.now() - start) / DURACION;
      if (p >= 1) ir(paso + 1);
      else setProg(p);
    }, 100);
    return () => clearInterval(id);
  }, [paso, pausa, t0]); // eslint-disable-line

  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") ir(paso + 1);
      if (e.key === "ArrowLeft") ir(paso - 1);
      if (e.key === " ") { e.preventDefault(); setPausa((v) => !v); }
    };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [paso, ir, onClose]);

  const logros = RECORDS.filter((r) => r.role === "Entrenador").slice(0, 4);

  const irAPizarra = () => {
    onClose();
    setTimeout(() => {
      (document.getElementById("pizarra") || document.getElementById("juego-posicion"))?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => window.dispatchEvent(new CustomEvent("pizarra:abrir", { detail: { modo: "sistemas", valor: "IP" } })), 600);
    }, 50);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-ink-950 flex flex-col" role="dialog" aria-modal="true" aria-label={t.titulo}>
      {/* barras de progreso */}
      <div className="container-x pt-5 md:pt-7">
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <button key={i} type="button" onClick={() => ir(i)} className="flex-1 h-1 rounded-full bg-bone/15 overflow-hidden" aria-label={t.pasos[i]}>
              <div className="h-full bg-gold-500" style={{ width: i < paso ? "100%" : i === paso ? `${prog * 100}%` : "0%" }} />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">
            <span className="tabular-nums text-bone/40 mr-2">0{paso + 1}/0{total}</span>{t.pasos[paso]}
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setPausa((v) => !v)} className="p-2 text-bone/60 hover:text-bone" aria-label="Pausa">
              {pausa ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button type="button" onClick={onClose} className="p-2 text-bone/60 hover:text-bone" aria-label={t.cerrar}><X size={20} /></button>
          </div>
        </div>
      </div>

      {/* contenido */}
      <div className="flex-1 relative overflow-y-auto">
        <button type="button" onClick={() => ir(paso - 1)} className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-bone/5 hover:bg-bone/10 text-bone/60 z-10" aria-label="Anterior"><ChevronLeft /></button>
        <button type="button" onClick={() => ir(paso + 1)} className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-bone/5 hover:bg-bone/10 text-bone/60 z-10" aria-label="Siguiente"><ChevronRight /></button>

        <div key={paso} className="container-x min-h-full flex items-center py-10 md:py-16 animate-[fadeIn_0.6s_ease-out]">
          <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
          <div className="w-full max-w-5xl mx-auto">
            {paso === 0 && (
              <div>
                <h2 className="display-1 text-[clamp(2.25rem,6vw,5rem)] text-bone leading-[1.02]">{t.s1.t}</h2>
                <p className="mt-5 text-lg md:text-xl text-bone/60">{t.s1.d}</p>
                <div className="mt-10 grid grid-cols-3 gap-px bg-bone/10 rounded-2xl overflow-hidden max-w-2xl">
                  {t.kpis.map(([v, l]) => (
                    <div key={l} className="bg-ink-900 p-5">
                      <div className="font-display text-4xl md:text-5xl font-black text-gold-400">{v}</div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-bone/50 mt-2">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/60">
                  {TEAM.map((m) => (
                    <span key={m.slug}><span className="text-bone">{m.name}</span> · {tx(m, "role", lang)}</span>
                  ))}
                </div>
              </div>
            )}

            {paso === 1 && (
              <div>
                <h2 className="display-1 text-[clamp(2.25rem,6vw,5rem)] text-bone leading-[1.02]">{t.s2.t}</h2>
                <p className="mt-5 text-lg md:text-xl text-bone/60">{t.s2.d}</p>
                <div className="mt-10 grid md:grid-cols-3 gap-4">
                  {t.principios.map((p, i) => (
                    <div key={p} className="rounded-2xl border border-bone/10 bg-ink-900 p-6">
                      <div className="font-display text-4xl font-black text-gold-500/80">0{i + 1}</div>
                      <div className="font-display text-xl font-bold text-bone mt-4 leading-tight">{p}</div>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={irAPizarra} className="btn-ghost mt-8 text-sm">{t.ver}</button>
              </div>
            )}

            {paso === 2 && (
              <div>
                <h2 className="display-1 text-[clamp(2rem,5vw,4.25rem)] text-bone leading-[1.02]">{t.s3.t}</h2>
                <div className="mt-10 grid md:grid-cols-2 gap-px bg-bone/10 rounded-2xl overflow-hidden">
                  {logros.map((r) => (
                    <div key={r.title + r.year} className="bg-ink-900 p-5 md:p-6 flex items-center gap-4">
                      <img src={r.logo} alt="" className="w-10 h-10 object-contain flex-shrink-0" />
                      <div>
                        <div className="font-display text-lg md:text-xl font-bold text-bone leading-tight">{tx(r, "title", lang)}</div>
                        <div className="text-xs text-bone/50 mt-1">{r.club} · <span className="text-gold-500">{r.year}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {paso === 3 && (
              <div>
                <div className="flex items-center gap-4">
                  <img src={CURRENT_PROCESS.logo} alt="" className="w-14 h-14 object-contain" />
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-bone">{t.s4.t}</h2>
                </div>
                <div className="mt-10 flex items-end gap-5">
                  <Ordinal v={CURRENT_PROCESS.highlight.rank} className="text-8xl md:text-9xl" />
                  <div className="pb-3">
                    <div className="font-display text-2xl md:text-3xl font-bold text-bone leading-tight">{CURRENT_PROCESS.highlight[lang] ?? CURRENT_PROCESS.highlight.es}</div>
                    <div className="text-gold-500 mt-1">{CURRENT_PROCESS.highlight[`sub_${lang}`] ?? CURRENT_PROCESS.highlight.sub_es}</div>
                  </div>
                </div>
                <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-2 text-center">
                  {CURRENT_PROCESS.stats.map((st) => (
                    <div key={st.es} className="bg-ink-900 border border-bone/10 rounded-xl p-3">
                      <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1 truncate">{st[lang] ?? st.es}</div>
                      <Ordinal v={st.rank} className="text-3xl" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {paso === 4 && (
              <div>
                <h2 className="display-1 text-[clamp(2.25rem,6vw,5rem)] text-bone leading-[1.02]">{t.s5.t}</h2>
                <p className="mt-5 text-lg md:text-xl text-bone/60 max-w-2xl">{t.s5.d}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a href="mailto:cuerpotecnicorobatto@gmail.com" className="btn-gold">{t.mail}</a>
                  <a href="/dossier-bolivar-2025" className="btn-ghost">{t.dossier}</a>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* navegación en celular */}
      <div className="md:hidden container-x pb-6 pt-3 flex justify-between border-t border-bone/10">
        <button type="button" onClick={() => ir(paso - 1)} className="p-3 rounded-full bg-bone/5 text-bone/70" aria-label="Anterior"><ChevronLeft /></button>
        <button type="button" onClick={() => ir(paso + 1)} className="p-3 rounded-full bg-gold-500 text-ink-900" aria-label="Siguiente"><ChevronRight /></button>
      </div>
    </div>
  );
}
