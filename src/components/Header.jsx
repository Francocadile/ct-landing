// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "../data/site";
import { useLang } from "../i18n/LanguageContext.jsx";

const NAV = [
  { es: "Cuerpo técnico", en: "Staff", pt: "Comissão técnica",       href: "/#staff" },
  { es: "El juego",       en: "The game", pt: "O jogo",    href: "/#el-juego" },
  { es: "Rendimiento",    en: "Performance", pt: "Desempenho", href: "/#records" },
  { es: "Método",         en: "Method", pt: "Método",      href: "/#metodo" },
  { es: "OpenBase",       en: "OpenBase", pt: "OpenBase",    href: "/#openbase" },
  { es: "Videos",         en: "Videos", pt: "Vídeos",      href: "/#videos" },
  { es: "Modelo",         en: "Model", pt: "Modelo",       href: "/modelo" },
  { es: "Manual",         en: "Manual", pt: "Manual",      href: "/manual-modelo" },
  { es: "Contacto",       en: "Contact", pt: "Contato",     href: "/#contacto" },
];

function LangToggle({ className = "" }) {
  const { lang, setLang } = useLang();
  const opt = (code, label) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`px-2 py-0.5 text-xs font-semibold uppercase tracking-wide rounded transition-colors ${
        lang === code
          ? "bg-gold-500 text-ink-900"
          : "text-bone/70 hover:text-gold-500"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className={`inline-flex items-center gap-0.5 rounded-md border border-bone/15 p-0.5 ${className}`}>
      {opt("es", "ES")}
      {opt("en", "EN")}
      {opt("pt", "PT")}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("/");
  const { lang } = useLang();

  useEffect(() => {
    const onChange = () => {
      const { pathname, hash } = window.location;
      setActive(pathname + (hash || ""));
    };
    onChange();
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);

  const linkCls = (href) =>
    `text-sm transition-colors ${
      active === href
        ? "text-gold-500 font-semibold"
        : "text-bone/80 hover:text-gold-500"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-bone/10 bg-ink-900/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="/" className="font-display font-bold text-bone text-lg tracking-tight">
          {SITE.name}
        </a>

        <nav className="hidden gap-6 xl:flex xl:items-center">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className={linkCls(item.href)}>
              {item[lang]}
            </a>
          ))}
          <LangToggle className="ml-1" />
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <LangToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-bone/80 hover:text-bone"
            aria-label={lang === "es" ? "Abrir menú" : lang === "pt" ? "Abrir menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-bone/10 bg-ink-800 xl:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block px-5 py-3.5 text-sm ${linkCls(item.href)} hover:bg-bone/5`}
            >
              {item[lang]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
