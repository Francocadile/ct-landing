import { useEffect, useRef, useState } from "react";

/* Simulación animada: un partido en 30 segundos, GPS de cada jugador en vivo,
   semáforo al final y la decisión que toma el cuerpo técnico. Datos ilustrativos. */
const B1 = "#20609F", B2 = "#368DD7", B3 = "#A3D2FF", RED = "#E2101B", NAVY = "#14213D";
const H = { fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase", fontWeight: 700 };
const COL = { verde: "#16A34A", amarillo: "#D97706", rojo: RED };

// x: 0 (arco propio) → 100 (arco rival), y: 0 → 64
const P = [
  { id: "LD", n: "Lateral derecho", x: 34, y: 56, hsr: 1020, base: 760, sd: 140, sp: 9, z: 1.9 },
  { id: "DC", n: "Central derecho", x: 24, y: 40, hsr: 330, base: 350, sd: 60, sp: 2, z: -0.3 },
  { id: "DC2", n: "Central izquierdo", x: 24, y: 24, hsr: 360, base: 340, sd: 55, sp: 2, z: 0.4 },
  { id: "LI", n: "Lateral izquierdo", x: 34, y: 8, hsr: 790, base: 720, sd: 120, sp: 7, z: 0.6 },
  { id: "MC", n: "Mediocentro", x: 40, y: 32, hsr: 610, base: 520, sd: 70, sp: 3, z: 1.3 },
  { id: "IN", n: "Interior derecho", x: 54, y: 44, hsr: 700, base: 680, sd: 90, sp: 6, z: 0.2 },
  { id: "IN2", n: "Interior izquierdo", x: 54, y: 20, hsr: 650, base: 690, sd: 95, sp: 5, z: -0.4 },
  { id: "ED", n: "Extremo derecho", x: 72, y: 54, hsr: 980, base: 940, sd: 110, sp: 13, z: 0.4 },
  { id: "EI", n: "Extremo izquierdo", x: 72, y: 10, hsr: 610, base: 900, sd: 120, sp: 5, z: -1.7 },
  { id: "9", n: "Centrodelantero", x: 80, y: 32, hsr: 520, base: 500, sd: 70, sp: 8, z: 0.3 },
];
const color = (z) => (Math.abs(z) >= 1.5 ? "rojo" : Math.abs(z) >= 1 ? "amarillo" : "verde");
const DEC = {
  LD: ["¿Cómo estás? Confirma piernas cargadas.", "Más recuperación el lunes y el martes. El día de fuerza se mantiene."],
  EI: ["Corrió mucho menos que en sus últimos 5 partidos.", "Se completa en el MD-2: sprints lanzados para llegar a su carga."],
  MC: ["Algo por encima de lo habitual.", "Se lo observa y se le pregunta. El plan sigue igual."],
};
const DUR = 30000;

export default function RendimientoVivo() {
  const [t, setT] = useState(0);          // 0..1
  const [run, setRun] = useState(false);
  const [sel, setSel] = useState("LD");
  const raf = useRef(0), t0 = useRef(0), box = useRef(null), seen = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; setRun(true); } }, { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run) return;
    t0.current = performance.now() - t * DUR;
    const step = (now) => {
      const v = Math.min(1, (now - t0.current) / DUR);
      setT(v);
      if (v < 1) raf.current = requestAnimationFrame(step); else setRun(false);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [run]); // eslint-disable-line

  const fin = t >= 1;
  const min = Math.floor(t * 90);
  const sec = t * DUR / 1000;
  // pelota: recorrido suave
  const bx = 50 + 30 * Math.sin(sec * 0.9) + 8 * Math.sin(sec * 2.3), by = 32 + 22 * Math.sin(sec * 0.6 + 1) * Math.cos(sec * 0.35);
  const pos = (p, i) => {
    const shift = (bx - 50) * (p.id.startsWith("DC") ? 0.35 : 0.55);
    const pull = (by - 32) * 0.28;
    return { x: p.x + shift + 3 * Math.sin(sec * 1.7 + i * 1.3), y: Math.max(3, Math.min(61, p.y + pull + 2.5 * Math.cos(sec * 1.3 + i))) };
  };
  const prog = (p) => Math.min(1, t * (0.93 + 0.07 * Math.sin(p.x)) + (t > 0.98 ? 1 : 0));
  const s = P.find((p) => p.id === sel);
  const reiniciar = () => { cancelAnimationFrame(raf.current); setT(0); setTimeout(() => setRun(true), 30); };

  return (
    <div ref={box} className="rounded-2xl overflow-hidden" style={{ background: NAVY }}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
        <div>
          <div style={{ ...H, color: B3, letterSpacing: ".2em", fontSize: 12 }}>Simulación · cómo trabaja el área de rendimiento</div>
          <div style={{ ...H, color: "#fff", fontSize: 28, lineHeight: 1 }}>Del GPS a la decisión, en un partido</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-md" style={{ ...H, fontSize: 30, color: fin ? B3 : "#fff", background: "rgba(255,255,255,.08)", minWidth: 84, textAlign: "center" }}>{String(min).padStart(2, "0")}'</div>
          <button onClick={fin || t === 0 ? reiniciar : () => setRun(!run)} className="px-4 py-2 rounded-full text-sm font-bold" style={{ background: "#fff", color: B1 }}>
            {fin ? "Repetir" : run ? "Pausa" : t === 0 ? "Reproducir" : "Seguir"}
          </button>
        </div>
      </div>
      <div className="h-1 mx-5 mt-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.12)" }}><div className="h-full" style={{ width: `${t * 100}%`, background: RED }} /></div>

      <div className="grid lg:grid-cols-5 gap-5 p-5">
        {/* cancha */}
        <div className="lg:col-span-3">
          <svg viewBox="0 0 100 64" className="w-full rounded-xl" style={{ background: "linear-gradient(90deg,#1f7a45,#238a4e 50%,#1f7a45)" }}>
            {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 10} y="0" width="5" height="64" fill="rgba(255,255,255,.035)" />)}
            <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".35">
              <rect x="1" y="1" width="98" height="62" /><line x1="50" y1="1" x2="50" y2="63" /><circle cx="50" cy="32" r="8" />
              <rect x="1" y="17" width="14" height="30" /><rect x="85" y="17" width="14" height="30" />
            </g>
            {P.map((p, i) => {
              const q = pos(p, i), c = fin ? COL[color(p.z)] : "#fff", on = p.id === sel;
              return (
                <g key={p.id} onClick={() => setSel(p.id)} style={{ cursor: "pointer" }}>
                  {fin && Math.abs(p.z) >= 1.5 && <circle cx={q.x} cy={q.y} r="4.2" fill="none" stroke={c} strokeWidth=".5"><animate attributeName="r" values="2.6;5;2.6" dur="1.4s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;0;1" dur="1.4s" repeatCount="indefinite" /></circle>}
                  <circle cx={q.x} cy={q.y} r={on ? 2.6 : 2.1} fill={fin ? c : B1} stroke={on ? "#fff" : c} strokeWidth=".5" />
                  <text x={q.x} y={q.y + 0.8} textAnchor="middle" fontSize="1.8" fill="#fff" fontWeight="700">{p.id.replace("2", "")}</text>
                </g>
              );
            })}
            <circle cx={bx} cy={by} r="1" fill="#fff" stroke={NAVY} strokeWidth=".25" />
          </svg>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[["verde", "Dentro de lo habitual"], ["amarillo", "Algo fuera de lo habitual"], ["rojo", "Muy fuera de lo habitual"]].map(([k, l]) => (
              <div key={k} className="flex items-center gap-2 text-[12px] text-white/80"><span className="w-3 h-3 rounded-full" style={{ background: COL[k] }} />{l}</div>
            ))}
          </div>
        </div>

        {/* panel */}
        <div className="lg:col-span-2 space-y-1">
          <div className="grid text-[10px] text-white/50 px-2" style={{ gridTemplateColumns: "1fr 64px 44px 18px", ...H, letterSpacing: ".1em" }}><span>Jugador</span><span className="text-right">Alta vel.</span><span className="text-right">Sprints</span><span /></div>
          {P.map((p) => {
            const k = prog(p), c = COL[color(p.z)], on = p.id === sel;
            return (
              <button key={p.id} onClick={() => setSel(p.id)} className="w-full grid items-center px-2 py-1.5 rounded-md text-left transition"
                style={{ gridTemplateColumns: "1fr 64px 44px 18px", background: on ? "rgba(255,255,255,.12)" : "transparent" }}>
                <span className="text-[12.5px] text-white truncate">{p.n}</span>
                <span className="text-right text-white tabular-nums" style={{ ...H, fontSize: 16 }}>{Math.round(p.hsr * k)} m</span>
                <span className="text-right text-white tabular-nums" style={{ ...H, fontSize: 16 }}>{Math.round(p.sp * k)}</span>
                <span className="justify-self-end w-3 h-3 rounded-full transition-all duration-700" style={{ background: fin ? c : "rgba(255,255,255,.18)", transform: fin ? "scale(1)" : "scale(.6)" }} />
              </button>
            );
          })}
        </div>
      </div>

      {/* detalle del jugador */}
      <div className="px-5 pb-6">
        <div className="rounded-xl p-5 grid md:grid-cols-3 gap-5 items-center transition-all duration-700" style={{ background: "rgba(255,255,255,.06)", opacity: fin ? 1 : 0.35 }}>
          <div>
            <div className="text-[12px] text-white/60">{s.n} · metros a alta velocidad</div>
            <div className="mt-2 space-y-1.5">
              <Bar label="Sus últimos 5 partidos" v={s.base} max={1200} c={B3} />
              <Bar label="Hoy" v={Math.round(s.hsr * prog(s))} max={1200} c={fin ? COL[color(s.z)] : "#fff"} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-[12px] text-white/60">Comparado con lo habitual en él</div>
            <div style={{ ...H, fontSize: 54, lineHeight: 1, color: fin ? COL[color(s.z)] : "#fff" }}>{fin ? (s.z > 0 ? "+" : "") + s.z.toFixed(1).replace(".", ",") : "…"}</div>
            <div className="text-[11px] text-white/50">desvíos respecto de su media</div>
          </div>
          <div>
            {fin ? (
              DEC[s.id] ? (
                <div className="space-y-2">
                  <div className="text-[13px] text-white"><b style={{ color: B3 }}>1. Preguntamos:</b> {DEC[s.id][0]}</div>
                  <div className="text-[13px] text-white"><b style={{ color: B3 }}>2. Decidimos:</b> {DEC[s.id][1]}</div>
                </div>
              ) : <div className="text-[13px] text-white"><b style={{ color: "#4ADE80" }}>Verde.</b> Entrena normal: no se cambia nada.</div>
            ) : <div className="text-[13px] text-white/60">Al terminar el partido, cada jugador se compara contra sí mismo y se enciende su semáforo.</div>}
          </div>
        </div>
        <p className="text-[11px] text-white/45 mt-3">Simulación con valores ilustrativos. En el club, estos datos llegan del GPS de cada partido a OpenBase el mismo día. Tocá cualquier jugador.</p>
      </div>
    </div>
  );
}

function Bar({ label, v, max, c }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] text-white/70"><span>{label}</span><span className="tabular-nums">{v} m</span></div>
      <div className="h-2.5 rounded-full mt-0.5" style={{ background: "rgba(255,255,255,.1)" }}><div className="h-full rounded-full" style={{ width: `${(100 * v) / max}%`, background: c, transition: "background .7s" }} /></div>
    </div>
  );
}
