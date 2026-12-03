import { ArrowUpRight } from "lucide-react";
import SemanaTipo from "../components/SemanaTipo.jsx";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: {
    links: [
      { t: "Modelo de juego completo", d: "Objetivos, mapa conceptual, protocolo, fases y principios.", href: "/modelo" },
      { t: "Manual del modelo", d: "El documento de referencia del cuerpo técnico.", href: "/manual-modelo" },
      { t: "El arte de ser protagonistas", d: "Ensayo sobre el juego de posición.", href: "/el-arte-de-ser-protagonistas" },
    ],
  },
  en: {
    links: [
      { t: "Full playing model", d: "Objectives, concept map, protocol, phases and principles.", href: "/modelo" },
      { t: "The model manual", d: "The coaching staff's reference document.", href: "/manual-modelo" },
      { t: "The art of being protagonists", d: "An essay on positional play.", href: "/el-arte-de-ser-protagonistas" },
    ],
  },
  pt: {
    links: [
      { t: "Modelo de jogo completo", d: "Objetivos, mapa conceitual, protocolo, fases e princípios.", href: "/modelo" },
      { t: "Manual do modelo", d: "O documento de referência da comissão técnica.", href: "/manual-modelo" },
      { t: "A arte de ser protagonistas", d: "Um ensaio sobre o jogo de posição.", href: "/el-arte-de-ser-protagonistas" },
    ],
  },
};

export default function Metodo() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  return (
    <section className="bg-ink-900 py-20 md:py-28 border-t border-bone/10">
      <div className="container-x">
        <SemanaTipo />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {t.links.map((l) => (
            <a key={l.href} href={l.href} className="group bg-ink-800 hover:bg-ink-700 transition-colors p-6 md:p-8 flex flex-col">
              <div className="font-display text-xl md:text-2xl font-bold text-bone group-hover:text-gold-400 transition-colors leading-tight">{l.t}</div>
              <p className="text-sm text-bone/50 mt-2">{l.d}</p>
              <ArrowUpRight size={16} className="mt-6 text-bone/40 group-hover:text-gold-400 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
