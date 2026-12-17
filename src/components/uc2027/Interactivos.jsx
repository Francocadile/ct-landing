import { useEffect, useState } from "react";

/* Piezas interactivas del Proyecto Deportivo UC 2027 (creadas para la UC, con su plantel). */
const B1 = "#20609F", B2 = "#368DD7", B3 = "#A3D2FF", RED = "#E2101B", NAVY = "#14213D", LIGHT = "#EEF4FA";
const H = { fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase", fontWeight: 700 };
const muted = { color: "rgba(20,33,61,.62)" };

/* ───────────── Pizarra UC animada ─────────────
   Cancha 100 x 64 (atacamos hacia la derecha). Cada jugador conserva su identidad entre fases:
   al cambiar de fase, el once de la UC se desplaza a su nueva ubicación. */
export function PizarraUC({ data }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const F = data.fases[i];
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % data.fases.length), 4200);
    return () => clearInterval(t);
  }, [auto, data.fases.length]);
  const X = (x) => 3 + x * 0.94, Y = (y) => 3 + y * 0.9;
  const pos = F.pos, riv = F.riv || [];
  const zona = (F.zona || []).map((k) => `${X(pos[k][0])},${Y(pos[k][1])}`).join(" ");
  const cz = (F.zona || []).reduce((a, k) => [a[0] + pos[k][0] / F.zona.length, a[1] + pos[k][1] / F.zona.length], [0, 0]);
  const balon = F.balon === null || F.balon === undefined ? null : F.balon === "riv0" ? riv[0] : pos[F.balon];

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: NAVY }}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-4">
        {data.fases.map((f, k) => (
          <button key={f.id} onClick={() => { setI(k); setAuto(false); }} className="px-3 py-1.5 rounded-full text-[13px] font-semibold transition"
            style={{ background: i === k ? "#fff" : "rgba(255,255,255,.08)", color: i === k ? B1 : "#fff" }}>{f.t}</button>
        ))}
        <button onClick={() => setAuto((a) => !a)} className="ml-auto px-3 py-1.5 rounded-full text-[13px] font-semibold" style={{ background: auto ? RED : "rgba(255,255,255,.12)", color: "#fff" }}>
          {auto ? "■ Pausar" : "▶ Reproducir todas"}
        </button>
      </div>
      <div className="grid lg:grid-cols-3 gap-0">
        <div className="lg:col-span-2 p-4">
          <svg viewBox="0 0 100 64" className="w-full rounded-lg" style={{ background: "#2F8A4E" }}>
            <defs>
              <marker id="fl" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#fff" /></marker>
              <marker id="flr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill={B3} /></marker>
            </defs>
            {[0, 2, 4, 6, 8].map((k) => <rect key={k} x={3 + k * 9.4} y="3" width="9.4" height="57.6" fill="#2B7F48" />)}
            <g fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".3">
              <rect x="3" y="3" width="94" height="57.6" /><line x1="50" y1="3" x2="50" y2="60.6" /><circle cx="50" cy="31.8" r="8" />
              <rect x="3" y="16" width="14" height="31.6" /><rect x="83" y="16" width="14" height="31.6" />
              <rect x="3" y="24.5" width="5" height="14.6" /><rect x="92" y="24.5" width="5" height="14.6" />
            </g>
            {F.zona && F.zona.length > 2 && (
              <g key={`z${i}`} style={{ animation: "ucfade .9s ease .6s both" }}>
                <polygon points={zona} fill="rgba(163,210,255,.28)" stroke={B3} strokeWidth=".4" strokeDasharray="1.2 .8" />
                <text x={X(cz[0])} y={Y(cz[1]) + 1} textAnchor="middle" fontSize="2.6" fontWeight="700" fill="#fff" fontFamily="Barlow Condensed" style={{ textTransform: "uppercase" }}>{F.zt}</text>
              </g>
            )}
            {(F.pases || []).map(([a, b], k) => (
              <line key={`p${i}-${k}`} x1={X(pos[a][0])} y1={Y(pos[a][1])} x2={X(pos[b][0])} y2={Y(pos[b][1])} stroke="#fff" strokeWidth=".45" markerEnd="url(#fl)"
                strokeDasharray="60" style={{ animation: `ucdraw .7s ease ${0.9 + k * 0.45}s both` }} />
            ))}
            {(F.saltos || []).map(([a, b], k) => (
              <line key={`s${i}-${k}`} x1={X(pos[a][0])} y1={Y(pos[a][1])} x2={X(riv[b][0]) - 1.2} y2={Y(riv[b][1])} stroke={B3} strokeWidth=".45" strokeDasharray="1 .7" markerEnd="url(#flr)"
                style={{ animation: `ucfade .5s ease ${0.9 + k * 0.15}s both` }} />
            ))}
            {Array.from({ length: 11 }).map((_, k) => {
              const r = riv[k];
              return (
                <g key={`r${k}`} style={{ transform: `translate(${r ? X(r[0]) : 104}px, ${r ? Y(r[1]) : 32}px)`, transition: "transform .9s ease, opacity .5s", opacity: r ? 1 : 0 }}>
                  <circle r="1.5" fill="#B91C1C" stroke="#fff" strokeWidth=".25" />
                </g>
              );
            })}
            {pos.map(([x, y], k) => (
              <g key={`j${k}`} style={{ transform: `translate(${X(x)}px, ${Y(y)}px)`, transition: "transform .9s cubic-bezier(.6,.05,.3,1)" }}>
                <circle r="2.1" fill="#fff" stroke={B1} strokeWidth=".45" />
                <text y=".8" textAnchor="middle" fontSize="2.1" fontWeight="700" fill={B1} fontFamily="Barlow Condensed">{data.num[k]}</text>
                <text y="4.4" textAnchor="middle" fontSize="1.8" fontWeight="600" fill="#fff" fontFamily="Montserrat" style={{ paintOrder: "stroke", stroke: "rgba(20,33,61,.7)", strokeWidth: ".5px" }}>{data.jug[k]}</text>
              </g>
            ))}
            {balon && (
              <g style={{ transform: `translate(${X(balon[0]) + 1.8}px, ${Y(balon[1]) - 1.8}px)`, transition: "transform .9s ease" }}>
                <circle r=".9" fill="#fff" stroke="#111" strokeWidth=".2" />
              </g>
            )}
          </svg>
          <style>{`@keyframes ucfade{from{opacity:0}to{opacity:1}}@keyframes ucdraw{from{stroke-dashoffset:60;opacity:0}to{stroke-dashoffset:0;opacity:1}}`}</style>
        </div>
        <div className="p-6 text-white flex flex-col">
          <div style={{ ...H, color: B3, letterSpacing: ".16em", fontSize: 13, fontWeight: 600 }}>Fase {i + 1} de {data.fases.length}</div>
          <div style={{ ...H, fontSize: 34, lineHeight: 1 }} className="mt-1">{F.t}</div>
          <p className="mt-3 text-[15px] text-white/85 leading-relaxed">{F.d}</p>
          <div className="mt-auto pt-6 text-[12px] text-white/55">Once con el plantel confirmado a hoy. LD: función a cubrir en el mercado. Rivales en rojo.</div>
          <div className="flex gap-1 mt-3">{data.fases.map((_, k) => <span key={k} className="h-1 flex-1 rounded" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.2)" }} />)}</div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Semana tipo UC ───────────── */
const CARGA = { partido: 5, rec: 1, alta: 4, media: 3, baja: 2 };
export function SemanaUC({ dias }) {
  const [s, setS] = useState(3);
  const d = dias[s];
  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="grid grid-cols-7 gap-2 items-end h-48">
        {dias.map((x, k) => {
          const c = CARGA[x.c];
          return (
            <button key={x.d} onClick={() => setS(k)} className="flex flex-col items-center justify-end h-full group">
              <div className="w-full rounded-t-md transition-all duration-500" style={{ height: `${c * 18}%`, background: x.c === "partido" ? RED : k === s ? B1 : B3, opacity: k === s || x.c === "partido" ? 1 : 0.75 }} />
              <div className="mt-2" style={{ ...H, fontSize: 16, color: k === s ? B1 : NAVY }}>{x.d}</div>
              <div className="text-[11px]" style={muted}>{x.md}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 rounded-lg px-4 py-3" style={{ background: LIGHT }}>
        <span style={{ ...H, color: B1, fontSize: 18 }}>{d.d} · {d.md}</span>
        <span className="ml-3 text-sm">{d.t}</span>
      </div>
      <p className="text-xs mt-2" style={muted}>Altura de cada barra: carga relativa planificada. Partido de domingo a domingo; en semanas con dos partidos se acortan las fases de carga.</p>
    </div>
  );
}

/* ───────────── Enero 2027, día por día ───────────── */
const COL = { eval: B2, off: "#CBD5E1", carga: B1, rec: B3, partido: "#7C3AED", act: "#0EA5A4", oficial: RED };
const LEY = [["eval", "Evaluación"], ["carga", "Carga"], ["act", "Activación"], ["rec", "Recuperación"], ["partido", "Amistoso"], ["oficial", "Oficial"], ["off", "Libre"]];
export function CalendarioEnero({ dias }) {
  const [s, setS] = useState(8);
  const d = dias[s];
  return (
    <div className="rounded-2xl p-5" style={{ background: LIGHT }}>
      <div className="flex flex-wrap gap-3 mb-4">{LEY.map(([k, t]) => <span key={k} className="flex items-center gap-1.5 text-xs"><span className="w-3 h-3 rounded-sm" style={{ background: COL[k] }} />{t}</span>)}</div>
      <div className="flex gap-1 items-end h-40 overflow-x-auto pb-1">
        {dias.map((x, k) => (
          <button key={x.d} onClick={() => setS(k)} className="flex-1 min-w-[26px] h-full flex flex-col justify-end items-center">
            <div className="w-full rounded-t transition-all" style={{ height: `${Math.max(x.c, 0.4) * 19}%`, background: COL[x.k], outline: k === s ? `2px solid ${NAVY}` : "none", outlineOffset: 1 }} />
            <div className="text-[10px] mt-1 font-semibold" style={{ color: k === s ? B1 : NAVY }}>{x.d.split(" ")[1]}</div>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-white px-4 py-3 flex flex-wrap items-center gap-3">
        <span style={{ ...H, color: COL[d.k] === "#CBD5E1" ? NAVY : COL[d.k], fontSize: 22 }}>{d.d} de enero</span>
        {d.o && <span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: COL[d.k], color: "#fff" }}>{d.o}</span>}
        {d.turnos === 2 && <span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: "#E2E8F0", color: NAVY }}>2 turnos</span>}
        {d.conc && <span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: "#F5B700", color: NAVY }}>Concentración</span>}
        <span className="text-sm">{d.t !== d.o ? d.t : ""}{d.pm ? ` · Tarde: ${d.pm}` : ""}</span>
      </div>
    </div>
  );
}

/* ───────────── Simulador de minutos Sub-20 ───────────── */
export function SimuladorSub20({ sim }) {
  const [m, setM] = useState(() => sim.jug.map((_, k) => (k < 2 ? 30 : 0)));
  const [pj, setPj] = useState(sim.partidos);
  const porPartido = Math.min(m.reduce((a, b) => a + b, 0), sim.tope);
  const total = porPartido * pj;
  const ok = total >= 1890;
  const fecha = porPartido ? Math.ceil(1890 / porPartido) : null;
  return (
    <div className="rounded-xl bg-white p-5">
      <div style={{ ...H, color: B1, fontSize: 20 }}>Simulador de minutos Sub-20</div>
      <p className="text-xs" style={muted}>Mové los minutos promedio por partido de cada juvenil. Supuestos: {pj} partidos de Liga y tope de {sim.tope}' por partido.</p>
      <div className="mt-3 space-y-2">
        {sim.jug.map((j, k) => (
          <div key={j.n} className="flex items-center gap-3 text-sm">
            <span className="w-44 shrink-0">{j.n} <span style={muted}>({j.a})</span></span>
            <input type="range" min="0" max="90" step="5" value={m[k]} onChange={(e) => setM((v) => v.map((x, i) => (i === k ? +e.target.value : x)))} className="flex-1 accent-[#20609F]" />
            <span className="w-12 text-right" style={{ ...H, color: B1, fontSize: 18 }}>{m[k]}'</span>
          </div>
        ))}
        <div className="flex items-center gap-3 text-sm pt-1"><span className="w-44 shrink-0">Partidos de Liga</span><input type="range" min="20" max="34" value={pj} onChange={(e) => setPj(+e.target.value)} className="flex-1 accent-[#20609F]" /><span className="w-12 text-right" style={{ ...H, fontSize: 18 }}>{pj}</span></div>
      </div>
      <div className="mt-4 h-4 rounded-full overflow-hidden relative" style={{ background: "#E1E9F2" }}>
        <div className="h-full transition-all duration-500" style={{ width: `${Math.min(total / 3000, 1) * 100}%`, background: ok ? "#16A34A" : RED }} />
        <div className="absolute top-0 bottom-0 w-0.5" style={{ left: `${(1890 / 3000) * 100}%`, background: NAVY }} />
      </div>
      <div className="mt-2 flex flex-wrap justify-between text-sm">
        <span><b style={{ ...H, fontSize: 22, color: ok ? "#16A34A" : RED }}>{total.toLocaleString("es-AR")}'</b> en la temporada</span>
        <span>{ok ? `Regla cumplida en la fecha ${fecha}` : `Faltan ${(1890 - total).toLocaleString("es-AR")}' para la regla`}</span>
      </div>
    </div>
  );
}

/* ───────────── Flujo diario de rendimiento (ejemplo ilustrativo) ───────────── */
const FUENTES = [
  { t: "WHOOP", d: "Recuperación, VFC y sueño (la noche)" },
  { t: "App del jugador", d: "Wellness y RPE (la mañana)" },
  { t: "GPS", d: "Carga externa (la sesión)" },
  { t: "Evaluaciones", d: "CMJ, IFT, FMS, fuerza" },
];
const EJ = [
  { j: "Jugador A", s: "verde", t: "Entrena completo", d: "Todo dentro de su rango (z entre −1 y +1)" },
  { j: "Jugador B", s: "amarillo", t: "Se le pregunta cómo está", d: "Durmió poco y CMJ por debajo de su línea" },
  { j: "Jugador C", s: "rojo", t: "Día bajo: sin lo intenso", d: "HSR del partido +1,8 z y confirma fatiga" },
];
const SEM = { verde: "#16A34A", amarillo: "#D97706", rojo: RED };
export function FlujoRendimiento() {
  const [p, setP] = useState(0);
  useEffect(() => { const t = setInterval(() => setP((v) => (v + 1) % 3), 1600); return () => clearInterval(t); }, []);
  return (
    <div className="rounded-2xl p-5 md:p-7 text-white" style={{ background: NAVY }}>
      <div className="grid md:grid-cols-7 gap-4 items-center">
        <div className="md:col-span-2 space-y-2">
          {FUENTES.map((f, k) => (
            <div key={f.t} className="rounded-lg px-3 py-2 transition" style={{ background: p === 0 ? "rgba(163,210,255,.18)" : "rgba(255,255,255,.06)", transitionDelay: `${k * 80}ms` }}>
              <div style={{ ...H, fontSize: 16, color: B3 }}>{f.t}</div><div className="text-[12px] text-white/75">{f.d}</div>
            </div>
          ))}
        </div>
        <div className="hidden md:flex justify-center text-3xl" style={{ color: p === 0 ? B3 : "rgba(255,255,255,.3)" }}>→</div>
        <div className="md:col-span-1 rounded-xl p-4 text-center transition" style={{ background: p === 1 ? B1 : "rgba(255,255,255,.08)" }}>
          <div style={{ ...H, fontSize: 22 }}>OpenBase</div>
          <div className="text-[11px] text-white/80 mt-1">Semáforo por jugador · readiness · alertas</div>
        </div>
        <div className="hidden md:flex justify-center text-3xl" style={{ color: p === 1 ? B3 : "rgba(255,255,255,.3)" }}>→</div>
        <div className="md:col-span-2 space-y-2">
          {EJ.map((e) => (
            <div key={e.j} className="rounded-lg px-3 py-2 flex items-center gap-3 transition" style={{ background: p === 2 ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.05)" }}>
              <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background: SEM[e.s], boxShadow: p === 2 ? `0 0 10px ${SEM[e.s]}` : "none" }} />
              <div><div className="text-sm font-semibold">{e.j} · {e.t}</div><div className="text-[11px] text-white/65">{e.d}</div></div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-white/50 mt-5">Ejemplo ilustrativo: jugadores y valores ficticios. WHOOP se integraría con la API oficial (desarrollo previsto); el resto del flujo ya funciona en OpenBase.</p>
    </div>
  );
}

/* ───────────── Ciclo de partido (Águilas Doradas 2026-II) ───────────── */
export function CicloPartido({ ciclo, Video }) {
  const completos = ciclo.rivales.filter((r) => r.analisis && r.plan && r.consignas);
  const [r, setR] = useState(completos.find((x) => x.r === "Atlético Nacional") || completos[0]);
  const [paso, setPaso] = useState("plan");
  const vid = r[paso];
  return (
    <div>
      <div className="grid md:grid-cols-4 gap-2">
        {ciclo.pasos.map((p, k) => (
          <button key={p.k} disabled={p.k === "feedback"} onClick={() => setPaso(p.k)} className="text-left rounded-xl p-4 transition"
            style={{ background: paso === p.k ? B1 : LIGHT, color: paso === p.k ? "#fff" : NAVY, opacity: p.k === "feedback" ? 0.8 : 1, cursor: p.k === "feedback" ? "default" : "pointer" }}>
            <div style={{ ...H, fontSize: 30, lineHeight: .9, color: paso === p.k ? B3 : B2 }}>{k + 1}</div>
            <div className="mt-1" style={{ ...H, fontSize: 17 }}>{p.t}</div>
            <div className="text-[12px] mt-1 opacity-85">{p.d}</div>
            {p.n && <div className="text-[11px] mt-2 font-semibold opacity-75">{p.n} partidos en video</div>}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div>
          <div style={{ ...H, color: B1, fontSize: 18 }}>Elegí el rival</div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {completos.map((x) => (
              <button key={x.r} onClick={() => setR(x)} className="px-3 py-1 rounded-full text-[12px] font-semibold border" style={{ borderColor: B1, background: r.r === x.r ? B1 : "#fff", color: r.r === x.r ? "#fff" : B1 }}>{x.r}</button>
            ))}
          </div>
          <p className="text-[12px] mt-3" style={muted}>Partidos de Águilas Doradas 2026-II con el ciclo completo en video (análisis, plan y consignas).</p>
        </div>
        <div className="md:col-span-2">{vid ? <Video key={vid} id={vid} titulo={`Águilas Doradas vs ${r.r} · ${ciclo.pasos.find((p) => p.k === paso).t}`} /> : null}</div>
      </div>
    </div>
  );
}
