// src/pages/NotFound.jsx — página 404 con el estilo de la web
import { useLang } from "../i18n/LanguageContext.jsx";

const COPY = {
  es: { t: "Esta página no existe.", d: "Puede que el enlace haya cambiado. Volvé al inicio o mirá el modelo de juego.", inicio: "Ir al inicio", modelo: "Ver el modelo" },
  en: { t: "This page doesn't exist.", d: "The link may have changed. Go back home or see the playing model.", inicio: "Go home", modelo: "See the model" },
  pt: { t: "Esta página não existe.", d: "Talvez o link tenha mudado. Volte ao início ou veja o modelo de jogo.", inicio: "Ir ao início", modelo: "Ver o modelo" },
};

export default function NotFound() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  return (
    <main className="bg-ink-900 min-h-[70vh] flex items-center">
      <div className="container-x py-24">
        <div className="font-display text-[clamp(5rem,16vw,10rem)] font-black leading-none text-gold-500/90">404</div>
        <h1 className="mt-4 display-2 text-[clamp(1.8rem,4vw,3rem)] text-bone">{t.t}</h1>
        <p className="mt-4 text-bone/60 max-w-xl">{t.d}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="btn-gold">{t.inicio}</a>
          <a href="/modelo" className="inline-flex items-center rounded-full border border-bone/20 px-5 py-2.5 text-sm text-bone/80 hover:text-gold-500">{t.modelo}</a>
        </div>
      </div>
    </main>
  );
}
