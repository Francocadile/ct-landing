import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { juegoDePosicion, fasesJuego } from "../data/modelo";

// Índices: 0 GK · 1 LD · 2 DCD · 3 DCI · 4 LI · 5 MC · 6 INT D · 7 INT I · 8 ED · 9 DC · 10 EI
const DORSAL = [1, 4, 2, 6, 3, 5, 8, 10, 7, 9, 11];

const SISTEMAS = {
  SB: [[40,190],[150,330],[130,240],[130,140],[150,50],[240,190],[310,270],[310,110],[450,330],[470,190],[450,50]],
  IP: [[40,190],[235,330],[130,250],[130,130],[235,50],[215,190],[345,255],[345,125],[480,345],[490,190],[480,35]],
  FD: [[40,190],[125,320],[115,235],[115,145],[125,60],[185,190],[255,240],[255,140],[250,335],[330,190],[250,45]],
  // 1-3-2-2-3: línea de 3, doble pivote, dos interiores entre líneas y tres arriba (el más usado en los planes de partido)
  AT: [[40,190],[140,305],[125,190],[140,75],[235,135],[235,245],[355,265],[355,115],[470,345],[490,190],[470,35]],
  // 1-4-4-2 defensivo: dos líneas de cuatro y dos puntas que inician la presión
  FD2: [[40,190],[125,320],[115,235],[115,145],[125,60],[205,235],[300,245],[205,145],[220,335],[310,150],[220,45]],
};

const FASES = [
  {
    pos: [[40,190],[200,345],[95,285],[95,95],[200,35],[160,190],[270,255],[270,125],[420,345],[460,190],[420,35]],
    rivales: [[150,240],[150,140],[230,190],[300,300],[300,80]],
    pases: [[0,2],[2,5],[5,7]],
    balon: 0,
  },
  {
    pos: SISTEMAS.IP,
    rivales: [[290,300],[280,215],[280,165],[290,80],[400,250],[400,130],[400,190]],
    pases: [[2,6],[6,9],[3,7]],
    balon: 2,
  },
  {
    pos: [[40,190],[420,350],[200,285],[200,95],[420,30],[255,190],[440,255],[440,125],[530,300],[540,190],[530,80]],
    rivales: [[500,250],[505,190],[500,130],[470,320],[470,60],[400,190]],
    pases: [[6,8],[8,9]],
    balon: 6,
  },
];

const PERDIDA_ANTES = FASES[2].pos;
const PERDIDA_DESPUES = [[40,190],[470,305],[285,280],[285,110],[405,85],[335,200],[492,238],[455,168],[508,272],[532,226],[476,116]];
const BALON_PERDIDO = [515, 255];

const PZ_EXTRA = {
  en: {
    sis: { SB: "Base system", FD: "Defensive phase", IP: "Build-up and progression", AT: "Attack in 3-2-2-3", FD2: "Defending in 4-4-2" },
    fases: [
      { titulo: "Progression in build-up", texto: "Good positioning makes progression easier by drawing opponents in, which opens up space behind their pressure. The player on the ball then has several solutions and gives his teammates an advantage." },
      { titulo: "Progression in creation", texto: "We must progress by breaking opposition lines; that requires different heights, positioning between the lines and maximum width. This creates more space and pulls the opponent out of shape." },
      { titulo: "Progression in finishing", texto: "Distances between players must fit the free spaces that are created and exploited. We come together to generate those spaces, not to make progression harder; that is why understanding them matters." },
    ],
  },
  pt: {
    sis: { SB: "Sistema base", FD: "Fase defensiva", IP: "Saída e progressão", AT: "Ataque em 3-2-2-3", FD2: "Defesa em 4-4-2" },
    fases: [
      { titulo: "Progressão na saída", texto: "O bom posicionamento facilita a progressão ao atrair adversários, o que amplia o espaço às costas da pressão. Assim, o portador tem várias soluções e oferece vantagens aos companheiros." },
      { titulo: "Progressão na criação", texto: "Devemos progredir superando linhas adversárias; para isso é imprescindível ter diferentes alturas, posicionamento entre linhas e a maior amplitude. Com isso obtemos mais espaços e desorganizamos o adversário." },
      { titulo: "Progressão na finalização", texto: "As distâncias de relação devem ser ótimas de acordo com os espaços livres que são gerados e aproveitados. Aproximar-nos para gerar esses espaços, mas não para dificultar a progressão; daí a importância de compreendê-los." },
    ],
  },
};

