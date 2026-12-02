// src/data/results.js

// =======================
// A) RECORDS / LOGROS
// =======================
export const RECORDS = [
  {
    year: 2014,
    title: "Campeón Copa Euroamericana",
    title_en: "Euroamerican Cup Champion",
    club: "Barcelona SC",
    logo: "/img/clubs/barcelona-sc.png",
    role: "Asistente Técnico",
    role_en: "Assistant Coach",
    details: "Título internacional con Barcelona de Ecuador",
  },
  {
    year: "2025 - 2026",
    title: "Bicampeón Torneo de Verano",
    title_en: "Back-to-back Summer Tournament Champion",
    club: "Club Bolívar",
    logo: "/img/clubs/bolivar.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Bicampeón consecutivo del Torneo de Verano boliviano",
  },
  {
    year: 2012,
    title: "Campeón Primera División",
    title_en: "First Division Champion",
    club: "Barcelona SC",
    logo: "/img/clubs/barcelona-sc.png",
    role: "Asistente Técnico",
    role_en: "Assistant Coach",
    details: "Campeón de la liga ecuatoriana",
  },
  {
    year: 2024,
    title: "Campeón Absoluto",
    title_en: "Overall Champion",
    club: "Club Bolívar",
    logo: "/img/clubs/bolivar.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Campeón del torneo Clausura 2024",
  },
  {
    year: 2022,
    title: "Clasificación a CONMEBOL Libertadores",
    title_en: "Qualified for CONMEBOL Libertadores",
    club: "Nacional Potosí",
    logo: "/img/clubs/nacional-potosi.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Clasificación histórica a la Copa Libertadores",
  },
  {
    year: 2024,
    title: "Campeón Torneo Clausura",
    title_en: "Clausura Tournament Champion",
    club: "Club Bolívar",
    logo: "/img/clubs/bolivar.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Campeón del torneo Clausura boliviano",
  },
  {
    year: 2014,
    title: "Subcampeón Primera División",
    title_en: "First Division Runner-up",
    club: "Barcelona SC",
    logo: "/img/clubs/barcelona-sc.png",
    role: "Asistente Técnico",
    role_en: "Assistant Coach",
    details: "Subcampeón de la liga ecuatoriana",
  },
  {
    year: 2017,
    title: "Semifinales Primera B",
    title_en: "Primera B Semifinals",
    club: "Cúcuta Deportivo",
    logo: "/img/clubs/cucuta-deportivo.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Semifinalista del torneo de ascenso colombiano",
  },
  {
    year: 2015,
    title: "Campeón Segunda División",
    title_en: "Second Division Champion",
    club: "Club Sport Norte América",
    logo: "/img/clubs/norte.png",
    role: "Entrenador",
    role_en: "Head Coach",
    details: "Campeón de la Segunda División boliviana",
  },
];

// ==================================
// B) HISTORIAL DE EFECTIVIDAD (KPIs)
// ==================================
export const EFFECTIVENESS = [
  { year: 2025, club: "Bolívar", pct: 90, logo: "/img/clubs/bolivar.png" },
  { year: 2024, club: "Bolívar", pct: 70, logo: "/img/clubs/bolivar.png" },
  { year: 2023, club: "Nacional Potosí", pct: 53, logo: "/img/clubs/nacional-potosi.png" },
  { year: 2022, club: "Nacional Potosí", pct: 56, logo: "/img/clubs/nacional-potosi.png" },
  { year: 2021, club: "Nacional Potosí", pct: 67, logo: "/img/clubs/nacional-potosi.png" },
  { year: 2020, club: "Atlético Huila", pct: 67, logo: "/img/clubs/atletico-huila.png" },
  { year: 2019, club: "Jaguares FC", pct: 37, logo: "/img/clubs/jaguares-fc.png" },
  { year: 2018, club: "Cúcuta Deportivo", pct: 59, logo: "/img/clubs/cucuta-deportivo.png" },
  { year: 2016, club: "Millonarios", pct: 55, logo: "/img/clubs/millonarios.png" },
];

