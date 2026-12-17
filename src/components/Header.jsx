// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "../data/site";
import { useLang } from "../i18n/LanguageContext.jsx";

// Seis universos (propuesta ejecutiva, punto 03)
const NAV = [
  { es: "El entrenador", en: "The coach", pt: "O treinador", items: [
    { es: "Cuerpo técnico", en: "Coaching staff", pt: "Comissão técnica", href: "/#staff" },
    { es: "Trayectoria", en: "Career", pt: "Trajetória", href: "/#clubes" },
    { es: "CV", en: "CV", pt: "CV", href: "/cv" },
  ] },
  { es: "El juego", en: "The game", pt: "O jogo", items: [
    { es: "Tres principios", en: "Three principles", pt: "Três princípios", href: "/#el-juego" },
    { es: "Pizarra interactiva", en: "Interactive board", pt: "Prancheta interativa", href: "/#pizarra" },
    { es: "Modelo de juego", en: "Playing model", pt: "Modelo de jogo", href: "/modelo" },
  ] },
  { es: "El método", en: "The method", pt: "O método", items: [
    { es: "Semana tipo", en: "Typical week", pt: "Semana tipo", href: "/#metodo" },
    { es: "Bitácora de ejercicios", en: "Drill log", pt: "Diário de exercícios", href: "/ejercicios" },
    { es: "OpenBase", en: "OpenBase", pt: "OpenBase", href: "/#openbase" },
  ] },
  { es: "El pensamiento", en: "The thinking", pt: "O pensamento", items: [
    { es: "El arte de ser protagonistas", en: "The art of being protagonists", pt: "A arte de ser protagonistas", href: "/el-arte-de-ser-protagonistas" },
    { es: "Manual del modelo", en: "Model manual", pt: "Manual do modelo", href: "/manual-modelo" },
    { es: "Artículos", en: "Articles", pt: "Artigos", href: "/blog" },
  ] },
  { es: "El rendimiento", en: "Performance", pt: "Desempenho", items: [
    { es: "Último proceso", en: "Latest process", pt: "Último processo", href: "/#ultimo-proceso" },
    { es: "En números", en: "In numbers", pt: "Em números", href: "/#records" },
    { es: "Análisis externo", en: "External analysis", pt: "Análise externa", href: "/#datos" },
    { es: "En los libros", en: "In print", pt: "Nos livros", href: "/#libro" },
    { es: "Videoteca", en: "Video library", pt: "Videoteca", href: "/#videos" },
  ] },
  { es: "Institucional", en: "For clubs", pt: "Institucional", items: [
    { es: "El proyecto en 90 segundos", en: "The project in 90 seconds", pt: "O projeto em 90 segundos", href: "/#tour" },
    { es: "Qué entregamos", en: "What we deliver", pt: "O que entregamos", href: "/#propuesta" },
    { es: "Dossier Bolívar", en: "Bolívar dossier", pt: "Dossiê Bolívar", href: "/dossier-bolivar-2025" },
    { es: "Contacto", en: "Contact", pt: "Contato", href: "/#contacto" },
  ] },
];
const CTA = { es: "Contacto", en: "Contact", pt: "Contato" };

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

  // En la home, los links /#seccion no recargan la página: actualizan la URL y bajan a la sección
  const irA = (e, href) => {
    setOpen(false);
    if (href.startsWith("/#") && window.location.pathname === "/") {
      e.preventDefault();
      history.pushState(null, "", href);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  };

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

        <nav className="hidden xl:flex xl:items-center gap-1">
          {NAV.map((g) => {
            const on = g.items.some((it) => it.href === active);
            return (
              <div key={g.es} className="relative group">
                <button type="button" className={`px-3 py-2 text-sm transition-colors ${on ? "text-gold-500 font-semibold" : "text-bone/80 group-hover:text-gold-500"}`}>
                  {g[lang]}
                </button>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2">
                  <div className="min-w-[240px] rounded-xl border border-bone/10 bg-ink-900/95 backdrop-blur-md p-2 shadow-2xl">
                    {g.items.map((it) => (
                      <a key={it.href} href={it.href} onClick={(e) => irA(e, it.href)} className={`block rounded-lg px-3 py-2.5 hover:bg-bone/5 ${linkCls(it.href)}`}>
                        {it[lang]}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <a href="/cv" className="ml-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide rounded-md border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-ink-900 transition-colors">CV</a>
          <a href="/#contacto" onClick={(e) => irA(e, "/#contacto")} className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wide rounded-md bg-gold-500 text-ink-900 hover:bg-gold-400 transition-colors">{CTA[lang]}</a>
          <LangToggle className="ml-2" />
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <a href="/cv" className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide rounded border border-gold-500/50 text-gold-500">CV</a>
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
        <div className="border-t border-bone/10 bg-ink-800 xl:hidden max-h-[calc(100svh-4rem)] overflow-y-auto pb-4">
          {NAV.map((g) => (
            <div key={g.es} className="px-5 pt-4">
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-1">{g[lang]}</div>
              {g.items.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  onClick={(e) => irA(e, it.href)}
                  className={`block py-2.5 text-[15px] ${linkCls(it.href)}`}
                >
                  {it[lang]}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
