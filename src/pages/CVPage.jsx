// src/pages/CVPage.jsx — CV ejecutivo (2 páginas) y ampliado, ES/EN/PT, imprimible
import { useEffect, useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";
import { useLang, tx } from "../i18n/LanguageContext.jsx";
import { TEAM } from "../data/staff.js";
import { RECORDS, SEASONS, CURRENT_PROCESS } from "../data/results.js";
import { FLAVIO_TIMELINE } from "../data/experience.js";

const EMAIL = "cuerpotecnicorobatto@gmail.com";
const WEB = "flaviorobatto.com";

const MES = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
};
const PAIS = {
  Ecuador: { en: "Ecuador", pt: "Equador" }, Colombia: { en: "Colombia", pt: "Colômbia" },
  "Perú": { en: "Peru", pt: "Peru" }, Bolivia: { en: "Bolivia", pt: "Bolívia" },
};
const ROL = {
  "Director Técnico": { en: "Head Coach", pt: "Treinador principal" },
  "Asistente Técnico": { en: "Assistant Coach", pt: "Auxiliar técnico" },
};

const T = {
  es: {
    titulo: "Currículum", ejecutivo: "Ejecutivo", ampliado: "Ampliado", imprimir: "Imprimir", descargar: "Descargar PDF",
    rol: "Director Técnico", lema: "Las formas importan.",
    perfilT: "Perfil",
    perfil: "Entrenador argentino con trayectoria en primera división de Argentina, Bolivia, Colombia, Ecuador y Perú. Construye equipos protagonistas a partir de la pelota, con una identidad de juego reconocible, planificación detallada de los microciclos y un cuerpo técnico integral con herramientas propias de análisis y control de cargas.",
    kpiT: "En números",
    kpis: ["partidos dirigidos", "efectividad", "títulos como entrenador principal", "países"],
    trayT: "Trayectoria", hoy: "actualidad",
    palT: "Palmarés", comoDT: "Como entrenador principal", comoAT: "Como asistente técnico", amistoso: "torneo amistoso internacional",
    hitosT: "Hitos internacionales",
    hitos: [
      "Bolívar · CONMEBOL Libertadores 2024: clasificado a octavos de final como líder del Grupo E, por delante de Flamengo, Millonarios y Palestino.",
      "Nacional Potosí · primera clasificación del club a la CONMEBOL Libertadores (2022) y clasificación a la Sudamericana 2024.",
      "Bolívar · entre los equipos más goleadores del mundo desde 2024: solo Bayern, Barcelona y PSG marcaron más goles (Sofascore, temporada 2024-2025).",
    ],
    actualT: "Proceso actual · Águilas Doradas 2026-II",
    actual: "5º de Sudamérica en intensidad sin balón y mejor equipo de Colombia en ese indicador (CIES Football Observatory). En la liga colombiana:",
    compT: "Competencias",
    comp: ["Planificación y estrategia", "Dirección de partido", "Modelo de juego y balón parado", "Gestión de cuerpo técnico y procesos", "Análisis de rendimiento con datos (OpenBase)", "Desarrollo de futbolistas"],
    idT: "Idea de juego",
    id: [
      ["La pelota ordena", "La posesión con intención organiza al equipo: con la pelota decidimos dónde y cómo jugar."],
      ["Dibujo equilibrado", "Una estructura que ataca mientras ya se prepara para defender."],
      ["Viajar juntos + cinco segundos", "Distancias cortas entre líneas y, tras la pérdida, cinco segundos para recuperar."],
    ],
    ctT: "Cuerpo técnico",
    contactoT: "Contacto",
    // ampliado
    statsT: "Estadísticas por temporada", global: "Global", club: "Club", temp: "Temp.", pj: "PJ", g: "G", e: "E", p: "P", gf: "GF", gc: "GC", ef: "Ef.",
    statsNota: "Efectividad = (G + E/2) / PJ. Fuente: registros del cuerpo técnico. Corte: diciembre de 2026. Águilas Doradas no se incluye en el récord.",
    bioT: "Biografía",
    metT: "Método de trabajo",
    met: [
      "Semana tipo con orientación diaria: recuperación (MD+2), fuerza (MD-4), estructura (MD-3), velocidad (MD-2) y activación (MD-1).",
      "Cada día integra trabajo táctico, cognitivo y físico, con compensatorio individual-grupal.",
      "Control de cargas con GPS, esfuerzo percibido y wellness en OpenBase, la plataforma desarrollada por el propio cuerpo técnico.",
      "Análisis de rival, plan de partido y cumplimiento de consignas en video para cada partido.",
    ],
    sistT: "Estructuras de referencia",
    sist: "Sistema base 1-4-3-3 · inicio y progresión 1-2-3-2-3 · ataque 1-3-2-2-3 · fase defensiva 1-4-1-4-1 y 1-4-4-2, entendidas como herramientas adaptables y no como dibujos rígidos.",
    pubT: "Contenidos propios",
    pub: ["Modelo de juego completo", "Manual del modelo", "Ensayo «El arte de ser protagonistas»", "Canal de YouTube con análisis y sesiones de entrenamiento"],
    pag: "Página",
  },
  en: {
    titulo: "Curriculum vitae", ejecutivo: "Executive", ampliado: "Extended", imprimir: "Print", descargar: "Download PDF",
    rol: "Head Coach", lema: "The way matters.",
    perfilT: "Profile",
    perfil: "Argentine coach with top-flight experience in Argentina, Bolivia, Colombia, Ecuador and Peru. He builds teams that take the initiative through the ball, with a recognizable playing identity, detailed microcycle planning and a complete coaching staff with its own analysis and load-monitoring tools.",
    kpiT: "In numbers",
    kpis: ["matches managed", "win rate", "titles as head coach", "countries"],
    trayT: "Career", hoy: "present",
    palT: "Honours", comoDT: "As head coach", comoAT: "As assistant coach", amistoso: "international friendly tournament",
    hitosT: "International milestones",
    hitos: [
      "Bolívar · CONMEBOL Libertadores 2024: reached the round of 16 as Group E leaders, ahead of Flamengo, Millonarios and Palestino.",
      "Nacional Potosí · the club's first-ever CONMEBOL Libertadores qualification (2022) and qualification for the 2024 Sudamericana.",
      "Bolívar · among the highest-scoring teams in the world since 2024: only Bayern, Barcelona and PSG scored more (Sofascore, 2024-2025 season).",
    ],
    actualT: "Current process · Águilas Doradas 2026-II",
    actual: "5th in South America for out-of-possession intensity and the best team in Colombia on that metric (CIES Football Observatory). In the Colombian league:",
    compT: "Skills",
    comp: ["Planning and strategy", "Match management", "Playing model and set pieces", "Staff and process management", "Data-driven performance analysis (OpenBase)", "Player development"],
    idT: "Playing idea",
    id: [
      ["The ball organizes", "Purposeful possession organizes the team: with the ball we decide where and how to play."],
      ["A balanced shape", "A structure that attacks while already preparing to defend."],
      ["Travel together + five seconds", "Short distances between lines and, after losing the ball, five seconds to win it back."],
    ],
    ctT: "Coaching staff",
    contactoT: "Contact",
    statsT: "Statistics by season", global: "Overall", club: "Club", temp: "Season", pj: "MP", g: "W", e: "D", p: "L", gf: "GF", gc: "GA", ef: "Rate",
    statsNota: "Win rate = (W + D/2) / MP. Source: coaching staff records. Cut-off: December 2026. Águilas Doradas is not included in the record.",
    bioT: "Biography",
    metT: "Working method",
    met: [
      "A typical week with a daily orientation: recovery (MD+2), strength (MD-4), structure (MD-3), speed (MD-2) and activation (MD-1).",
      "Every day combines tactical, cognitive and physical work, with individual-group compensatory training.",
      "Load monitoring with GPS, perceived effort and wellness in OpenBase, the platform built by the coaching staff itself.",
      "Opposition analysis, match plan and video review of tactical compliance for every match.",
    ],
    sistT: "Reference structures",
    sist: "Base system 1-4-3-3 · build-up and progression 1-2-3-2-3 · attack 1-3-2-2-3 · defensive phase 1-4-1-4-1 and 1-4-4-2, used as adaptable tools rather than rigid shapes.",
    pubT: "Own content",
    pub: ["Full playing model", "Model manual", "Essay “The art of being protagonists”", "YouTube channel with analysis and training sessions"],
    pag: "Page",
  },
  pt: {
    titulo: "Currículo", ejecutivo: "Executivo", ampliado: "Completo", imprimir: "Imprimir", descargar: "Baixar PDF",
    rol: "Treinador", lema: "A forma importa.",
    perfilT: "Perfil",
    perfil: "Treinador argentino com trajetória na primeira divisão da Argentina, Bolívia, Colômbia, Equador e Peru. Constrói equipes protagonistas a partir da bola, com uma identidade de jogo reconhecível, planejamento detalhado dos microciclos e uma comissão técnica completa, com ferramentas próprias de análise e controle de cargas.",
    kpiT: "Em números",
    kpis: ["jogos dirigidos", "aproveitamento", "títulos como treinador principal", "países"],
    trayT: "Trajetória", hoy: "atual",
    palT: "Títulos", comoDT: "Como treinador principal", comoAT: "Como auxiliar técnico", amistoso: "torneio amistoso internacional",
    hitosT: "Marcos internacionais",
    hitos: [
      "Bolívar · CONMEBOL Libertadores 2024: classificado às oitavas de final como líder do Grupo E, à frente de Flamengo, Millonarios e Palestino.",
      "Nacional Potosí · primeira classificação do clube à CONMEBOL Libertadores (2022) e classificação à Sul-Americana 2024.",
      "Bolívar · entre as equipes mais goleadoras do mundo desde 2024: apenas Bayern, Barcelona e PSG marcaram mais gols (Sofascore, temporada 2024-2025).",
    ],
    actualT: "Processo atual · Águilas Doradas 2026-II",
    actual: "5º da América do Sul em intensidade sem a bola e melhor equipe da Colômbia nesse indicador (CIES Football Observatory). Na liga colombiana:",
    compT: "Competências",
    comp: ["Planejamento e estratégia", "Direção de jogo", "Modelo de jogo e bola parada", "Gestão da comissão técnica e de processos", "Análise de desempenho com dados (OpenBase)", "Desenvolvimento de jogadores"],
    idT: "Ideia de jogo",
    id: [
      ["A bola organiza", "A posse com intenção organiza a equipe: com a bola decidimos onde e como jogar."],
      ["Uma estrutura equilibrada", "Uma estrutura que ataca já se preparando para defender."],
      ["Viajar juntos + cinco segundos", "Distâncias curtas entre linhas e, após a perda, cinco segundos para recuperar."],
    ],
    ctT: "Comissão técnica",
    contactoT: "Contato",
    statsT: "Estatísticas por temporada", global: "Global", club: "Clube", temp: "Temp.", pj: "J", g: "V", e: "E", p: "D", gf: "GP", gc: "GC", ef: "Aprov.",
    statsNota: "Aproveitamento = (V + E/2) / J. Fonte: registros da comissão técnica. Corte: dezembro de 2026. Águilas Doradas não está incluído no recorde.",
    bioT: "Biografia",
    metT: "Método de trabalho",
    met: [
      "Semana tipo com orientação diária: recuperação (MD+2), força (MD-4), estrutura (MD-3), velocidade (MD-2) e ativação (MD-1).",
      "Cada dia integra trabalho tático, cognitivo e físico, com compensatório individual-grupal.",
      "Controle de cargas com GPS, esforço percebido e bem-estar no OpenBase, a plataforma desenvolvida pela própria comissão técnica.",
      "Análise do adversário, plano de jogo e cumprimento das instruções em vídeo para cada partida.",
    ],
    sistT: "Estruturas de referência",
    sist: "Sistema base 1-4-3-3 · saída e progressão 1-2-3-2-3 · ataque 1-3-2-2-3 · fase defensiva 1-4-1-4-1 e 1-4-4-2, entendidas como ferramentas adaptáveis e não como desenhos rígidos.",
    pubT: "Conteúdos próprios",
    pub: ["Modelo de jogo completo", "Manual do modelo", "Ensaio «A arte de ser protagonistas»", "Canal no YouTube com análises e sessões de treino"],
    pag: "Página",
  },
};