// ===================================
// C) NÚMEROS POR TEMPORADA (detalle)
// ===================================
export const SEASONS = [
  {
    team: "GLOBAL PROCESO",
    logo: "/img/clubs/bolivar.png",
    pct: 70,
    stats: {
      pj: 127,
      v: 82,
      e: 21,
      d: 24,
      gf: 315,
      gc: 142,
    },
    notes: ["DG: +173", "Prom: 2.48 gol/p", "4 títulos 🏆🏆🏆🏆"],
    notes_en: ["GD: +173", "Avg: 2.48 goals/g", "4 titles 🏆🏆🏆🏆"],
  },
  {
    year: 2026,
    team: "Bolívar",
    logo: "/img/clubs/bolivar.png",
    pct: 71,
    stats: {
      pj: 13,
      v: 7,
      e: 3,
      d: 3,
      gf: 29,
      gc: 16,
    },
    notes: ["DG: +10", "Prom: 2.5 gol/p", "1 título 🏆"],
    notes_en: ["GD: +10", "Avg: 2.5 goals/g", "1 title 🏆"],
  },
  {
    year: 2025,
    team: "Bolívar",
    logo: "/img/clubs/bolivar.png",
    pct: 70,
    stats: {
      pj: 70,
      v: 46,
      e: 9,
      d: 15,
      gf: 184,
      gc: 80,
    },
    notes: ["DG: +104", "Prom: 2.62 gol/p", "1 título 🏆"],
    notes_en: ["GD: +104", "Avg: 2.62 goals/g", "1 title 🏆"],
  },
  {
    year: 2024,
    team: "Bolívar",
    logo: "/img/clubs/bolivar.png",
    pct: 70,
    stats: {
      pj: 49,
      v: 31,
      e: 10,
      d: 8,
      gf: 111,
      gc: 51,
      obs:
        "Clasificados a 8vos como líderes del Grupo E (por delante de Flamengo, Millonarios y Palestino). Campeones Clausura 2024 y Campeones Absoluto.",
    },
    notes: ["DG: +60", "Prom: 2.2 gol/p", "2 títulos 🏆🏆"],
    notes_en: ["GD: +60", "Avg: 2.2 goals/g", "2 titles 🏆🏆"],
  },
  {
    year: 2023,
    team: "Nacional Potosí",
    logo: "/img/clubs/nacional-potosi.png",
    pct: 53,
    stats: {
      pj: 40,
      v: 18,
      e: 9,
      d: 13,
      gf: 96,
      gc: 61,
      obs: "Clasificación a Sudamericana 2024",
    },
  },
  {
    year: 2022,
    team: "Nacional Potosí",
    logo: "/img/clubs/nacional-potosi.png",
    pct: 56,
    stats: {
      pj: 42,
      v: 21,
      e: 7,
      d: 14,
      gf: 78,
      gc: 67,
      obs: "Clasificación a CONMEBOL Libertadores (primera vez del club)",
    },
  },
  {
    year: 2021,
    team: "Nacional Potosí",
    logo: "/img/clubs/nacional-potosi.png",
    pct: 67,
    stats: { pj: 9, v: 5, e: 3, d: 1, gf: 16, gc: 9 },
  },
  {
    year: 2020,
    team: "Atlético Huila",
    logo: "/img/clubs/atletico-huila.png",
    pct: 67,
    stats: { pj: 9, v: 5, e: 3, d: 1, gf: 16, gc: 7 },
  },
  {
    year: 2017,
    team: "Cúcuta Deportivo",
    logo: "/img/clubs/cucuta-deportivo.png",
    pct: 59,
    stats: {
      pj: 30,
      v: 18,
      e: 6,
      d: 6,
      gf: 67,
      gc: 23,
      obs: "1 derrota de local",
    },
  },
];

// =========================
// C) PROCESO ACTUAL (identidad medible, sin récord)
// =========================
export const CURRENT_PROCESS = {
  team: "Águilas Doradas",
  logo: "/img/clubs/aguilas-doradas.png",
  season: "2026-II",
  highlight: {
    rank: "5º",
    es: "de Sudamérica en intensidad sin balón",
    en: "in South America for out-of-possession intensity",
    sub_es: "Mejor equipo de Colombia",
    sub_en: "Best team in Colombia",
  },
  // Ranking en la Liga BetPlay 2026-II (20 equipos, fecha 19)
  stats: [
    { es: "Posesión", en: "Possession", rank: "2º", value: "58%" },
    { es: "xG a favor", en: "xG for", rank: "2º", value: "1,86" },
    { es: "Presión PPDA", en: "Pressing PPDA", rank: "2º", value: "9,95" },
    { es: "Entradas al área", en: "Box entries", rank: "2º", value: "39,9" },
    { es: "Toques en el área", en: "Touches in box", rank: "3º", value: "20,4" },
    { es: "Recup. altas", en: "High recoveries", rank: "4º", value: "13,1" },
  ],
};
