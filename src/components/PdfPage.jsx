// src/components/PdfPage.jsx — visor de PDF con el estilo de la web (Dossier Bolívar, Bitácora)
import { useEffect } from "react";
import { ExternalLink, Download } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: { abrir: "Abrir en nueva pestaña", bajar: "Descargar PDF", ayuda: "Si tu celular no muestra el documento, tocá “Abrir en nueva pestaña”." },
  en: { abrir: "Open in a new tab", bajar: "Download PDF", ayuda: "If your phone doesn't show the document, tap “Open in a new tab”." },
  pt: { abrir: "Abrir em nova aba", bajar: "Baixar PDF", ayuda: "Se o seu celular não mostrar o documento, toque em “Abrir em nova aba”." },
};

export default function PdfPage({ eyebrow, titulo, lead, src }) {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const L = (x) => (typeof x === "object" && x !== null && !x.$$typeof ? x[lang] ?? x.es : x);
  useEffect(() => { document.title = `${L(titulo)} · Flavio Robatto`; }, [lang]);
  return (
    <main className="bg-ink-900">
      <section className="container-x pt-14 md:pt-20 pb-8">
        <div className="eyebrow mb-4">{L(eyebrow)}</div>
        <h1 className="display-2 text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] text-bone max-w-4xl">{L(titulo)}</h1>
        {lead && <p className="mt-5 text-bone/60 text-lg max-w-2xl">{L(lead)}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={src} target="_blank" rel="noreferrer" className="btn-gold inline-flex items-center gap-2"><ExternalLink size={16} />{t.abrir}</a>
          <a href={src} download className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-5 py-2.5 text-sm text-bone/80 hover:text-gold-500 hover:border-gold-500/50"><Download size={16} />{t.bajar}</a>
        </div>
      </section>
      <section className="container-x pb-16">
        <div className="rounded-2xl overflow-hidden border border-bone/10 bg-ink-950">
          <iframe title={L(titulo)} src={src} className="w-full h-[80vh]" />
        </div>
        <p className="mt-4 text-sm text-bone/45">{t.ayuda}</p>
      </section>
    </main>
  );
}