const COPY = {
  es: {
    tabs: { sistemas: "Sistemas", fases: "Fases", perdida: "Tras pérdida" },
    demo: "Demostración conceptual · no es una jugada real",
    play: "Reproducir",
    again: "Ver de nuevo",
    seg: "seg",
    perdidaTit: "Cinco segundos",
    perdidaTxt:
      "Perdemos la pelota y el equipo no retrocede: los más cercanos presionan al poseedor, el resto achica hacia adelante. Acción conjunta y coordinada para robo inmediato.",
    sistemasTxt: {
      SB: "La estructura de referencia desde la que se ordena el equipo.",
      IP: "Los laterales se meten, se forma la línea de 3 y dos interiores entre líneas para superar la presión.",
      FD: "Bloque compacto: defender corriendo hacia adelante y reducir espacios hacia el balón.",
      AT: "Línea de 3 atrás, doble pivote y dos interiores entre líneas: la estructura más usada en nuestros planes de partido.",
      FD2: "Dos líneas de cuatro y dos puntas que orientan la presión. Una alternativa defensiva según el rival.",
    },
  },
  en: {
    tabs: { sistemas: "Systems", fases: "Phases", perdida: "After losing it" },
    demo: "Conceptual demonstration · not a real match play",
    play: "Play",
    again: "Play again",
    seg: "sec",
    perdidaTit: "Five seconds",
    perdidaTxt:
      "We lose the ball and the team doesn't drop: the closest players press the carrier, the rest squeeze forward. A joint, coordinated action to win it back immediately.",
    sistemasTxt: {
      SB: "The reference structure from which the team organizes itself.",
      IP: "Full-backs tuck in, a back three forms and two interiors sit between the lines to beat the press.",
      FD: "Compact block: defend running forward and close spaces towards the ball.",
      AT: "A back three, a double pivot and two interiors between the lines: the structure we use most in our match plans.",
      FD2: "Two banks of four and two strikers who steer the press. A defensive alternative depending on the opponent.",
    },
  },
  pt: {
    tabs: { sistemas: "Sistemas", fases: "Fases", perdida: "Pós-perda" },
    demo: "Demonstração conceitual · não é uma jogada real",
    play: "Reproduzir",
    again: "Ver de novo",
    seg: "seg",
    perdidaTit: "Cinco segundos",
    perdidaTxt:
      "Perdemos a bola e a equipe não recua: os mais próximos pressionam o portador e o resto encurta para frente. Uma ação conjunta e coordenada para recuperá-la imediatamente.",
    sistemasTxt: {
      SB: "A estrutura de referência a partir da qual a equipe se organiza.",
      IP: "Os laterais fecham por dentro, forma-se uma linha de três e dois interiores se colocam entre linhas para superar a pressão.",
      FD: "Bloco compacto: defender correndo para frente e fechar espaços em direção à bola.",
      AT: "Linha de 3 atrás, dois volantes e dois meias entre linhas: a estrutura mais usada nos nossos planos de jogo.",
      FD2: "Duas linhas de quatro e dois atacantes que orientam a pressão. Uma alternativa defensiva conforme o adversário.",
    },
  },
};

function Cancha({ children }) {
  return (
    <svg viewBox="0 0 600 380" className="w-full h-auto block" role="img" aria-label="Pizarra táctica">
      <defs>
        <marker id="flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#D4A24C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <pattern id="cesped" width="60" height="380" patternUnits="userSpaceOnUse">
          <rect width="30" height="380" fill="#0f1a14" />
          <rect x="30" width="30" height="380" fill="#0c1611" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="600" height="380" fill="url(#cesped)" />
      <g fill="none" stroke="rgba(236,226,206,0.22)" strokeWidth="1.5">
        <rect x="10" y="10" width="580" height="360" />
        <line x1="300" y1="10" x2="300" y2="370" />
        <circle cx="300" cy="190" r="45" />
        <rect x="10" y="100" width="80" height="180" />
        <rect x="10" y="150" width="28" height="80" />
        <rect x="510" y="100" width="80" height="180" />
        <rect x="562" y="150" width="28" height="80" />
      </g>
      {children}
    </svg>
  );
}

