import Pizarra from "../components/Pizarra.jsx";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: { eyebrow: "Pizarra", title: "El juego, en movimiento.", lead: "Los sistemas, las fases y la reacción tras pérdida, explicados en la cancha.", ensayo: "Leer el ensayo", modelo: "Ver el modelo completo" },
  en: { eyebrow: "Board", title: "The game, in motion.", lead: "Systems, phases and reaction after losing the ball, explained on the pitch.", ensayo: "Read the essay", modelo: "See the full model" },
  pt: { eyebrow: "Prancheta", title: "O jogo, em movimento.", lead: "Sistemas, fases e reação após a perda, explicados no campo.", ensayo: "Ler o ensaio", modelo: "Ver o modelo completo" },
};

export default function PizarraSeccion() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  return (
    <section id="pizarra" className="bg-ink-900 py-20 md:py-28 border-t border-bone/10 scroll-mt-16">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="eyebrow mb-5">{t.eyebrow}</div>
            <h2 className="display-2 text-[clamp(1.75rem,4vw,3rem)] text-bone leading-[1.05]">{t.title}</h2>
            <p className="mt-4 text-bone/55">{t.lead}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/el-arte-de-ser-protagonistas" className="btn-ghost text-sm">{t.ensayo}</a>
            <a href="/modelo" className="btn-ghost text-sm">{t.modelo}</a>
          </div>
        </div>
        <Pizarra />
      </div>
    </section>
  );
}
