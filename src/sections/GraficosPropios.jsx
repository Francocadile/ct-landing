// Gráficos del hilo de SportData redibujados con el diseño de la web.
// Son recreaciones aproximadas (medidas sobre las imágenes originales) y cada una enlaza a su post original.
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { PPDA_FT, ESPECTRO, HEATMAP, RADAR } from "../data/sportdata-graficos.js";

const GOLD = "#D4A24C";
const GOLD_L = "#E0B86A";
const BONE = "#F5F2ED";
const EMBER = "#DB6B3F";
const POST = (id) => `https://x.com/SportData87/status/${id}`;

const T = {
  es: {
    eyebrow: "Los gráficos, con nuestro diseño",
    lead: "Recreamos los gráficos visuales del hilo midiendo cada punto, celda y vértice de las imágenes originales.",
    aprox: "Recreación aproximada del gráfico de SportData",
    verOrig: "Ver el original",
    fuente: "Datos: SportData (sobre SofaScore)",
    flavio: "Flavio Robatto",
    radar: {
      t: "Perfil táctico del entrenador",
      d: "Ocho comportamientos en desvíos estándar (z). Más hacia afuera = ese comportamiento aparece más, no significa más mérito.",
      ejes: { presion: "Presión", altura: "Altura de las intervenciones", progresion: "Progresión", directo: "Juego directo", amplitud: "Amplitud", construccion: "Construcción controlada", territorio: "Territorio", transicion: "Ataque en transición" },
      leg: ["Flavio Robatto", "Mediana de sus pares", "Referencia: presión con posesión"],
      lect: "Muy por encima de sus pares en construcción controlada, presión, territorio y altura. Por debajo en juego directo: elige construir antes que tirar pelotazos.",
    },
    ppda: {
      t: "PPDA × Field tilt",
      d: "Cada punto es un entrenador (202, mínimo 8 partidos, 16/01 al 13/12/2026). Hacia la izquierda presiona más; hacia arriba domina más el campo.",
      x: "PPDA · menos = presión más intensa", y: "Field tilt (%)", med: "Medianas: PPDA 30,2 · Field tilt 51,3%",
      q: "Presiona más y domina más",
      lect: "Está en el cuadrante de los que presionan más y dominan más el territorio: 25,7 de PPDA y 59,9% de field tilt.",
    },
    esp: {
      t: "Espectro defensivo: proactividad × altura",
      d: "Cada punto es un entrenador. El color indica cuánto presiona su equipo: dorado = más presión, rojizo = menos.",
      x: "Proactividad defensiva (z)", y: "Altura defensiva (z)",
      pres: "+ presión", q: ["Línea alta pasiva", "Presión alta proactiva", "Bloque bajo reactivo", "Bloque bajo agresivo"],
      lect: "Está en el extremo de la presión alta proactiva: defiende hacia adelante y lejos de su arco.",
    },
    heat: {
      t: "Ocupación territorial",
      d: "Dónde están en promedio los jugadores de campo, a partir de los mapas de calor de 123 partidos (1.691 registros jugador-partido).",
      ataque: "Sentido del ataque", def: "Línea de defensores (aprox.): 40,3% del campo",
      menos: "Menos presencia", mas: "Más presencia",
      lect: "El equipo vive pasada la mitad de la cancha y la línea defensiva se para cerca del medio, en el percentil 83.",
    },
  },
  en: {
    eyebrow: "The charts, in our design",
    lead: "We rebuilt the visual charts in the thread by measuring every point, cell and vertex of the original images.",
    aprox: "Approximate recreation of SportData's chart",
    verOrig: "See the original",
    fuente: "Data: SportData (based on SofaScore)",
    flavio: "Flavio Robatto",
    radar: {
      t: "Coach's tactical profile",
      d: "Eight behaviours in standard deviations (z). Further out = the behaviour shows up more; it does not mean more merit.",
      ejes: { presion: "Pressing", altura: "Height of interventions", progresion: "Progression", directo: "Direct play", amplitud: "Width", construccion: "Controlled build-up", territorio: "Territory", transicion: "Transition attack" },
      leg: ["Flavio Robatto", "Median of his peers", "Reference: pressing with possession"],
      lect: "Well above his peers in controlled build-up, pressing, territory and height. Below in direct play: he builds rather than goes long.",
    },
    ppda: {
      t: "PPDA × Field tilt",
      d: "Each dot is a coach (202, minimum 8 matches, 16 Jan to 13 Dec 2026). Further left presses more; higher up dominates the pitch more.",
      x: "PPDA · lower = more intense pressing", y: "Field tilt (%)", med: "Medians: PPDA 30.2 · Field tilt 51.3%",
      q: "Presses more and dominates more",
      lect: "He sits in the quadrant of coaches who press more and dominate territory more: 25.7 PPDA and 59.9% field tilt.",
    },
    esp: {
      t: "Defensive spectrum: proactivity × height",
      d: "Each dot is a coach. Colour shows how much his team presses: gold = more pressing, reddish = less.",
      x: "Defensive proactivity (z)", y: "Defensive height (z)",
      pres: "+ pressing", q: ["Passive high line", "Proactive high press", "Reactive low block", "Aggressive low block"],
      lect: "He is at the far end of proactive high pressing: his teams defend forward, away from their own goal.",
    },
    heat: {
      t: "Territorial occupation",
      d: "Where outfield players are on average, from the heatmaps of 123 matches (1,691 player-match records).",
      ataque: "Direction of attack", def: "Defensive line (approx.): 40.3% of the pitch",
      menos: "Less presence", mas: "More presence",
      lect: "The team lives beyond the halfway line and the back line stands close to midfield, in the 83rd percentile.",
    },
  },
  pt: {
    eyebrow: "Os gráficos, com o nosso design",
    lead: "Recriamos os gráficos visuais do fio medindo cada ponto, célula e vértice das imagens originais.",
    aprox: "Recriação aproximada do gráfico da SportData",
    verOrig: "Ver o original",
    fuente: "Dados: SportData (sobre SofaScore)",
    flavio: "Flavio Robatto",
    radar: {
      t: "Perfil tático do treinador",
      d: "Oito comportamentos em desvios-padrão (z). Mais para fora = o comportamento aparece mais; não significa mais mérito.",
      ejes: { presion: "Pressão", altura: "Altura das intervenções", progresion: "Progressão", directo: "Jogo direto", amplitud: "Amplitude", construccion: "Construção controlada", territorio: "Território", transicion: "Ataque em transição" },
      leg: ["Flavio Robatto", "Mediana dos pares", "Referência: pressão com posse"],
      lect: "Bem acima dos pares em construção controlada, pressão, território e altura. Abaixo em jogo direto: prefere construir a lançar.",
    },
    ppda: {
      t: "PPDA × Field tilt",
      d: "Cada ponto é um treinador (202, mínimo de 8 jogos, 16/01 a 13/12/2026). Mais à esquerda pressiona mais; mais acima domina mais o campo.",
      x: "PPDA · menos = pressão mais intensa", y: "Field tilt (%)", med: "Medianas: PPDA 30,2 · Field tilt 51,3%",
      q: "Pressiona mais e domina mais",
      lect: "Está no quadrante dos que pressionam mais e dominam mais o território: 25,7 de PPDA e 59,9% de field tilt.",
    },
    esp: {
      t: "Espectro defensivo: proatividade × altura",
      d: "Cada ponto é um treinador. A cor indica quanto a equipe pressiona: dourado = mais pressão, avermelhado = menos.",
      x: "Proatividade defensiva (z)", y: "Altura defensiva (z)",
      pres: "+ pressão", q: ["Linha alta passiva", "Pressão alta proativa", "Bloco baixo reativo", "Bloco baixo agressivo"],
      lect: "Está no extremo da pressão alta proativa: defende para a frente, longe do próprio gol.",
    },
    heat: {
      t: "Ocupação territorial",
      d: "Onde ficam em média os jogadores de linha, a partir dos heatmaps de 123 jogos (1.691 registros jogador-jogo).",
      ataque: "Sentido do ataque", def: "Linha de defensores (aprox.): 40,3% do campo",
      menos: "Menos presença", mas: "Mais presença",
      lect: "A equipe vive depois do meio-campo e a linha defensiva fica perto do meio, no percentil 83.",
    },
  },
};

