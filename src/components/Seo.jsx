// src/components/Seo.jsx — título, descripción y canonical por ruta
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "../i18n/LanguageContext.jsx";

const BASE = "https://flaviorobatto.com";
const RUTAS = {
  "/": {
    es: ["Flavio Robatto · Director Técnico · Las formas importan", "Flavio Robatto, director técnico argentino: idea de juego, cuerpo técnico, método de trabajo, estadísticas, CV y proceso actual en Águilas Doradas."],
    en: ["Flavio Robatto · Head Coach · The way matters", "Flavio Robatto, Argentine head coach: playing idea, coaching staff, working method, statistics, CV and current process at Águilas Doradas."],
    pt: ["Flavio Robatto · Treinador · A forma importa", "Flavio Robatto, treinador argentino: ideia de jogo, comissão técnica, método de trabalho, estatísticas, currículo e processo atual no Águilas Doradas."],
  },
  "/modelo": {
    es: ["Modelo de juego · Flavio Robatto", "Objetivos, mapa conceptual, protocolo, fases y principios del modelo de juego de Flavio Robatto."],
    en: ["Playing model · Flavio Robatto", "Objectives, concept map, protocol, phases and principles of Flavio Robatto's playing model."],
    pt: ["Modelo de jogo · Flavio Robatto", "Objetivos, mapa conceitual, protocolo, fases e princípios do modelo de jogo de Flavio Robatto."],
  },
  "/manual-modelo": {
    es: ["Manual del modelo · Flavio Robatto", "El documento de referencia del cuerpo técnico de Flavio Robatto."],
    en: ["Model manual · Flavio Robatto", "The reference document of Flavio Robatto's coaching staff."],
    pt: ["Manual do modelo · Flavio Robatto", "O documento de referência da comissão técnica de Flavio Robatto."],
  },
  "/el-arte-de-ser-protagonistas": {
    es: ["El arte de ser protagonistas · Flavio Robatto", "Ensayo de Flavio Robatto sobre el juego de posición."],
    en: ["The art of being protagonists · Flavio Robatto", "Flavio Robatto's essay on positional play."],
    pt: ["A arte de ser protagonistas · Flavio Robatto", "Ensaio de Flavio Robatto sobre o jogo de posição."],
  },
  "/cv": {
    es: ["CV · Flavio Robatto", "Currículum de Flavio Robatto en una hoja: trayectoria, palmarés, estadísticas e idea de juego. Descargable en PDF."],
    en: ["CV · Flavio Robatto", "Flavio Robatto's one-page CV: career, honours, statistics and playing idea. Downloadable as PDF."],
    pt: ["Currículo · Flavio Robatto", "Currículo de Flavio Robatto em uma página: trajetória, títulos, estatísticas e ideia de jogo. Para baixar em PDF."],
  },
  "/ejercicios": {
    es: ["Bitácora de ejercicios · Flavio Robatto", "Todas las tareas de entrenamiento de Flavio Robatto: fichas con objetivo y consignas, y 142 videos sesión por sesión, filtrables."],
    en: ["Drill log · Flavio Robatto", "All of Flavio Robatto's training drills: cards with objective and instructions, and 142 videos session by session, filterable."],
    pt: ["Diário de exercícios · Flavio Robatto", "Todas as tarefas de treino de Flavio Robatto: fichas com objetivo e instruções, e 142 vídeos sessão por sessão, filtráveis."],
  },
};

function setMeta(sel, attr, val) {
  let el = document.head.querySelector(sel);
  if (!el) {
    el = document.createElement(sel.startsWith("link") ? "link" : "meta");
    const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, val);
}

// Lleva a la sección del link (/#records, /#staff…) aunque se llegue desde otra página:
// espera a que la sección exista y recién ahí hace scroll, descontando el header fijo.
function irAlAncla(hash) {
  const id = decodeURIComponent((hash || "").replace(/^#/, ""));
  if (!id || id === "tour") return;
  const inicio = performance.now();
  const buscar = () => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
      // segundo ajuste por si imágenes o videos cambiaron la altura mientras scrolleaba
      setTimeout(() => {
        const y2 = el.getBoundingClientRect().top + window.scrollY - 72;
        if (Math.abs(window.scrollY - y2) > 40) window.scrollTo({ top: y2, behavior: "smooth" });
      }, 700);
    } else if (performance.now() - inicio < 4000) {
      requestAnimationFrame(buscar);
    }
  };
  requestAnimationFrame(buscar);
}

export default function Seo() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    irAlAncla(window.location.hash);
    const onHash = () => irAlAncla(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => { if (hash) irAlAncla(hash); }, [pathname, hash]);
  const { lang } = useLang();
  useEffect(() => {
    const r = RUTAS[pathname];
    const url = BASE + (pathname === "/" ? "/" : pathname);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    if (!r) return;
    const [title, desc] = r[lang] ?? r.es;
    document.title = title;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
  }, [pathname, lang]);
  return null;
}
