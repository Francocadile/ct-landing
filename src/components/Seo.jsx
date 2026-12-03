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
    es: ["CV · Flavio Robatto", "Currículum ejecutivo y ampliado de Flavio Robatto: trayectoria, palmarés, estadísticas e idea de juego. Descargable en PDF."],
    en: ["CV · Flavio Robatto", "Flavio Robatto's executive and extended CV: career, honours, statistics and playing idea. Downloadable as PDF."],
    pt: ["Currículo · Flavio Robatto", "Currículo executivo e completo de Flavio Robatto: trajetória, títulos, estatísticas e ideia de jogo. Para baixar em PDF."],
  },
  "/ejercicios": {
    es: ["Biblioteca de ejercicios · Flavio Robatto", "Tareas de entrenamiento de Flavio Robatto con objetivo, consignas y video, filtrables por momento del juego."],
    en: ["Drill library · Flavio Robatto", "Flavio Robatto's training drills with objective, instructions and video, filterable by moment of the game."],
    pt: ["Biblioteca de exercícios · Flavio Robatto", "Tarefas de treino de Flavio Robatto com objetivo, instruções e vídeo, filtráveis por momento do jogo."],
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

export default function Seo() {
  const { pathname } = useLocation();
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