function Jugadores({ pos, resaltar = [], grande = false }) {
  const r = grande ? 18 : 12.5;
  return (
    <g>
      {pos.map(([x, y], i) => (
        <g key={i} style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform 0.9s cubic-bezier(.6,.05,.3,1)" }}>
          {resaltar.includes(i) && <circle r={r + 6.5} fill="none" stroke="#D4A24C" strokeOpacity="0.5" strokeWidth="1.5" />}
          <circle r={r} fill={i === 0 ? "#B8862F" : "#D4A24C"} stroke="#0A0A0B" strokeWidth="1.5" />
          <text textAnchor="middle" dy={grande ? 5.5 : 4} fontSize={grande ? 15 : 11} fontWeight="700" fill="#0A0A0B" style={{ fontFamily: "Inter, sans-serif" }}>
            {DORSAL[i]}
          </text>
        </g>
      ))}
    </g>
  );
}

function Rivales({ pos }) {
  return (
    <g>
      {pos.map(([x, y], i) => (
        <g key={i} style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform 0.9s ease" }}>
          <circle r="10" fill="none" stroke="rgba(236,226,206,0.55)" strokeWidth="1.5" />
          <line x1="-4" y1="-4" x2="4" y2="4" stroke="rgba(236,226,206,0.55)" strokeWidth="1.5" />
          <line x1="4" y1="-4" x2="-4" y2="4" stroke="rgba(236,226,206,0.55)" strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
}

function Pases({ pos, pases, k }) {
  return (
    <g key={k}>
      {pases.map(([a, b], i) => {
        const [x1, y1] = pos[a];
        const [x2, y2] = pos[b];
        const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
        const ox = (dx / d) * 16, oy = (dy / d) * 16;
        return (
          <line
            key={i}
            x1={x1 + ox} y1={y1 + oy} x2={x2 - ox} y2={y2 - oy}
            stroke="#D4A24C" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#flecha)"
            className="pizarra-pase"
            style={{ animationDelay: `${0.9 + i * 0.45}s` }}
          />
        );
      })}
    </g>
  );
}

export default function Pizarra() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [modo, setModo] = useState("sistemas");
  const [sis, setSis] = useState("SB");
  const [fase, setFase] = useState(0);
  const [perdida, setPerdida] = useState({ paso: 0, seg: 5 });
  const timers = useRef([]);
  const [grande, setGrande] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const f = () => setGrande(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const wrap = useRef(null);

  const limpiar = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const correrPerdida = () => {
    limpiar();
    setPerdida({ paso: 0, seg: 5 });
    timers.current.push(setTimeout(() => setPerdida({ paso: 1, seg: 5 }), 700));
    for (let s = 1; s <= 5; s++) {
      timers.current.push(setTimeout(() => setPerdida({ paso: 2, seg: 5 - s }), 700 + s * 700));
    }
  };

  // Abrir desde otras partes de la web (ej. los principios de la portada)
  useEffect(() => {
    const abrir = (e) => {
      const { modo: m, valor } = e.detail || {};
      if (m === "sistemas") { setModo("sistemas"); if (valor) setSis(valor); }
      if (m === "fases") { setModo("fases"); setFase(valor ?? 0); }
      if (m === "perdida") { setModo("perdida"); correrPerdida(); }
      wrap.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener("pizarra:abrir", abrir);
    return () => { window.removeEventListener("pizarra:abrir", abrir); limpiar(); };
  }, []);

  useEffect(() => { if (modo === "perdida") correrPerdida(); else limpiar(); }, [modo]);

  const sistemas = juegoDePosicion.sistemas;
  const f = FASES[fase];

  let pos, rivales = [], pases = [], balon = null, resaltar = [];
  if (modo === "sistemas") {
    pos = SISTEMAS[sis];
  } else if (modo === "fases") {
    pos = f.pos; rivales = f.rivales; pases = f.pases; balon = f.pos[f.balon];
  } else {
    pos = perdida.paso >= 1 ? PERDIDA_DESPUES : PERDIDA_ANTES;
    rivales = [[500,250],[505,190],[500,130],[470,320],[470,60],[400,190]];
    rivales = perdida.paso >= 1 ? [[BALON_PERDIDO[0]+8, BALON_PERDIDO[1]+4], ...rivales.slice(1)] : rivales;
    balon = perdida.paso >= 1 ? [BALON_PERDIDO[0] + 16, BALON_PERDIDO[1] + 2] : PERDIDA_ANTES[8];
    resaltar = perdida.paso >= 1 ? [6, 8, 9, 1] : [];
  }

  const tab = (k) =>
    `px-4 py-2 rounded-full text-sm font-medium transition-colors ${modo === k ? "bg-gold-500 text-ink-900" : "text-bone/60 hover:text-bone bg-bone/5"}`;
  const chip = (on) =>
    `px-3.5 py-2 rounded-lg text-left text-xs md:text-sm border transition-colors ${on ? "border-gold-500/70 bg-gold-500/10 text-gold-400" : "border-bone/10 text-bone/60 hover:text-bone hover:border-bone/30"}`;

  return (
    <div ref={wrap} className="rounded-2xl border border-bone/10 bg-ink-950 overflow-hidden scroll-mt-28">
      <style>{`
        .pizarra-pase { stroke-dashoffset: 200; opacity: 0; animation: pizarraPase 0.7s ease-out forwards; }
        @keyframes pizarraPase { from { stroke-dashoffset: 60; opacity: 0; } to { stroke-dashoffset: 0; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .pizarra-pase { animation: none; opacity: 1; } }
      `}</style>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 border-b border-bone/10">
        <div className="flex flex-wrap gap-2">
          {["sistemas", "fases", "perdida"].map((k) => (
            <button key={k} type="button" className={tab(k)} onClick={() => setModo(k)}>{t.tabs[k]}</button>
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-[0.18em] text-bone/35">{t.demo}</span>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative">
          <Cancha>
            <Rivales pos={rivales} />
            {pases.length > 0 && <Pases pos={pos} pases={pases} k={`${modo}-${fase}`} />}
            <Jugadores pos={pos} resaltar={resaltar} grande={grande} />
            {balon && (
              <g style={{ transform: `translate(${balon[0] + 11}px, ${balon[1] - 11}px)`, transition: "transform 0.9s cubic-bezier(.6,.05,.3,1)" }}>
                <circle r="5" fill="#f3ecdd" stroke="#0A0A0B" strokeWidth="1" />
              </g>
            )}
            {modo === "perdida" && perdida.paso >= 1 && (
              <g>
                <circle cx={BALON_PERDIDO[0] + 10} cy={BALON_PERDIDO[1]} r="58" fill="#D4A24C" fillOpacity="0.07" stroke="#D4A24C" strokeOpacity="0.35" strokeDasharray="4 4" />
              </g>
            )}
          </Cancha>
          {modo === "perdida" && (
            <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-ink-950/85 border border-gold-500/40 rounded-xl px-3 py-2 text-center">
              <div className="font-display text-3xl md:text-4xl font-black text-gold-400 tabular-nums leading-none">{perdida.seg}</div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-bone/50 mt-1">{t.seg}</div>
            </div>
          )}
        </div>

        <div className="p-5 md:p-6 border-t lg:border-t-0 lg:border-l border-bone/10 flex flex-col gap-3">
          {modo === "sistemas" && (
            <>
              {sistemas.map((s) => (
                <button key={s.code} type="button" onClick={() => setSis(s.code)} className={chip(sis === s.code)}>
                  <div className="font-semibold">{PZ_EXTRA[lang]?.sis[s.code] ?? s.nombre}</div>
                  <div className="text-[11px] opacity-70 tabular-nums">{s.formacion}</div>
                </button>
              ))}
              <p className="text-sm text-bone/60 leading-relaxed mt-2">{t.sistemasTxt[sis]}</p>
            </>
          )}
          {modo === "fases" && (
            <>
              {fasesJuego.map((fj, i) => (
                <button key={fj.titulo} type="button" onClick={() => setFase(i)} className={chip(fase === i)}>
                  <div className="font-semibold"><span className="tabular-nums opacity-60 mr-1.5">0{i + 1}</span>{PZ_EXTRA[lang]?.fases[i].titulo ?? fj.titulo}</div>
                  <div className="text-[11px] opacity-70 tabular-nums">{fj.formacion}</div>
                </button>
              ))}
              <p className="text-sm text-bone/60 leading-relaxed mt-2">{PZ_EXTRA[lang]?.fases[fase].texto ?? fasesJuego[fase].texto}</p>
            </>
          )}
          {modo === "perdida" && (
            <>
              <div className="font-display text-2xl font-bold text-bone">{t.perdidaTit}</div>
              <p className="text-sm text-bone/60 leading-relaxed">{t.perdidaTxt}</p>
              <button type="button" onClick={correrPerdida} className="btn-ghost self-start mt-2 text-sm">
                {perdida.paso === 2 && perdida.seg === 0 ? t.again : t.play}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