const card = "rounded-2xl border border-bone/10 bg-ink-900/60 p-5 md:p-7";

function Pie({ t, id }) {
  return (
    <div className="mt-4 pt-4 border-t border-bone/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-bone/45">
      <span>{t.aprox} · {t.fuente}</span>
      <a href={POST(id)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-500">
        {t.verOrig} <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

function Cabecera({ t, d }) {
  return (
    <>
      <div className="font-display text-xl md:text-2xl font-bold text-bone">{t}</div>
      <p className="mt-1.5 text-[13px] text-bone/55 leading-relaxed max-w-2xl">{d}</p>
    </>
  );
}

function Lectura({ children }) {
  return <p className="mt-4 text-sm text-bone/75 leading-relaxed border-l-2 border-gold-500/60 pl-3">{children}</p>;
}

// ---------- Radar ----------
function Radar({ t }) {
  const R = t.radar;
  const W = 520, H = 440, cx = W / 2, cy = 220, Rmax = 150;
  const zmin = -1.5, zmax = 1.5;
  const rad = (z) => ((Math.max(zmin, Math.min(zmax, z)) - zmin) / (zmax - zmin)) * Rmax;
  const ang = (k) => (-90 + 45 * k) * (Math.PI / 180);
  const pt = (k, z) => [cx + rad(z) * Math.cos(ang(k)), cy + rad(z) * Math.sin(ang(k))];
  const poly = (col) => RADAR.map((r, k) => pt(k, r[col]).join(",")).join(" ");
  const series = [
    { col: 3, stroke: EMBER, dash: "2 5", w: 2, fill: "none" },
    { col: 2, stroke: BONE, dash: "7 6", w: 1.6, fill: "none", op: 0.55 },
    { col: 1, stroke: GOLD, dash: "", w: 3, fill: "rgba(212,162,76,0.16)" },
  ];
  return (
    <div className={card}>
      <Cabecera t={R.t} d={R.d} />
      <svg viewBox={`-60 0 ${W + 120} ${H}`} className="mt-4 w-full max-w-[600px] mx-auto block" role="img" aria-label={R.t}>
        {[-1, 0, 1].map((z) => (
          <circle key={z} cx={cx} cy={cy} r={rad(z)} fill="none" stroke={BONE} strokeOpacity={z === 0 ? 0.25 : 0.1} strokeDasharray={z === 0 ? "" : "3 4"} />
        ))}
        <circle cx={cx} cy={cy} r={Rmax} fill="none" stroke={BONE} strokeOpacity="0.12" />
        {RADAR.map((_, k) => {
          const [x, y] = pt(k, zmax);
          return <line key={k} x1={cx} y1={cy} x2={x} y2={y} stroke={BONE} strokeOpacity="0.08" />;
        })}
        {[[-1, "−1"], [0, "0"], [1, "+1"]].map(([z, l]) => (
          <text key={z} x={cx + 5} y={cy - rad(z) - 3} fontSize="10" fill={BONE} fillOpacity="0.4">{l}</text>
        ))}
        {series.map((s, i) => (
          <motion.polygon key={i} points={poly(s.col)} fill={s.fill} stroke={s.stroke} strokeWidth={s.w} strokeDasharray={s.dash}
            strokeOpacity={s.op ?? 1} strokeLinejoin="round"
            initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15 }} style={{ transformOrigin: `${cx}px ${cy}px` }} />
        ))}
        {RADAR.map((r, k) => {
          const [x, y] = pt(k, r[1]);
          return <circle key={k} cx={x} cy={y} r="4" fill={GOLD_L} />;
        })}
        {RADAR.map((r, k) => {
          const a = ang(k), lx = cx + (Rmax + 22) * Math.cos(a), ly = cy + (Rmax + 22) * Math.sin(a);
          const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
          const words = R.ejes[r[0]].split(" ");
          const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [words.join(" ")];
          return (
            <text key={k} x={lx} y={ly + (Math.sin(a) > 0.5 ? 8 : Math.sin(a) < -0.5 ? -4 - (lines.length - 1) * 13 : 4 - (lines.length - 1) * 6)} textAnchor={anchor} fontSize="12.5" fill={BONE} fillOpacity="0.8">
              {lines.map((l, i) => <tspan key={i} x={lx} dy={i ? 14 : 0}>{l}</tspan>)}
            </text>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] text-bone/65">
        <span className="inline-flex items-center gap-2"><span className="w-6 h-[3px] rounded bg-gold-500" />{R.leg[0]}</span>
        <span className="inline-flex items-center gap-2"><span className="w-6 border-t-2 border-dashed border-bone/50" />{R.leg[1]}</span>
        <span className="inline-flex items-center gap-2"><span className="w-6 border-t-2 border-dotted" style={{ borderColor: EMBER }} />{R.leg[2]}</span>
      </div>
      <Lectura>{R.lect}</Lectura>
      <Pie t={t} id="2133166499581902958" />
    </div>
  );
}

// ---------- Ejes comunes para dispersión ----------
function Dispersion({ W, H, m, xr, yr, xt, yt, xl, yl, children }) {
  const X = (v) => m.l + ((v - xr[0]) / (xr[1] - xr[0])) * (W - m.l - m.r);
  const Y = (v) => m.t + (1 - (v - yr[0]) / (yr[1] - yr[0])) * (H - m.t - m.b);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full block">
      <rect x={m.l} y={m.t} width={W - m.l - m.r} height={H - m.t - m.b} fill={BONE} fillOpacity="0.02" stroke={BONE} strokeOpacity="0.1" />
      {xt.map((v) => (
        <g key={"x" + v}>
          <line x1={X(v)} x2={X(v)} y1={m.t} y2={H - m.b} stroke={BONE} strokeOpacity="0.06" />
          <text x={X(v)} y={H - m.b + 16} textAnchor="middle" fontSize="11" fill={BONE} fillOpacity="0.45">{String(v).replace(".", ",")}</text>
        </g>
      ))}
      {yt.map((v) => (
        <g key={"y" + v}>
          <line x1={m.l} x2={W - m.r} y1={Y(v)} y2={Y(v)} stroke={BONE} strokeOpacity="0.06" />
          <text x={m.l - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill={BONE} fillOpacity="0.45">{String(v).replace(".", ",")}</text>
        </g>
      ))}
      <text x={(m.l + W - m.r) / 2} y={H - 6} textAnchor="middle" fontSize="12" fill={BONE} fillOpacity="0.6">{xl}</text>
      <text transform={`translate(14 ${(m.t + H - m.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fill={BONE} fillOpacity="0.6">{yl}</text>
      {children(X, Y)}
    </svg>
  );
}

function Marca({ x, y, label, dx = 14, anchor = "start" }) {
  return (
    <g>
      <motion.circle cx={x} cy={y} r="14" fill={GOLD} fillOpacity="0.18" initial={{ r: 0 }} whileInView={{ r: 16 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
      <circle cx={x} cy={y} r="7" fill={GOLD} stroke="#0A0A0B" strokeWidth="2" />
      <text x={x + dx} y={y - 12} textAnchor={anchor} fontSize="13" fontWeight="700" fill={GOLD_L}>{label}</text>
    </g>
  );
}

// ---------- PPDA × Field tilt ----------
function PpdaFt({ t }) {
  const P = t.ppda;
  const m = { l: 52, r: 16, t: 20, b: 48 };
  return (
    <div className={card}>
      <Cabecera t={P.t} d={P.d} />
      <Dispersion W={640} H={420} m={m} xr={[5, 85]} yr={[15, 82]} xt={[10, 20, 30, 40, 50, 60, 70, 80]} yt={[20, 30, 40, 50, 60, 70, 80]} xl={P.x} yl={P.y}>
        {(X, Y) => (
          <>
            <rect x={X(5)} y={Y(82)} width={X(30.2) - X(5)} height={Y(51.3) - Y(82)} fill={GOLD} fillOpacity="0.06" />
            <text x={X(6.5)} y={Y(80)} fontSize="11" fill={GOLD_L} fillOpacity="0.9">{P.q}</text>
            <line x1={X(30.2)} x2={X(30.2)} y1={Y(82)} y2={Y(15)} stroke={BONE} strokeOpacity="0.35" strokeDasharray="4 4" />
            <line x1={X(5)} x2={X(85)} y1={Y(51.3)} y2={Y(51.3)} stroke={BONE} strokeOpacity="0.35" strokeDasharray="4 4" />
            {PPDA_FT.map(([a, b], i) => <circle key={i} cx={X(a)} cy={Y(b)} r="3.6" fill={BONE} fillOpacity="0.28" />)}
            <Marca x={X(25.7)} y={Y(59.9)} label={t.flavio} />
          </>
        )}
      </Dispersion>
      <div className="mt-1 text-right text-[11px] text-bone/45">{P.med}</div>
      <Lectura>{P.lect}</Lectura>
      <Pie t={t} id="2133166501683233187" />
    </div>
  );
}

// ---------- Espectro defensivo ----------
function colorPresion(z) {
  // −1 → rojizo, 0 → neutro, +2 → dorado
  if (z >= 0) { const k = Math.min(1, z / 1.5); return `rgba(${Math.round(150 + 62 * k)},${Math.round(140 + 22 * k)},${Math.round(130 - 54 * k)},${0.35 + 0.45 * k})`; }
  const k = Math.min(1, -z / 1); return `rgba(${Math.round(150 + 69 * k)},${Math.round(140 - 33 * k)},${Math.round(130 - 67 * k)},${0.35 + 0.4 * k})`;
}

function Espectro({ t }) {
  const E = t.esp;
  const m = { l: 52, r: 16, t: 20, b: 48 };
  return (
    <div className={card}>
      <Cabecera t={E.t} d={E.d} />
      <Dispersion W={640} H={420} m={m} xr={[-0.7, 1.0]} yr={[-0.68, 0.98]} xt={[-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8]} yt={[-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8]} xl={E.x} yl={E.y}>
        {(X, Y) => (
          <>
            <rect x={X(0)} y={Y(0.98)} width={X(1.0) - X(0)} height={Y(0) - Y(0.98)} fill={GOLD} fillOpacity="0.05" />
            <line x1={X(0)} x2={X(0)} y1={Y(0.98)} y2={Y(-0.68)} stroke={BONE} strokeOpacity="0.35" />
            <line x1={X(-0.7)} x2={X(1.0)} y1={Y(0)} y2={Y(0)} stroke={BONE} strokeOpacity="0.35" />
            {[[X(-0.68), Y(0.93), "start", 0], [X(0.98), Y(0.93), "end", 1], [X(-0.68), Y(-0.62), "start", 2], [X(0.98), Y(-0.62), "end", 3]].map(([x, y, a, k]) => (
              <text key={k} x={x} y={y} textAnchor={a} fontSize="11" fill={k === 1 ? GOLD_L : BONE} fillOpacity={k === 1 ? 0.95 : 0.45}>{E.q[k]}</text>
            ))}
            {ESPECTRO.map(([a, b, z], i) => <circle key={i} cx={X(a)} cy={Y(b)} r="4" fill={colorPresion(z)} />)}
            <Marca x={X(0.662)} y={Y(0.343)} label={t.flavio} dx={-14} anchor="end" />
          </>
        )}
      </Dispersion>
      <div className="mt-2 flex items-center justify-end gap-2 text-[11px] text-bone/50">
        <span>−</span>
        <span className="h-2 w-32 rounded-full" style={{ background: `linear-gradient(90deg, ${colorPresion(-1)}, ${colorPresion(0)}, ${colorPresion(1.5)})` }} />
        <span>{E.pres}</span>
      </div>
      <Lectura>{E.lect}</Lectura>
      <Pie t={t} id="2133166500374523968" />
    </div>
  );
}

// ---------- Mapa de calor ----------
function colorCalor(v) {
  const k = Math.max(0, Math.min(1, (v - 0.2) / 1.75));
  const stops = [[30, 30, 34], [120, 92, 46], [212, 162, 76], [219, 107, 63], [178, 58, 47]];
  const p = k * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(p)), f = p - i;
  const c = stops[i].map((s, j) => Math.round(s + (stops[i + 1][j] - s) * f));
  return `rgb(${c.join(",")})`;
}

function Calor({ t }) {
  const C = t.heat;
  const W = 640, H = 430, px = 20, py = 30, pw = W - 2 * px, ph = 370;
  const cw = pw / 12, ch = ph / 8;
  const L = (f) => px + f * pw, A = (f) => py + f * ph;
  const lineas = { stroke: BONE, strokeOpacity: 0.35, fill: "none", strokeWidth: 1.3 };
  return (
    <div className={card}>
      <Cabecera t={C.t} d={C.d} />
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full block">
        <text x={W - px} y={18} textAnchor="end" fontSize="11" fill={BONE} fillOpacity="0.55">{C.ataque} →</text>
        {HEATMAP.map((fila, j) => fila.map((v, i) => (
          <motion.rect key={`${j}-${i}`} x={px + i * cw} y={py + j * ch} width={cw + 0.5} height={ch + 0.5} fill={colorCalor(v)}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.04 }} />
        )))}
        <rect x={px} y={py} width={pw} height={ph} {...lineas} />
        <line x1={L(0.5)} x2={L(0.5)} y1={A(0)} y2={A(1)} {...lineas} />
        <circle cx={L(0.5)} cy={A(0.5)} r={ph * 0.13} {...lineas} />
        {[0, 1].map((s) => (
          <g key={s}>
            <rect x={s ? L(1 - 0.157) : L(0)} y={A(0.21)} width={pw * 0.157} height={ph * 0.58} {...lineas} />
            <rect x={s ? L(1 - 0.052) : L(0)} y={A(0.37)} width={pw * 0.052} height={ph * 0.26} {...lineas} />
          </g>
        ))}
        <line x1={L(0.403)} x2={L(0.403)} y1={A(0) - 8} y2={A(1) + 8} stroke={GOLD_L} strokeWidth="2.5" strokeDasharray="7 5" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-bone/55">
        <span className="inline-flex items-center gap-2"><span className="w-6 border-t-2 border-dashed border-gold-400" />{C.def}</span>
        <span className="inline-flex items-center gap-2">{C.menos}
          <span className="h-2 w-28 rounded-full" style={{ background: `linear-gradient(90deg, ${colorCalor(0.2)}, ${colorCalor(0.65)}, ${colorCalor(1.1)}, ${colorCalor(1.5)}, ${colorCalor(1.95)})` }} />
          {C.mas}</span>
      </div>
      <Lectura>{C.lect}</Lectura>
      <Pie t={t} id="2133166501251129782" />
    </div>
  );
}

export default function GraficosPropios({ lang }) {
  const t = T[lang] ?? T.es;
  return (
    <div className="mt-16">
      <div className="text-[11px] uppercase tracking-[0.2em] text-gold-500">{t.eyebrow}</div>
      <div className="mt-1 mb-6 text-sm text-bone/50 max-w-2xl">{t.lead}</div>
      <div className="grid lg:grid-cols-2 gap-5">
        <Radar t={t} />
        <Calor t={t} />
        <PpdaFt t={t} />
        <Espectro t={t} />
      </div>
    </div>
  );
}