function fecha(v, lang) {
  if (!v) return null;
  const [y, m] = String(v).split("-");
  return m ? `${MES[lang][Number(m) - 1]} ${y}` : y;
}

function Hoja({ children, n, total, t }) {
  return (
    <section className="cv-hoja relative mx-auto bg-[#FBF8F1] text-[#16161A] shadow-2xl w-[210mm] h-[297mm] overflow-hidden px-[16mm] py-[14mm] mb-8 print:mb-0 print:shadow-none">
      {children}
    </section>
  );
}

const H = ({ children }) => (
  <h2 className="text-[8.5pt] uppercase tracking-[0.22em] font-semibold text-[#9A7330] border-b border-[#16161A]/15 pb-1.5 mb-1 mt-[3.2mm] first:mt-0">{children}</h2>
);

export default function CVPage() {
  const { lang } = useLang();
  const t = T[lang] ?? T.es;
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const printMode = params.get("print") === "1";


  const flavio = TEAM.find((m) => m.slug === "flavio-robatto");
  const temporadas = SEASONS.filter((s) => s.year);
  const tot = useMemo(
    () => temporadas.reduce((a, s) => { for (const k of ["pj", "v", "e", "d", "gf", "gc"]) a[k] += s.stats[k]; return a; }, { pj: 0, v: 0, e: 0, d: 0, gf: 0, gc: 0 }),
    [temporadas]
  );
  const ef = (s) => Math.round(((s.v + s.e / 2) / s.pj) * 100);
  const tray = [...FLAVIO_TIMELINE].reverse();
  const dt = RECORDS.filter((r) => /Entrenador|Director/.test(r.role));
  const at = RECORDS.filter((r) => /Asistente/.test(r.role));
  const pais = (c) => (lang === "es" ? c : PAIS[c]?.[lang] ?? c);
  const rol = (r) => (lang === "es" ? r : ROL[r]?.[lang] ?? r);
  const pdf = () => `/docs/flavio-robatto-cv-${lang}.pdf`;

  const Cabecera = (
    <header className="flex items-start justify-between gap-6 border-b-2 border-[#16161A] pb-4 mb-5">
      <div>
        <div className="font-display text-[26pt] md:text-[30pt] font-black leading-none tracking-tight">Flavio Robatto</div>
        <div className="mt-2 text-[10pt] uppercase tracking-[0.2em] text-[#9A7330] font-semibold">{t.rol}</div>
        <div className="mt-1 font-display italic text-[11pt] text-[#16161A]/70">{t.lema}</div>
      </div>
      <div className="text-right text-[8.5pt] leading-relaxed text-[#16161A]/70 shrink-0">
        <div>{EMAIL}</div>
        <div>{WEB}</div>
        <div>youtube.com/@FlavioRobatto</div>
        <div>x.com/DtFlavioRobatto</div>
      </div>
    </header>
  );

  const Kpis = (
    <div className="grid grid-cols-4 gap-2 mb-1">
      {[[tot.pj, t.kpis[0]], [`${ef(tot)}%`, t.kpis[1]], ["5", t.kpis[2]], ["5", t.kpis[3]]].map(([v, l]) => (
        <div key={l} className="border border-[#16161A]/12 rounded-md px-2 py-2.5 text-center">
          <div className="font-display text-[18pt] font-black leading-none">{v}</div>
          <div className="text-[7pt] uppercase tracking-wider text-[#16161A]/55 mt-1 leading-tight">{l}</div>
        </div>
      ))}
    </div>
  );

  const Trayectoria = (
    <table className="w-full text-[9pt]">
      <tbody>
        {tray.map((c) => (
          <tr key={c.team + c.start} className="border-b border-[#16161A]/8 last:border-0">
            <td className="py-1.5 pr-3 whitespace-nowrap text-[#16161A]/55 tabular-nums align-top w-[30%]">
              {fecha(c.start, lang)} – {c.end ? fecha(c.end, lang) : t.hoy}
            </td>
            <td className="py-1.5 pr-3 font-semibold align-top">{c.team}</td>
            <td className="py-1.5 pr-3 text-[#16161A]/70 align-top">{rol(c.role)}</td>
            <td className="py-1.5 text-[#16161A]/55 align-top text-right">{pais(c.country)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const Palmares = (
    <div className="grid grid-cols-2 gap-5 text-[9pt]">
      {[[t.comoDT, dt], [t.comoAT, at]].map(([tit, lista]) => (
        <div key={tit}>
          <div className="font-semibold mb-1.5">{tit}</div>
          <ul className="space-y-1">
            {lista.map((r) => (
              <li key={r.title + r.year} className="leading-snug">
                <span className="text-[#9A7330] font-semibold tabular-nums">{r.year}</span> · {tx(r, "title", lang)}{" "}
                <span className="text-[#16161A]/55">({r.club}{/Euroamericana/.test(r.title) ? ` · ${t.amistoso}` : ""})</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const Actual = (
    <div className="text-[9pt]">
      <p className="leading-relaxed mb-2">{t.actual}</p>
      <div className="grid grid-cols-3 gap-1.5">
        {CURRENT_PROCESS.stats.map((s) => (
          <div key={s.es} className="flex items-baseline justify-between border border-[#16161A]/10 rounded px-2 py-1">
            <span className="text-[#16161A]/60 text-[8pt]">{s[lang] ?? s.es}</span>
            <span><b>{s.rank}</b> <span className="text-[#16161A]/50 text-[8pt]">{s.value}</span></span>
          </div>
        ))}
      </div>
    </div>
  );

  const Staff = (
    <div className="grid grid-cols-2 gap-x-5 gap-y-1 text-[9pt]">
      {TEAM.map((m) => (
        <div key={m.slug}><b>{m.name}</b> <span className="text-[#16161A]/60">· {tx(m, "role", lang)}</span></div>
      ))}
    </div>
  );

  const Stats = (
    <>
      <table className="w-full text-[8.5pt] tabular-nums">
        <thead>
          <tr className="text-left text-[#16161A]/55 border-b border-[#16161A]/20">
            <th className="py-1 font-medium">{t.temp}</th><th className="py-1 font-medium">{t.club}</th>
            {[t.pj, t.g, t.e, t.p, t.gf, t.gc, t.ef].map((h) => <th key={h} className="py-1 font-medium text-right">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {temporadas.map((s) => (
            <tr key={s.year + s.team} className="border-b border-[#16161A]/8">
              <td className="py-1">{s.year}</td><td className="py-1">{s.team}</td>
              {["pj", "v", "e", "d", "gf", "gc"].map((k) => <td key={k} className="py-1 text-right">{s.stats[k]}</td>)}
              <td className="py-1 text-right font-semibold">{ef(s.stats)}%</td>
            </tr>
          ))}
          <tr className="font-bold border-t-2 border-[#16161A]">
            <td className="py-1.5" colSpan={2}>{t.global}</td>
            {["pj", "v", "e", "d", "gf", "gc"].map((k) => <td key={k} className="py-1.5 text-right">{tot[k]}</td>)}
            <td className="py-1.5 text-right text-[#9A7330]">{ef(tot)}%</td>
          </tr>
        </tbody>
      </table>
      <p className="text-[7.5pt] text-[#16161A]/50 mt-2">{t.statsNota}</p>
    </>
  );

  const Lista = ({ items }) => (
    <ul className="space-y-1.5 text-[9pt] leading-snug list-disc pl-4 marker:text-[#9A7330]">
      {items.map((x) => <li key={x}>{x}</li>)}
    </ul>
  );

  const Idea = (
    <div className="grid grid-cols-3 gap-3 text-[8.5pt]">
      {t.id.map(([a, b], i) => (
        <div key={a} className="border-l-2 border-[#9A7330] pl-2.5">
          <div className="font-semibold leading-tight"><span className="text-[#9A7330] mr-1">0{i + 1}</span>{a}</div>
          <div className="text-[#16161A]/65 mt-1 leading-snug">{b}</div>
        </div>
      ))}
    </div>
  );

  const flavioImg = "/img/staff/flavio-robatto.png";
  const unaHoja = (
    <Hoja n={1} total={1} t={t}>
      <div className="grid grid-cols-[62mm_1fr] gap-[7mm] h-full">
        {/* Columna lateral */}
        <aside className="bg-[#0F1A2E] text-[#F4EFE4] -my-[14mm] -ml-[16mm] pl-[9mm] pr-[6mm] py-[11mm] flex flex-col gap-[4.5mm]">
          <div className="relative rounded-md overflow-hidden bg-gradient-to-b from-[#1C2A44] to-[#0F1A2E] h-[56mm]">
            <img src={flavioImg} alt="Flavio Robatto" className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto object-contain object-bottom" />
          </div>
          <div>
            <div className="text-[7pt] uppercase tracking-[0.22em] text-[#D4A24C] mb-1.5">{t.kpiT}</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[[tot.pj, t.kpis[0]], [`${ef(tot)}%`, t.kpis[1]], ["5", t.kpis[2]], ["5", t.kpis[3]]].map(([v, l]) => (
                <div key={l} className="border border-[#F4EFE4]/15 rounded px-1.5 py-1.5">
                  <div className="font-display text-[15pt] font-black leading-none text-[#F4EFE4]">{v}</div>
                  <div className="text-[6pt] uppercase tracking-wide text-[#F4EFE4]/55 mt-0.5 leading-tight">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[7pt] uppercase tracking-[0.22em] text-[#D4A24C] mb-1.5">{t.idT}</div>
            <div className="space-y-1.5">
              {t.id.map(([a, b], i) => (
                <div key={a} className="text-[7.5pt] leading-snug">
                  <div className="font-semibold"><span className="text-[#D4A24C] mr-1">0{i + 1}</span>{a}</div>
                  <div className="text-[#F4EFE4]/60">{b}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[7pt] uppercase tracking-[0.22em] text-[#D4A24C] mb-1.5">{t.compT}</div>
            <ul className="text-[7.5pt] leading-snug space-y-0.5 text-[#F4EFE4]/80">
              {t.comp.map((c) => <li key={c}>· {c}</li>)}
            </ul>
          </div>
          <div>
            <div className="text-[7pt] uppercase tracking-[0.22em] text-[#D4A24C] mb-1.5">{t.ctT}</div>
            <ul className="text-[7.5pt] leading-snug space-y-0.5">
              {TEAM.map((m) => <li key={m.slug}><span className="text-[#F4EFE4]">{m.name}</span> <span className="text-[#F4EFE4]/50">· {tx(m, "role", lang)}</span></li>)}
            </ul>
          </div>
          <div className="mt-auto">
            <div className="text-[7pt] uppercase tracking-[0.22em] text-[#D4A24C] mb-1.5">{t.contactoT}</div>
            <div className="text-[7.5pt] leading-relaxed text-[#F4EFE4]/80 break-words">
              <div>{EMAIL}</div><div>{WEB}</div><div>youtube.com/@FlavioRobatto</div><div>x.com/DtFlavioRobatto</div>
            </div>
          </div>
        </aside>

        {/* Columna principal */}
        <div className="flex flex-col min-w-0">
          <header className="border-b-2 border-[#16161A] pb-2.5 mb-1">
            <div className="font-display text-[26pt] font-black leading-none tracking-tight">Flavio Robatto</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-3">
              <span className="text-[9pt] uppercase tracking-[0.2em] text-[#9A7330] font-semibold">{t.rol}</span>
              <span className="font-display italic text-[10pt] text-[#16161A]/65">{t.lema}</span>
            </div>
          </header>
          <H>{t.perfilT}</H>
          <p className="text-[8pt] leading-snug">{t.perfil}</p>

          <H>{t.trayT}</H>
          <div className="text-[8pt]">
            {tray.map((c) => (
              <div key={c.team + c.start} className="flex items-center gap-2 py-[1px] border-b border-[#16161A]/8 last:border-0">
                <img src={c.logo} alt="" className="w-[5mm] h-[5mm] object-contain shrink-0" />
                <span className="font-semibold w-[30mm] truncate">{c.team}</span>
                <span className="text-[#16161A]/65 flex-1 truncate text-[7.4pt]">{rol(c.role)} · {pais(c.country)}</span>
                <span className="text-[#16161A]/55 tabular-nums whitespace-nowrap">{fecha(c.start, lang)} – {c.end ? fecha(c.end, lang) : t.hoy}</span>
              </div>
            ))}
          </div>

          <H>{t.palT}</H>
          <div className="grid grid-cols-2 gap-x-4 text-[7.8pt]">
            {[[t.comoDT, dt], [t.comoAT, at]].map(([tit, lista]) => (
              <div key={tit}>
                <div className="font-semibold mb-1 text-[8pt]">{tit}</div>
                {lista.map((r) => (
                  <div key={r.title + r.year} className="flex items-start gap-1.5 mb-1 leading-snug">
                    <img src={r.logo} alt="" className="w-[4.2mm] h-[4.2mm] object-contain shrink-0 mt-[1px]" />
                    <span><span className="text-[#9A7330] font-semibold tabular-nums">{r.year}</span> · {tx(r, "title", lang)}{/Euroamericana/.test(r.title) ? <span className="text-[#16161A]/50"> ({t.amistoso})</span> : null}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <H>{t.hitosT}</H>
          <ul className="space-y-1 text-[7.8pt] leading-snug list-disc pl-3.5 marker:text-[#9A7330]">
            {t.hitos.map((x) => <li key={x}>{x}</li>)}
          </ul>

          <H>{t.actualT}</H>
          <div className="flex items-start gap-2.5">
            <img src={CURRENT_PROCESS.logo} alt="" className="w-[9mm] h-[9mm] object-contain shrink-0" />
            <div className="text-[7.8pt] min-w-0">
              <p className="leading-snug mb-1.5">{t.actual}</p>
              <div className="grid grid-cols-3 gap-1">
                {CURRENT_PROCESS.stats.map((s) => (
                  <div key={s.es} className="flex items-baseline justify-between border border-[#16161A]/10 rounded px-1.5 py-[2px]">
                    <span className="text-[#16161A]/60 text-[6.8pt] truncate">{s[lang] ?? s.es}</span>
                    <span className="text-[7.5pt]"><b>{s.rank}</b> <span className="text-[#16161A]/50">{s.value}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </Hoja>
  );

  return (
    <main className={`min-h-screen ${printMode ? "bg-white" : "bg-ink-900 py-10 md:py-14"} print:bg-white print:p-0`}>
      <style>{`${printMode ? "header.sticky{display:none!important}" : ""} @page { size: A4; margin: 0 } @media print { header.sticky, .cv-barra { display: none !important } .cv-hoja { min-height: 297mm; height: 297mm; overflow: hidden; break-after: page; padding: 14mm 16mm !important } }`}</style>
      {!printMode && (
        <div className="cv-barra container-x mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="eyebrow">{t.titulo}</div>
          <div className="flex gap-2">
            <a href={pdf()} download className="btn-gold inline-flex items-center gap-2"><Download size={16} />{t.descargar}</a>
            <button type="button" onClick={() => window.print()} className="hidden md:inline-flex items-center gap-2 rounded-full border border-bone/20 px-5 py-2.5 text-sm text-bone/80 hover:text-gold-500"><Printer size={16} />{t.imprimir}</button>
          </div>
        </div>
      )}
      <div className={printMode ? "" : "overflow-x-auto px-3 md:px-0"}><div className="min-w-[210mm] md:min-w-0">{unaHoja}</div></div>
    </main>
  );
}
