import React, { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({
  lang: "es",
  setLang: () => {},
  toggle: () => {},
});

const STORAGE_KEY = "ct-lang";

function getInitialLang() {
  if (typeof window === "undefined") return "es";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "es" || saved === "en" || saved === "pt") return saved;
  const nav = (window.navigator.language || "").toLowerCase();
  if (nav.startsWith("pt")) return "pt";
  return "es";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  }, [lang]);

  const setLang = (next) => {
    if (next === "es" || next === "en" || next === "pt") setLangState(next);
  };
  const toggle = () => setLangState((l) => (l === "es" ? "en" : l === "en" ? "pt" : "es"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

// Helper: pick the right value from a { es, en } object, falling back to es.
export function pick(copy, lang) {
  if (!copy) return copy;
  return copy[lang] ?? copy.es;
}

// Helper para campos con sufijo: tx(obj, "title", lang) → obj.title_pt / obj.title_en / obj.title
export function tx(obj, key, lang) {
  if (!obj) return undefined;
  if (lang === "es") return obj[key];
  return obj[`${key}_${lang}`] ?? obj[key];
}
