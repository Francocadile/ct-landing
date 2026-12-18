import { useEffect, useLayoutEffect, useState } from "react";
import C from "../data/ucProyectoDeportivo2027.json";
import svgRueda from "../components/uc2027/identidad_rueda.svg?raw";
import svgHub from "../components/uc2027/openbase_hub.svg?raw";
import svgRuta from "../components/uc2027/hoja_ruta.svg?raw";
import RendimientoVivo from "../components/uc2027/RendimientoVivo.jsx";
import DatosUC from "../components/uc2027/DatosUC.jsx";
import { PizarraUC, SemanaUC, CalendarioEnero, SimuladorSub20, FlujoRendimiento, CicloPartido } from "../components/uc2027/Interactivos.jsx";

/* Proyecto Deportivo UC 2027 — versión interactiva.
   El contenido sale de src/data/ucProyectoDeportivo2027.json (el mismo que genera el PDF).
   Estética del club: blancos, azules UC, Barlow Condensed (títulos) y Montserrat (texto). */

const ESCUDO = "/img/clubs/universidad-catolica.svg";
const IMG = "/img/uc2027";
const B1 = "#20609F", B2 = "#368DD7", B3 = "#A3D2FF", RED = "#E2101B", NAVY = "#14213D", LIGHT = "#EEF4FA";
const H = { fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase", fontWeight: 700 };

const CAPS = [
  ["ct", "", "Cuerpo técnico"], ["c1", "01", "Diagnóstico"], ["c2", "02", "Conservar y cambiar"], ["c3", "03", "Identidad"],
  ["c4", "04", "Modelo de juego"], ["c5", "05", "Evaluación"], ["c6", "06", "Plantel 2027"], ["c7", "07", "Refuerzos"],
  ["c8", "08", "Alineaciones"], ["c9", "09", "Metodología"], ["c10", "10", "Pretemporada"], ["c11", "11", "Juveniles"],
  ["c12", "12", "Cultura"], ["c13", "13", "Rendimiento"], ["c14", "14", "Objetivos"],
];
const CAPF = {
  c1: [1, "Diagnóstico deportivo de Universidad Católica"], c2: [2, "Qué conservaríamos y qué cambiaríamos"], c3: [3, "Identidad futbolística propuesta"],
  c4: [4, "Modelo de juego aplicado a Católica"], c5: [5, "Evaluación individual del plantel"], c6: [6, "Conformación del plantel 2027"],
  c7: [7, "Perfiles de refuerzos prioritarios"], c8: [8, "Estructuras tácticas y posibles alineaciones"], c9: [9, "Metodología de entrenamiento"],
c10: [10, "Planificación de la pretemporada"], c11: [11, "Desarrollo e integración de juveniles"],
  c12: [12, "Gestión humana y cultura competitiva"], c13: [13, "Indicadores de rendimiento"], c14: [14, "Plan de intervención y objetivos"],
};

function useFonts() {
  useEffect(() => {
    const id = "uc-fonts";
    if (document.getElementById(id)) return;
    const l = document.createElement("link");
    l.id = id; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Montserrat:wght@400;500;600;700&display=swap";
    document.head.appendChild(l);
  }, []);
}

/* ---------- piezas ---------- */
const Svg = ({ src, className = "" }) => <div className={`uc-svg ${className}`} dangerouslySetInnerHTML={{ __html: src.replace("<svg ", '<svg style="width:100%;height:auto;display:block" ') }} />;
function Video({ id, titulo }) {
  const [on, setOn] = useState(false);
  return (
    <div className="rounded-xl overflow-hidden bg-black relative" style={{ aspectRatio: "16/9" }}>
      {on ? (
        <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} className="absolute inset-0 w-full h-full group" aria-label={`Ver ${titulo}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ background: RED }}>
              <svg width="20" height="20" viewBox="0 0 20 20"><path d="M6 4l10 6-10 6z" fill="#fff" /></svg>
            </span>
          </span>
          {titulo && <span className="absolute left-0 right-0 bottom-0 text-left px-3 py-2 text-white text-sm font-semibold" style={{ background: "linear-gradient(transparent, rgba(0,0,0,.75))" }}>{titulo}</span>}
        </button>
      )}
    </div>
  );
}

function Seccion({ id, num, titulo, sub, children, concl, gris }) {
  const cf = CAPF[id];
  if (cf) { num = `Capítulo ${String(cf[0]).padStart(2, "0")}${cf[2] ? " · " + cf[2] : ""}`; if (cf[1]) titulo = cf[1]; }
  return (
    <section id={id} className="scroll-mt-32 py-16 md:py-20" style={{ background: gris ? LIGHT : "#fff" }}>
      <div className="max-w-6xl mx-auto px-5">
        <div><div style={{ ...H, color: B2, letterSpacing: ".2em", fontWeight: 600, fontSize: 14 }}>{num}</div>
        <h2 style={{ ...H, color: B1, fontSize: "clamp(34px,5vw,56px)", lineHeight: .95 }} className="mt-1">{titulo}</h2>
        {sub && <p className="mt-3 max-w-3xl text-[15px]" style={{ color: "rgba(20,33,61,.72)" }}>{sub}</p>}</div>
        <div className="mt-8">{children}</div>
        {concl && (
          <div className="mt-10 rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center gap-2 md:gap-5" style={{ background: B1 }}>
            <span style={{ ...H, color: B3, letterSpacing: ".18em", fontWeight: 600, fontSize: 13 }}>Nuestra identidad</span>
            <p style={{ ...H, textTransform: "none", color: "#fff", fontSize: 22, fontWeight: 600, lineHeight: 1.15 }}>{concl}</p>
          </div>
        )}
      </div>
    </section>
  );
}

const Kpis = ({ items }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
    {items.map((k) => (
      <div key={k.l} className="rounded-b-lg px-4 py-4" style={{ background: LIGHT, borderTop: `5px solid ${B1}` }}>
        <div style={{ ...H, color: B1, fontSize: 44, lineHeight: 1 }}>{k.v}</div>
        <div className="font-semibold text-sm mt-1">{k.l}</div>
        <div className="text-xs mt-0.5" style={{ color: "rgba(20,33,61,.6)" }}>{k.s}</div>
      </div>
    ))}
  </div>
);

const Pill = ({ children, tono }) => (
  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px]" style={{ ...H, fontWeight: 600, letterSpacing: ".08em", background: tono === "r" ? RED : tono === "l" ? B3 : B1, color: tono === "l" ? NAVY : "#fff" }}>{children}</span>
);

const Lista = ({ items, className = "" }) => (
  <ul className={`space-y-1.5 ${className}`}>
    {items.map((t) => (
      <li key={t} className="flex gap-2.5 text-[14px]"><span className="mt-[7px] w-2 h-2 rounded-full shrink-0" style={{ background: B2 }} /><span>{t}</span></li>
    ))}
  </ul>
);

function Barra({ label, v, max, txt, col = B1 }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="w-36 text-[13px] shrink-0">{label}</div>
      <div className="flex-1 rounded h-5" style={{ background: "#E1E9F2" }}>
        <div className="h-5 rounded transition-all duration-700" style={{ width: `${(v / max) * 100}%`, background: col }} />
      </div>
      <div className="w-24 text-right" style={{ ...H, color: col, fontSize: 18 }}>{txt}</div>
    </div>
  );
}

/* Cancha vertical con el once base */
const F433 = [[.5, .95], [.87, .74], [.63, .8], [.37, .8], [.13, .74], [.5, .6], [.68, .43], [.32, .43], [.86, .17], [.5, .11], [.14, .17]];
const NUMS = ["1", "4", "2", "6", "3", "5", "8", "10", "7", "9", "11"];
function CanchaXI({ nombres }) {
  return (
    <svg viewBox="0 0 100 138" className="w-full max-w-[380px]">
      <rect width="100" height="138" rx="3" fill="#2F8A4E" />
      {[0, 2, 4, 6].map((i) => <rect key={i} x="4" y={4 + i * 130 / 7} width="92" height={130 / 7} fill="#2B7F48" />)}
      <g fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".6">
        <rect x="4" y="4" width="92" height="130" /><line x1="4" y1="69" x2="96" y2="69" /><circle cx="50" cy="69" r="11" />
        <rect x="26" y="4" width="48" height="19" /><rect x="26" y="115" width="48" height="19" />
      </g>
      {F433.map(([x, y], i) => {
        const cx = 4 + x * 92, cy = 4 + y * 130, n = nombres[i], ref = n.startsWith("Refuerzo"), tw = n.length * 2.2 + 3;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4.6" fill={ref ? B3 : "#fff"} stroke={B1} strokeWidth="1" />
            <text x={cx} y={cy + 1.7} textAnchor="middle" fontSize="5" fontWeight="700" fill={B1} fontFamily="Barlow Condensed">{NUMS[i]}</text>
            <rect x={cx - tw / 2} y={cy + 5.6} width={tw} height="5.4" rx="1.2" fill="rgba(20,33,61,.8)" />
            <text x={cx} y={cy + 9.6} textAnchor="middle" fontSize="3.6" fontWeight="600" fill="#fff" fontFamily="Montserrat">{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- página ---------- */
const OCOL = { Estructura: "#BFDBFE", Fuerza: "#FCA5A5", Velocidad: "#FDE68A", "Activación": "#99F6E4", "Recuperación": "#BBF7D0", "Compensación": "#F9A8D4", Descanso: "#E2E8F0", "Evaluación": "#DDD6FE", Amistoso: "#7C3AED", Partido: "#7C3AED", Oficial: RED, Libre: "#E2E8F0" };
const Tag = ({ o }) => <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: OCOL[o], color: ["Amistoso", "Partido", "Oficial"].includes(o) ? "#fff" : NAVY }}>{o}</span>;
function SemanaReal({ sr }) {
  return (
    <div>
      <h3 style={{ ...H, color: B1, fontSize: 26 }}>{sr.t}</h3>
      <p className="text-sm mt-1" style={{ color: "rgba(20,33,61,.7)" }}>{sr.sub}</p>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-2 mt-4">
        {sr.dias.map((d) => d.o === "Libre" ? (
          <div key={d.d} className="rounded-lg p-3 flex flex-col items-center justify-center" style={{ background: "#F1F5F9" }}><div style={{ ...H, fontSize: 15 }}>{d.d}</div><div style={{ ...H, color: "#94A3B8" }}>Libre</div></div>
        ) : !d.v ? (
          <div key={d.d} className="rounded-lg p-3 bg-white border" style={{ borderColor: "#D6E2EF" }}>
            <div className="flex justify-between"><span style={{ ...H, fontSize: 15 }}>{d.d}</span><span style={{ ...H, color: B2, fontSize: 13 }}>{d.md}</span></div>
            <div className="mt-1"><Tag o={d.o} /></div>
            <div className="text-[11px] font-bold mt-1.5" style={{ color: "#64748B" }}>{d.s}</div>
            <div className="text-[12.5px] leading-snug mt-0.5 min-h-[54px]">{d.t}</div>
          </div>
        ) : (
          <a key={d.d} href={`https://youtu.be/${d.v}`} target="_blank" rel="noopener noreferrer" className="rounded-lg p-3 bg-white border transition hover:-translate-y-1 hover:shadow-lg" style={{ borderColor: d.o === "Partido" ? "#C4B5FD" : "#D6E2EF" }}>
            <div className="flex justify-between"><span style={{ ...H, fontSize: 15 }}>{d.d}</span><span style={{ ...H, color: B2, fontSize: 13 }}>{d.md}</span></div>
            <div className="mt-1"><Tag o={d.o} /></div>
            <div className="text-[11px] font-bold mt-1.5" style={{ color: "#64748B" }}>{d.s}</div>
            <div className="text-[12.5px] leading-snug mt-0.5 min-h-[54px]">{d.t}</div>
            <div className="text-[11px] font-extrabold mt-1" style={{ color: RED }}>▶ Ver video</div>
          </a>
        ))}
      </div>
      <figure className="mt-5"><img src={`${IMG}/ob-semana-mc13.jpg`} alt="OpenBase · plan semanal" className="w-full rounded-xl border shadow-md" style={{ borderColor: "#D6E2EF" }} loading="lazy" />
        <figcaption className="text-xs mt-1.5 font-semibold" style={{ color: B1 }}>OpenBase · plan semanal del microciclo 13 (Águilas Doradas)</figcaption></figure>
    </div>
  );
}
function PretempoReal({ r }) {
  return (
    <div className="grid md:grid-cols-5 gap-6 items-start">
      <figure className="md:col-span-3"><img src={`${IMG}/ob-semana-mc1.jpg`} alt="OpenBase · pretemporada" className="w-full rounded-xl border shadow-md" style={{ borderColor: "#D6E2EF" }} loading="lazy" />
        <figcaption className="text-xs mt-1.5 font-semibold" style={{ color: B1 }}>OpenBase · microciclo 1 de la pretemporada (Águilas Doradas)</figcaption></figure>
      <div className="md:col-span-2 rounded-xl bg-white divide-y" style={{ borderColor: "#E1E9F2" }}>
        {r.sesiones.map((x) => (
          <a key={x.v} href={`https://youtu.be/${x.v}`} target="_blank" rel="noopener noreferrer" className="flex gap-3 px-4 py-2.5 hover:bg-[#F8FAFC]">
            <div className="w-20 shrink-0"><div style={{ ...H, fontSize: 14 }}>{x.d}</div><Tag o={x.o} /></div>
            <div><div className="text-[13px] font-bold">{x.s} <span style={{ color: RED }}>▶</span></div><div className="text-[12.5px]">{x.t}</div></div>
          </a>
        ))}
      </div>
    </div>
  );
}

function AreaRendimiento({ a }) {
  const cols = [B2, B1, NAVY, RED];
  return (
    <div>
      <div className="grid md:grid-cols-4 gap-4">
        {a.pasos.map((p, i) => (
          <div key={p.t} className="uc-rev" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="rounded-xl p-5 text-white h-full" style={{ background: cols[i] }}>
              <div style={{ ...H, fontSize: 46, lineHeight: .8, opacity: .35 }}>{p.n}</div>
              <div style={{ ...H, fontSize: 28 }} className="mt-1">{p.t}</div>
              <div className="font-bold text-sm mt-1">{p.q}</div><p className="text-[13px] mt-2 text-white/90">{p.d}</p>
            </div>
            <p className="text-[12.5px] mt-2 px-1"><b style={{ color: cols[i] }}>Para el club:</b> {p.club}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div>
          <h3 style={{ ...H, color: B1, fontSize: 22 }}>Evaluación inicial: el primer día</h3>
          <div className="mt-3 rounded-xl bg-white divide-y" style={{ borderColor: "#E1E9F2" }}>
            {a.bateria.map((b) => <div key={b.t} className="px-4 py-2.5 grid grid-cols-5 gap-3 text-sm"><span className="col-span-2 font-semibold">{b.t}<span className="block text-[11.5px] font-normal" style={{ color: "#64748B" }}>{b.m}</span></span><span className="col-span-3" style={{ color: B1 }}>{b.u}</span></div>)}
          </div>
        </div>
        <div>
          <h3 style={{ ...H, color: B1, fontSize: 22 }}>Control diario</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {a.diario.map((d) => <div key={d.t} className={`rounded-lg bg-white p-3${d.t === "GPS" ? " col-span-2" : ""}`}><div style={{ ...H, color: B1, fontSize: 17 }}>{d.t}</div><div className="text-[11px] font-bold" style={{ color: RED }}>{d.c}</div><div className="text-[12.5px] mt-1">{d.d}</div></div>)}
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-4 gap-4 mt-8">
        {a.principios.map((x) => <div key={x.t} className="pl-3" style={{ borderLeft: `4px solid ${B1}` }}><div style={{ ...H, color: B1, fontSize: 17 }}>{x.t}</div><p className="text-[13px]">{x.d}</p></div>)}
      </div>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    if (!document.getElementById("uc-rev-css")) {
      const st = document.createElement("style"); st.id = "uc-rev-css";
      st.textContent = ".uc-rev{opacity:0;transform:translateY(28px)}.uc-rev.on{animation:ucin .8s cubic-bezier(.2,.7,.2,1) forwards}@keyframes ucin{to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.uc-rev{opacity:1;transform:none}}";
      document.head.appendChild(st);
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".uc-rev").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- bloques que replican el PDF ---------- */
const Sub = ({ children }) => <h3 className="mt-10 mb-3" style={{ ...H, color: NAVY, fontSize: 18, letterSpacing: ".06em" }}>{children}</h3>;
const Card = ({ children, className = "", style = {} }) => <div className={`rounded-xl bg-white p-4 ${className}`} style={{ border: "1px solid #D6E2EF", ...style }}>{children}</div>;
const Shot = ({ f, t, className = "" }) => (
  <figure className={className}><img src={`${IMG}/${f}`} alt={`OpenBase · ${t}`} className="w-full rounded-xl border shadow-md" style={{ borderColor: "#D6E2EF" }} loading="lazy" />
    <figcaption className="text-xs mt-1.5 font-semibold" style={{ color: B1 }}>OpenBase · {t}</figcaption></figure>
);
const Tabla = ({ head, rows }) => (
  <div className="overflow-x-auto rounded-xl bg-white" style={{ border: "1px solid #D6E2EF" }}>
    <table className="w-full text-sm">
      <thead><tr>{head.map((h) => <th key={h} className="text-left px-3 py-2 border-b-2" style={{ ...H, color: B1, fontSize: 13, letterSpacing: ".08em", borderColor: B1 }}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-b" style={{ borderColor: "#E1E9F2" }}>{r.map((c, k) => <td key={k} className="px-3 py-2 align-top">{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
const EC = { Sigue: ["#DCFCE7", "#15803D"], Llega: ["#DBEAFE", B1], "Sin definir": ["#FEF3C7", "#B45309"] };
const ORI = [["Estructura", "Juego en espacios amplios, 11 vs 11: el modelo en su forma real."], ["Fuerza", "Duelos y espacios reducidos, más gimnasio por grupos: fuerza aplicada al juego."], ["Velocidad", "Acciones cortas e intensas, sprints y balón parado."], ["Activación", "Víspera del partido: poco volumen, mucha precisión y plan de partido."], ["Recuperación", "Los que jugaron regeneran: carrera suave, movilidad y técnica sin presión."], ["Compensación", "Los que no jugaron o jugaron poco reciben la carga que el partido no les dio."]];

const Pasos = ({ txt }) => (
  <ol className="mt-1.5 space-y-1">{txt.split(" → ").map((p, i) => <li key={i} className="text-[11.5px] leading-snug flex gap-1.5"><span className="shrink-0 font-extrabold" style={{ color: B2 }}>{i + 1}</span><span>{p}</span></li>)}</ol>
);
function DiaPre({ d }) {
  if (d.o === "Descanso") return <div className="rounded-lg p-2.5 text-center flex flex-col justify-center" style={{ background: "#F1F5F9" }}><div style={{ ...H, fontSize: 14 }}>{d.d}</div><div style={{ ...H, color: "#94A3B8" }} className="mt-2">Descanso</div></div>;
  const bg = d.o === "Oficial" ? "#FEF2F2" : d.o === "Amistoso" ? "#F5F3FF" : "#fff";
  return (
    <div className="rounded-lg p-2.5" style={{ background: bg, border: "1px solid #D6E2EF" }}>
      <div className="flex items-center justify-between gap-1.5"><span style={{ ...H, fontSize: 14 }}>{d.d}</span>{d.md && <span style={{ ...H, color: B2, fontSize: 12 }}>{d.md}</span>}</div>
      <div className="mt-1 flex flex-wrap gap-1"><Tag o={d.o} />{d.jug && <Tag o="Compensación" />}</div>
      {d.nota && <div className="text-[10.5px] font-extrabold mt-1" style={{ color: "#B45309" }}>{d.nota}</div>}
      {d.ses && <Pasos txt={d.ses} />}
      {d.jug && <><div className="text-[10px] font-extrabold mt-2" style={{ color: "#64748B" }}>JUGARON</div><Pasos txt={d.jug} /><div className="text-[10px] font-extrabold mt-2" style={{ color: "#64748B" }}>NO JUGARON</div><Pasos txt={d.nojug} /></>}
    </div>
  );
}

function BarraObj({ x, color }) {
  if (x.b == null) return null;
  const max = Math.max(x.b, x.o) * 1.25;
  const pb = (x.b / max) * 100, po = (x.o / max) * 100;
  return (
    <div className="mt-2">
      <div className="relative h-2.5 rounded-full" style={{ background: "#E8EEF5" }}>
        <div className="absolute left-0 top-0 h-2.5 rounded-full" style={{ width: `${pb}%`, background: "#94A3B8" }} />
        <div className="absolute -top-1 h-4.5 w-1 rounded" style={{ left: `calc(${po}% - 2px)`, height: 18, background: color }} />
      </div>
      <div className="flex justify-between text-[10px] font-bold mt-1" style={{ color: "#64748B" }}><span>Hoy: {x.base}</span><span style={{ color }}>{x.dir === "down" ? "↓" : "↑"} Objetivo: {x.obj}</span></div>
    </div>
  );
}
function Tablero({ t }) {
  return (
    <div>
      <div className="rounded-xl px-4 py-3 text-white text-sm font-semibold" style={{ background: NAVY }}>{t.supervisa}</div>
      {t.franjas.map((f) => (
        <div key={f.t} className="mt-6">
          <div className="flex items-baseline justify-between gap-3 border-b-2 pb-1" style={{ borderColor: f.color }}>
            <span style={{ ...H, color: f.color, fontSize: 24 }}>{f.t}</span>
            <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{f.fuente}</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">{f.items.map((x) => (
            <div key={x.k} className="rounded-xl bg-white p-4 flex flex-col" style={{ borderLeft: `5px solid ${f.color}` }}>
              <div className="font-bold text-[15px] leading-snug">{x.k}</div>
              <div className="text-[12px] mt-1 leading-snug" style={{ color: "#475569" }}><b>Cálculo:</b> {x.calc}</div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#F1F5F9", color: "#334155" }}>{x.freq}</span>
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: f.color }}>{x.resp}</span>
              </div>
              {x.b != null ? <BarraObj x={x} color={f.color} /> : (
                <div className="grid grid-cols-2 gap-2 mt-2.5 pt-2 border-t" style={{ borderColor: "#E1E9F2" }}>
                  <div><div className="text-[10px] font-extrabold" style={{ color: "#94A3B8" }}>PARTIMOS DE</div><div className="text-[12.5px] font-semibold leading-snug">{x.base || "—"}</div></div>
                  <div><div className="text-[10px] font-extrabold" style={{ color: "#94A3B8" }}>OBJETIVO</div><div className="text-[12.5px] font-bold leading-snug" style={{ color: f.color }}>{x.obj}</div></div>
                </div>
              )}
              <div className="text-[12px] mt-2.5 leading-snug rounded-lg px-2.5 py-2" style={{ background: "#F8FAFC" }}><b>Si no se cumple:</b> {x.acc}</div>
            </div>
          ))}</div>
        </div>
      ))}
    </div>
  );
}

export default function UCProyectoDeportivo2027() {
  useFonts();
  useReveal();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);
  const [tercio, setTercio] = useState("recuperaciones");
  const { meta: M, nosotros: NS, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14 } = C;
  const wy = c1.wyscout, AG = NS.aguilas, AR = c13.area;
  const ej = c9.ciclo.rivales.find((r) => r.r === "Atlético Nacional");

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", color: NAVY, background: "#fff" }}>
      {/* PORTADA */}
      <header className="relative min-h-[92vh] flex items-end overflow-hidden">
        <img src={`${IMG}/claro_arena_aerea.jpg`} alt="Claro Arena" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(20,47,92,.97) 0%, rgba(32,96,159,.88) 55%, rgba(32,96,159,.25) 100%)" }} />
        <div className="absolute left-0 right-0 bottom-0 h-2" style={{ background: RED }} />
        <img src="/img/flavio/flavio-hero-pizarra.webp" alt="Flavio Robatto" className="hidden lg:block absolute right-[6%] bottom-2 h-[86%] object-contain" />
        <div className="relative max-w-6xl mx-auto px-5 pb-20 pt-28 w-full text-white">
          <img src={ESCUDO} alt="Universidad Católica" className="h-28 md:h-40" />
          <div className="mt-8" style={{ ...H, color: B3, letterSpacing: ".24em", fontWeight: 600 }}>{M.club}</div>
          <h1 style={{ ...H, fontSize: "clamp(54px,9vw,112px)", lineHeight: .86 }} className="mt-2">Proyecto<br />Deportivo 2027</h1>
          <p className="mt-6 max-w-2xl" style={{ ...H, textTransform: "none", fontWeight: 600, fontSize: "clamp(20px,2.4vw,28px)", lineHeight: 1.15 }}>{M.lema}</p>
          <div className="mt-8" style={{ ...H, fontSize: 20, letterSpacing: ".06em" }}>Cuerpo Técnico Flavio Robatto</div>
        </div>
        <span className="absolute right-4 bottom-4 text-[10px] text-white/70">Foto: Beto Comunicaciones, CC BY-SA 4.0</span>
      </header>

      {/* NAV */}
      <nav className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b" style={{ borderColor: "#D6E2EF" }}>
        <div className="max-w-6xl mx-auto px-3 flex items-center gap-1 overflow-x-auto py-2">
          <img src={ESCUDO} alt="" className="h-7 mr-2 shrink-0" />
          {CAPS.map(([id, n, t]) => (
            <a key={id} href={`#${id}`} className="shrink-0 px-2.5 py-1 rounded-full text-[12px] hover:bg-[#EEF4FA] whitespace-nowrap" style={{ color: B1 }}><span style={{ ...H, color: B2, marginRight: 4 }}>{n}</span>{t}</a>
          ))}
        </div>
      </nav>

      {/* ÍNDICE */}
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-10">
          <div>
            <img src={ESCUDO} alt="" className="h-36" />
            <h2 className="mt-6" style={{ ...H, color: B1, fontSize: 52, lineHeight: .9 }}>Índice</h2>
            <div className="mt-5 pl-4" style={{ borderLeft: `6px solid ${RED}` }}>
              <div style={{ ...H, color: RED, letterSpacing: ".14em", fontSize: 14 }}>Nuestra identidad</div>
              <div style={{ ...H, fontSize: 26, lineHeight: 1.05 }}>{C.identidad.idea}</div>
            </div>
            <p className="text-sm mt-3" style={{ color: "rgba(20,33,61,.7)" }}>Cada capítulo muestra cómo la construimos.</p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-x-8">
            {Object.entries(CAPF).filter(([, v]) => v[1]).map(([id, [n, t]]) => (
              <a key={id} href={`#${id}`} className="flex gap-3 items-baseline py-2.5 border-b hover:bg-[#F8FAFC]" style={{ borderColor: "#E1E9F2" }}>
                <span style={{ ...H, color: B2, fontSize: 24, width: 34 }}>{String(n).padStart(2, "0")}</span><span style={{ ...H, fontSize: 18 }}>{t}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CUERPO TÉCNICO */}
      <section id="ct" className="scroll-mt-32 py-14 md:py-20" style={{ background: LIGHT }}>
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-8">
          <div>
            <img src="/img/flavio/flavio-hero.jpg" alt="Flavio Robatto" className="w-full aspect-[4/5] object-cover rounded-2xl" style={{ objectPosition: "42% center" }} />
            <div className="mt-3" style={{ ...H, color: B1, fontSize: 28 }}>Flavio Robatto</div><div className="text-sm" style={{ color: "rgba(20,33,61,.6)" }}>Director técnico</div>
          </div>
          <div className="md:col-span-2">
            <h2 style={{ ...H, color: B1, fontSize: "clamp(34px,5vw,56px)", lineHeight: .95 }}>Cuerpo técnico</h2>
            <p className="mt-2" style={{ color: "rgba(20,33,61,.72)" }}>Lo que un club necesita saber de nosotros.</p>
            <div className="grid sm:grid-cols-2 gap-x-6 mt-5">
              {NS.saber.map((x) => <div key={x.t} className="flex gap-3 py-2.5 border-b" style={{ borderColor: "#D6E2EF" }}><span className="w-28 shrink-0" style={{ ...H, color: B1, fontSize: 15 }}>{x.t}</span><span className="text-sm">{x.d}</span></div>)}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {NS.staff.slice(1).map((s) => (
                <div key={s.n} className="text-center">
                  <img src={`${IMG}/staff-${{ "Diego Fernández": "diego-fernandez", "Sandro Domínguez": "sandro-domingez", "Franco Cadile": "franco-cadile", "Gabriel González": "gabriel-gonzalez" }[s.n]}.jpg`} alt={s.n} className="w-full aspect-square object-cover object-top rounded-xl bg-white" />
                  <div className="mt-2" style={{ ...H, fontSize: 15 }}>{s.n}</div><div className="text-xs" style={{ color: "rgba(20,33,61,.6)" }}>{s.r}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LO QUE HICIMOS */}
      <section className="py-14 md:py-20 text-white" style={{ background: NAVY }}>
        <div className="max-w-6xl mx-auto px-5">
          <div style={{ ...H, color: B3, letterSpacing: ".2em", fontSize: 14 }}>Lo que hicimos</div>
          <h2 style={{ ...H, fontSize: "clamp(34px,5vw,56px)", lineHeight: .95 }}>Resultados que nos respaldan</h2>
          <div className="grid md:grid-cols-2 gap-10 mt-8">
            <div>
              <div style={{ ...H, color: B3, fontSize: 26 }}>Bolívar · campeones 2024</div>
              <div className="grid grid-cols-2 gap-5 mt-4">{NS.bolivar_kpis.map((k) => <div key={k.l} className="pt-2" style={{ borderTop: `5px solid ${RED}` }}><div style={{ ...H, fontSize: 54, lineHeight: 1 }}>{k.v}</div><div className="text-sm" style={{ color: B3 }}>{k.l}</div></div>)}</div>
              <p className="text-sm text-white/75 mt-5">{NS.bolivar_nota}</p>
            </div>
            <div className="md:pl-8 md:border-l border-white/20">
              <div style={{ ...H, color: B3, fontSize: 26 }}>Águilas Doradas 2026-II</div>
              <div style={{ ...H, fontSize: 22 }} className="mt-1 mb-4">{AG.cies.t}</div>
              {AG.cies.rank.map((r) => (
                <div key={r.c} className="flex items-center gap-3 mb-2">
                  <span className="w-40 text-sm" style={{ fontWeight: r.nos ? 800 : 500 }}>{r.c}</span>
                  <div className="flex-1 h-3 rounded bg-white/10"><div className="h-full rounded" style={{ width: `${((r.v - 9) / 3.3) * 100}%`, background: r.nos ? RED : "rgba(255,255,255,.45)" }} /></div>
                  <span style={{ ...H, width: 54 }}>{String(r.v).replace(".", ",")}%</span>
                </div>
              ))}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-5">{AG.liga.map((k) => <div key={k.l} className="text-center"><div style={{ ...H, color: B3, fontSize: 28 }}>{k.r}</div><div className="text-[11px]">{k.l}</div></div>)}</div>
              <p className="text-xs text-white/60 mt-2 text-center">Puesto en la Liga BetPlay 2026-II entre 20 equipos</p>
            </div>
          </div>
        </div>
      </section>

      {/* 01 */}
      <Seccion id="c1" titulo={c1.titulo} sub="Temporada 2026 en números y cómo jugó el equipo en sus últimos 10 partidos." concl={c1.concl} gris>
        <Kpis items={c1.kpis} />
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div>
            <Sub>Competencias 2026</Sub>
            <div className="divide-y" style={{ borderColor: "#D6E2EF" }}>{c1.competencias.map((r) => <div key={r.c} className="py-2.5 flex gap-4"><span className="w-44 shrink-0" style={{ ...H, fontSize: 16 }}>{r.c}</span><span className="text-sm">{r.r}</span></div>)}</div>
          </div>
          <div>
            <Sub>Últimos 10 partidos</Sub>
            <div className="flex gap-6 items-center"><div className="text-center"><div style={{ ...H, color: B2, fontSize: 44 }}>19,2</div><div className="text-xs">xG generado</div><div style={{ ...H, color: B1, fontSize: 44 }}>13</div><div className="text-xs">goles</div></div>
              <div className="flex-1">
                <div className="flex gap-2">{["recuperaciones", "perdidas"].map((k) => <button key={k} onClick={() => setTercio(k)} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: tercio === k ? (k === "perdidas" ? RED : B1) : "#fff", color: tercio === k ? "#fff" : NAVY }}>{k === "perdidas" ? "Dónde pierde" : "Dónde recupera"}</button>)}</div>
                <div className="flex rounded-lg overflow-hidden mt-3">{[["propio", "Campo propio", .5], ["medio", "Zona media", .75], ["rival", "Campo rival", 1]].map(([k, t, o]) => <div key={k} className="text-center text-white py-3" style={{ flex: Math.max(wy[tercio][k], 10), background: tercio === "perdidas" ? RED : B1, opacity: o }}><div style={{ ...H, fontSize: 24 }}>{String(wy[tercio][k]).replace(".", ",")}%</div><div className="text-[10px]">{t}</div></div>)}</div>
              </div>
            </div>
            <p className="text-sm mt-3">Solo dos estructuras en los últimos 10 partidos: 4-3-3 y 4-2-3-1.</p>
          </div>
        </div>
        {c1.temporada && (<>
          <Sub>La temporada 2026 en 6 tramos · goles frente a xG</Sub>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">{c1.temporada.bloques.map((b) => { const max = 30, dif = b.g - b.xg; return (
            <div key={b.p} className="rounded-xl p-3 bg-white" style={{ border: "1px solid #D6E2EF" }}>
              <div className="text-[11px] font-semibold" style={{ color: "#64748B" }}>{b.p} · {b.n} PJ</div>
              <div className="flex items-end gap-1.5 h-20 mt-2">
                <div className="flex-1 rounded-t" style={{ height: `${(b.g / max) * 100}%`, background: B1 }} title={`${b.g} goles`} />
                <div className="flex-1 rounded-t" style={{ height: `${(b.xg / max) * 100}%`, background: B3 }} title={`${b.xg} xG`} />
              </div>
              <div className="flex justify-between mt-1.5 text-[12px]"><b style={{ color: B1 }}>{b.g} G</b><span style={{ color: "#64748B" }}>{String(b.xg).replace(".", ",")} xG</span></div>
              <div className="text-[11px] font-bold mt-0.5" style={{ color: dif >= 0 ? "#15803D" : RED }}>{dif >= 0 ? "+" : ""}{dif.toFixed(1).replace(".", ",")}</div>
              <div className="text-[11px] mt-1" style={{ color: "#64748B" }}>Recup. campo rival: <b style={{ color: NAVY }}>{String(b.rr).replace(".", ",")}%</b></div>
            </div>); })}</div>
          <div className="flex gap-4 mt-2 text-[11px]" style={{ color: "#64748B" }}><span className="inline-flex items-center gap-1"><span className="w-3 h-2 rounded-sm" style={{ background: B1 }} />Goles</span><span className="inline-flex items-center gap-1"><span className="w-3 h-2 rounded-sm" style={{ background: B3 }} />xG</span><span>{c1.temporada.fuente}</span></div>
          <p className="text-sm mt-3">{c1.temporada.lect}</p>
        </>)}
        <Sub>La temporada 2026 de la UC, partido a partido · interactivo</Sub>
        <DatosUC inicial="liga" tabs={["liga", "plantel"]} />
      </Seccion>

      {/* 02 */}
      <Seccion id="c2" titulo={c2.titulo} sub={c2.sub} concl={c2.concl}>
        <div className="grid md:grid-cols-2 gap-6">
          {[["Conservaríamos", c2.conservar, "#15803D", "#E8F5EC"], ["Cambiaríamos", c2.cambiar, RED, "#FDECEC"]].map(([t, items, col, bg]) => (
            <div key={t}><div className="rounded-lg px-4 py-2.5" style={{ background: bg, ...H, color: col, fontSize: 22 }}>{t}</div>
              <div className="divide-y" style={{ borderColor: "#E1E9F2" }}>{items.map((x) => <div key={x.t} className="py-3"><div style={{ ...H, color: col, fontSize: 18 }}>{x.t}</div><div className="text-sm">{x.d}</div></div>)}</div></div>
          ))}
        </div>
      </Seccion>

      {/* 03 */}
      <Seccion id="c3" titulo={c3.titulo} sub="Protagonistas con la pelota, en cualquier escenario." concl={c3.concl} gris>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <Svg src={svgRueda} className="max-w-md mx-auto w-full" />
          <div>
            <Sub>Idea madre</Sub><p>{c3.idea_madre}</p>
            <blockquote className="mt-6 pl-4" style={{ borderLeft: `6px solid ${RED}` }}><p style={{ ...H, textTransform: "none", color: B1, fontSize: 26, fontWeight: 600, lineHeight: 1.1 }}>“{c3.cita}”</p><div className="text-xs mt-1" style={{ color: "rgba(20,33,61,.6)" }}>Flavio Robatto</div></blockquote>
            <Sub>Convicciones</Sub><Lista items={c3.frases} />
            <Sub>Cómo la logramos</Sub>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{C.identidad.como.map((x) => <a key={x.c} href={`#c${x.c.slice(0, 2).replace(/^0/, "")}`} className="rounded-lg p-3 bg-white text-center hover:-translate-y-0.5 transition"><div style={{ ...H, color: B2, fontSize: 14 }}>Cap. {x.c}</div><div className="text-[12.5px] font-bold leading-tight">{x.t}</div></a>)}</div>
          </div>
        </div>
      </Seccion>

      {/* 04 */}
      <Seccion id="c4" titulo={c4.titulo} sub="Con y sin pelota, con el plantel actual de la UC. Tocá cada fase en la pizarra." concl={c4.concl}>
        <PizarraUC data={c4.pizarra} />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">{[0, 1, 3, 5].map((k) => <Video key={k} id={c4.fases[k].video} titulo={c4.fases[k].vt} />)}</div>
        <Sub>Finalización: recursos que entrenamos</Sub>
        <p className="text-[13px] mb-3" style={{ color: NAVY, opacity: .7 }}>Tocá cada recurso para verlo en video, en el minuto exacto.</p>
        <div className="flex flex-wrap gap-2">{c4.recursos.map((r, i) => <a key={r.n} href={`https://www.youtube.com/watch?v=MwzDwSzAa3E&t=${r.t}s`} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] font-semibold transition hover:-translate-y-0.5 hover:shadow-md" style={{ background: LIGHT, color: NAVY }}><b style={{ color: B2 }}>{String(i + 1).padStart(2, "0")}</b> {r.n} <span className="inline-flex items-center gap-1 text-[11px] font-bold px-1.5 py-0.5 rounded text-white" style={{ background: RED }}>▶ {Math.floor(r.t / 60)}:{String(r.t % 60).padStart(2, "0")}</span></a>)}</div>
        <p className="text-sm mt-3"><b style={{ color: RED }}>64%</b> de los goles de Liga 2026 fueron de dos jugadores: el objetivo es repartir el gol.</p>
      </Seccion>

      {/* 05 */}
      <Seccion id="c5" titulo={c5.titulo} sub={c5.sub} concl={c5.concl} gris>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {c5.plantel.map((g) => (
            <div key={g.l}><div className="rounded-lg px-3 py-1.5 text-white" style={{ ...H, background: B1, fontSize: 18 }}>{g.l}</div>
              {g.j.map((j) => <div key={j[0]} className="py-2 border-b" style={{ borderColor: "#D6E2EF" }}><div className="flex justify-between gap-2 items-center"><b className="text-[13.5px]">{j[0]}</b><span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded whitespace-nowrap" style={{ background: EC[j[1]][0], color: EC[j[1]][1] }}>{j[1].toUpperCase()}</span></div><div className="text-[12.5px] mt-0.5">{j[2]}</div></div>)}
            </div>
          ))}
        </div>
      </Seccion>

      {/* 06 */}
      <Seccion id="c6" titulo={c6.titulo} sub="Salidas, llegadas, cómo queda cada puesto y cómo se arma un plantel para cuatro competencias." concl={c6.concl}>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="grid grid-cols-2 gap-3"><Card className="text-center" style={{ background: "#FDECEC" }}><div style={{ ...H, color: RED, fontSize: 52 }}>11</div><div className="text-sm">salidas</div></Card><Card className="text-center"><div style={{ ...H, color: B1, fontSize: 52 }}>2</div><div className="text-sm">llegadas</div></Card></div>
            <div className="flex flex-wrap gap-1 mt-4">{c6.salidas.map((s) => <Pill key={s} tono="r">{s}</Pill>)}</div>
            <p className="text-sm mt-3"><b>Llegan:</b> Thiago Servín (DC) y Luis Pavez (LI)<br /><b>Sin definir:</b> {c6.sin_definir.join(" · ")}<br /><b>Renovaron:</b> {c6.renovaciones.join(" · ")}</p>
          </div>
          <div className="md:col-span-2"><Tabla head={["Puesto", "Hoy", "Función a cubrir"]} rows={c6.estructura.map((e) => [<span style={{ ...H, fontSize: 16 }}>{e.pos}</span>, e.n, <b style={{ color: B1 }}>{e.falta}</b>])} /></div>
        </div>
        <Sub>{c6.competencias.t}</Sub>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{c6.competencias.items.map((x) => <div key={x.c} className="rounded-lg p-3" style={{ background: LIGHT }}><div style={{ ...H, color: B1, fontSize: 17 }}>{x.c}</div><div className="text-[12.5px]">{x.d}</div></div>)}</div>
        <Lista className="mt-4" items={c6.competencias.reglas} />
      </Seccion>

      {/* 07 */}
      <Seccion id="c7" titulo={c7.titulo} sub={c7.sub} concl={c7.concl} gris>
        <div className="grid md:grid-cols-3 gap-4">
          {c7.perfiles.map((p) => (
            <Card key={p.p}><div className="flex justify-between items-center"><span style={{ ...H, color: B1, fontSize: 21 }}>{p.p}</span><Pill tono={p.prio === "Alta" ? "r" : "l"}>{p.prio}</Pill></div><p className="text-sm font-semibold mt-1">{p.func}</p><Lista className="mt-2" items={p.req} /></Card>
          ))}
        </div>
      </Seccion>

      {/* 08 */}
      <Seccion id="c8" titulo={c8.titulo} sub="Dos alineaciones posibles, con el plantel actual y con los refuerzos prioritarios, y las estructuras que adopta el equipo en cada fase." concl={c8.concl}>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {c8.alineaciones.map((a) => <div key={a.t}><div style={{ ...H, color: B1, fontSize: 20 }} className="mb-2 text-center">{a.t}</div><div className="flex justify-center"><CanchaXI nombres={a.jug} /></div><p className="text-xs text-center mt-1" style={{ color: "rgba(20,33,61,.6)" }}>{a.nota}</p></div>)}
          <div><Sub>Estructuras por fase</Sub>{c8.estructuras.map((e) => <div key={e.s} className="py-4 border-b" style={{ borderColor: "#E1E9F2" }}><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="whitespace-nowrap" style={{ ...H, color: B1, fontSize: 28, lineHeight: 1 }}>{e.s}</span><Pill tono="l">{e.uso}</Pill></div><div className="text-[13px] mt-2 leading-relaxed">{e.d}</div></div>)}</div>
        </div>
      </Seccion>

      {/* 09 */}
      <Seccion id="c9" titulo={c9.titulo} sub="Metodología Integrada Estructural: el juego es el medio y el fin del entrenamiento. Cada día tiene una orientación y todas las tareas son del modelo." concl={c9.ciclo.uc} gris>
        <div className="grid lg:grid-cols-[minmax(220px,1fr)_3fr] gap-3 items-stretch">
          <div className="rounded-xl p-5 text-white flex flex-col justify-center" style={{ background: NAVY }}>
            <div className="text-[11px] font-extrabold tracking-[.18em]" style={{ color: "#93C5FD" }}>LA RAÍZ</div>
            <div style={{ ...H, fontSize: 30, lineHeight: 1 }} className="mt-1">Modelo de juego</div>
            <p className="text-[13px] mt-2 leading-snug" style={{ color: "rgba(255,255,255,.85)" }}>Metodología Integrada Estructural: sistema operativo que combina principios tácticos y métodos físicos para construir el modelo de juego. El juego es el medio y el fin.</p>
          </div>
          <div className="grid sm:grid-cols-5 gap-2">{[["Estimular", "Aplicamos estímulos a través del juego y las tareas."], ["Medir", "Recolectamos datos objetivos y subjetivos del jugador."], ["Analizar", "Interpretamos la información según el modelo, el contexto y el objetivo."], ["Ajustar", "Tomamos decisiones y modificamos lo que sea necesario."], ["Mejorar", "Buscamos la mejor versión del jugador y del equipo, de forma sostenible."]].map(([t, d], i) => (
            <div key={t} className="relative rounded-xl bg-white p-4" style={{ borderTop: `5px solid ${[B2, B1, B1, NAVY, RED][i]}` }}>
              <div style={{ ...H, color: B2, fontSize: 28, lineHeight: 1 }}>{i + 1}</div>
              <div style={{ ...H, color: NAVY, fontSize: 20 }} className="mt-1">{t}</div>
              <p className="text-[12.5px] mt-1 leading-snug">{d}</p>
              {i < 4 && <span className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 font-extrabold" style={{ color: B2, fontSize: 18 }}>›</span>}
            </div>
          ))}</div>
        </div>
        <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>Un ciclo continuo: lo que mejora vuelve al modelo y empieza otra vez.</p>
        <Sub>La orientación de cada día</Sub>
        <p className="text-sm max-w-3xl" style={{ color: "rgba(20,33,61,.75)" }}>{c9.orientaciones.intro}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {c9.orientaciones.dias.map((x) => (
            <div key={x.o} className="rounded-xl bg-white overflow-hidden flex flex-col" style={{ border: "1px solid #D6E2EF", borderTop: `6px solid ${OCOL[x.o]}` }}>
              <div className="px-4 pt-3"><Tag o={x.o} /><div className="text-[12px] font-semibold mt-1" style={{ color: "#64748B" }}>{x.cuando}</div></div>
              <div className="px-4 py-3 space-y-2.5 flex-1">
                <div><div style={{ ...H, color: RED, fontSize: 13, letterSpacing: ".1em" }}>Físico</div><p className="text-[13px] leading-snug">{x.fis}</p></div>
                <div><div style={{ ...H, color: B1, fontSize: 13, letterSpacing: ".1em" }}>Táctico</div><p className="text-[13px] leading-snug">{x.tac}</p></div>
                <div><div style={{ ...H, color: NAVY, fontSize: 13, letterSpacing: ".1em" }}>Tarea propuesta</div><p className="text-[13px] leading-snug">{x.tar}</p></div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>{c9.orientaciones.nota}</p>
        <div className="mt-5 rounded-xl px-5 py-4 text-white text-center" style={{ background: NAVY, ...H, textTransform: "none", fontSize: "clamp(20px,2.6vw,28px)", fontWeight: 600 }}>{c9.orientaciones.cierre}</div>
        <div className="mt-14"><SemanaReal sr={c9.semana_real} /></div>
        <Sub>El partido, preparado y revisado · los 51 videos del semestre</Sub>
        <CicloPartido ciclo={c9.ciclo} Video={Video} />
      </Seccion>

      {/* 10 */}
      <Seccion id="c10" titulo={c10.titulo} sub={c10.sub} concl={c10.concl}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">{[["4 ene", "vuelta", B1], ["15", "días a la semifinal", B1], ["2 + 1", "amistosos (uno en veremos)", "#7C3AED"], ["1", "semana de concentración", "#B98900"]].map(([v, l, c]) => <div key={l} className="rounded-lg text-center py-2" style={{ background: LIGHT }}><span style={{ ...H, color: c, fontSize: 30 }}>{v}</span> <span className="text-sm font-semibold">{l}</span></div>)}</div>
        {[[0, 7, "Semana 1"], [7, 14, "Semana 2 · concentración en San Carlos de Apoquindo"], [14, 21, "Semana 3"], [21, 28, "Semana 4"]].map(([a, b, t], i) => (
          <div key={t} className={i === 1 ? "mt-5 rounded-xl p-2.5" : "mt-4"} style={i === 1 ? { border: "2px dashed #B98900", background: "#FFFBEB" } : undefined}><div style={{ ...H, color: i === 1 ? "#B98900" : B2, fontSize: 15 }}>{t}</div>
            <div className="grid gap-1.5 mt-1" style={{ gridTemplateColumns: `repeat(${b - a}, minmax(150px,1fr))`, overflowX: "auto" }}>{c10.dias.slice(a, b).map((d) => <DiaPre key={d.d} d={d} />)}</div></div>
        ))}
        <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>{c10.nota_dias}</p>
        <Sub>Cómo la organizamos en la UC</Sub>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">{c10.claves.map((x, i) => <Card key={x.t} style={{ borderTop: `5px solid ${[B2, NAVY, "#F5B700", RED, "#7C3AED", "#15803D", B1][i]}` }}><div style={{ ...H, color: B1, fontSize: 19 }}>{x.t}</div><p className="text-[13px] mt-1">{x.d}</p></Card>)}</div>
      </Seccion>

      {/* 11 */}
      <Seccion id="c11" titulo={c11.titulo} sub={c11.sub} concl={c11.concl} gris>
        <div style={{ ...H, color: RED, fontSize: 24 }}>{c11.diag.t}</div>
        <div className="grid md:grid-cols-3 gap-3 mt-3">{c11.diag.kpis.map((k, i) => <div key={k.v} className="rounded-xl p-5 text-white" style={{ background: [RED, NAVY, B1][i] }}><div style={{ ...H, fontSize: 54, lineHeight: 1 }}>{k.v}</div><div className="text-sm font-semibold mt-1">{k.l}</div></div>)}</div>
        <div className="grid md:grid-cols-2 gap-8 mt-2">
          <div><Sub>Formativas 2026</Sub><Tabla head={["Serie", "Campaña", "Efect.", "Logro"]} rows={c11.formativas.map((f) => [<span style={{ ...H, fontSize: 16 }}>{f.s}</span>, f.r, <b style={{ color: B1 }}>{f.e}</b>, f.x])} /></div>
          <div><Sub>Nacidos desde 2007: uno por uno</Sub>{c11.plan.map((x) => <div key={x.j} className="flex gap-3 py-2 border-b" style={{ borderColor: "#D6E2EF" }}><b className="w-44 shrink-0 text-sm">{x.j} <span className="font-normal" style={{ color: "#64748B" }}>{x.nac || x.a}</span></b><span className="text-sm">{x.rol}{x.prev && <span className="ml-2 inline-block align-middle px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ background: B1, color: "#fff" }}>Considerado en 2026</span>}</span></div>)}<p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>{c11.prevNota}</p></div>
        </div>
        <Sub>{c11.minutos.t} · total {c11.minutos.total}</Sub>
        <div className="flex gap-1.5">{c11.minutos.fases.map((f, i) => <div key={f.f} className="rounded-lg p-3" style={{ flex: f.tot, background: [B3, B2, B1][i], color: i ? "#fff" : NAVY }}><div style={{ ...H, fontSize: 17 }}>{f.f}</div><div className="text-sm font-bold">{f.m} · {f.tot}'</div><div className="text-xs">{f.d}</div></div>)}</div>
        <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>{c11.minutos.nota}</p>
        <Sub>Los juveniles de la UC, partido a partido · interactivo</Sub>
        <DatosUC inicial="sub21" tabs={["sub21", "form"]} />
      </Seccion>

      {/* 12 */}
      <Seccion id="c12" titulo={c12.titulo} sub="Liderazgo, comunicación y exigencia: cómo construimos un grupo que compite." concl={c12.concl}>
        <p style={{ ...H, textTransform: "none", color: B1, fontSize: 30, fontWeight: 600 }}>“{c12.frases[0]}”</p>
        <div className="grid md:grid-cols-4 gap-3 mt-5">{c12.principios.map((p) => <div key={p.t} className="rounded-xl p-4" style={{ background: LIGHT }}><div style={{ ...H, color: B1, fontSize: 18 }}>{p.t}</div><p className="text-[13px] mt-1">{p.d}</p></div>)}</div>
        <Sub>Comunicación con el jugador</Sub>
        <div className="grid md:grid-cols-4 gap-3">{c12.herramientas.map((h) => <div key={h.t} className="rounded-xl p-4 text-white" style={{ background: NAVY }}><div style={{ ...H, color: B3, fontSize: 18 }}>{h.t}</div><p className="text-[13px] mt-1">{h.d}</p></div>)}</div>
        <Sub>Nuestros compromisos</Sub>
        <div className="grid md:grid-cols-3 gap-4">{c12.evidencias.map((e) => <div key={e.t} className="flex gap-3 items-center pl-3" style={{ borderLeft: `5px solid ${RED}` }}><span style={{ ...H, color: RED, fontSize: 48 }}>{e.v}</span><div><div className="font-bold text-sm">{e.t}</div><div className="text-[12.5px]">{e.d}</div></div></div>)}</div>
      </Seccion>

      {/* 13 */}
      <Seccion id="c13" titulo={c13.titulo} sub={AR.intro} concl={c13.concl} gris>
        <AreaRendimiento a={AR} />
        <div className="mt-12"><RendimientoVivo /></div>
        <div className="grid md:grid-cols-5 gap-8 mt-2">
          <div className="md:col-span-2"><Sub>Después de cada partido, 3 preguntas</Sub>{AR.preguntas.map((q, i) => <div key={q.q} className="flex gap-3 mb-3"><span style={{ ...H, color: B2, fontSize: 32, lineHeight: .9 }}>{i + 1}</span><div><div className="font-bold text-sm">{q.q}</div><div className="text-xs" style={{ color: "rgba(20,33,61,.6)" }}>{q.d}</div></div></div>)}</div>
          <div className="md:col-span-3"><Sub>Del dato a la decisión</Sub><Tabla head={["Lo que muestran los datos", "Lo que hacemos"]} rows={AR.decisiones.map((d) => [d.e, <b style={{ color: B1 }}>{d.d}</b>])} /></div>
        </div>
        <Sub>Tablero de indicadores</Sub>
        <Tablero t={c13.tablero} />
        {c13.indicadores_nota && <p className="text-xs mt-3" style={{ color: "rgba(20,33,61,.65)" }}>{c13.indicadores_nota}</p>}
      </Seccion>

      {/* 14 */}
      <Seccion id="c14" titulo={c14.titulo} sub="Las etapas de la intervención y los objetivos medibles de la temporada." concl={c14.concl}>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2"><Sub>Objetivos 2027</Sub><Tabla head={["Área", "Objetivo", "Partimos de"]} rows={c14.metas.map((m) => [<span style={{ ...H, color: B1, fontSize: 16 }}>{m.a}</span>, <b>{m.m}</b>, <span style={{ color: "#64748B" }}>{m.b}</span>])} /></div>
          <Card style={{ borderLeft: `6px solid ${B1}` }}><div style={{ ...H, color: B1, fontSize: 20 }}>{c14.recursos.t}</div><Lista className="mt-2" items={c14.recursos.items} /></Card>
        </div>
        <Sub>Etapas de la intervención</Sub>
        <div className="grid md:grid-cols-4 gap-4">{c14.fases.map((f, i) => <div key={f.f} className="pt-2" style={{ borderTop: `5px solid ${[B2, B1, NAVY, RED][i]}` }}><div style={{ ...H, color: [B2, B1, NAVY, RED][i], fontSize: 19 }}>{i + 1}. {f.f === "Antes de empezar" ? f.f : f.t}</div><Lista className="mt-2" items={f.a.slice(0, 3)} /></div>)}</div>
      </Seccion>

      {/* CIERRE */}
      <footer className="relative overflow-hidden py-20 text-white" style={{ background: B1 }}>
        <img src={ESCUDO} alt="" className="absolute right-10 top-6 h-[110%] opacity-[.15] hidden md:block" />
        <div className="relative max-w-6xl mx-auto px-5">
          <img src={ESCUDO} alt="" className="h-24" />
          <p className="mt-8 max-w-3xl" style={{ ...H, textTransform: "none", fontSize: "clamp(26px,3.4vw,40px)", lineHeight: 1.1, fontWeight: 600 }}>{c14.cierre}</p>
          <div className="mt-8" style={{ ...H, color: B3, fontSize: 22, letterSpacing: ".06em" }}>Cuerpo Técnico Flavio Robatto</div>
          <div className="text-xs text-white/70 mt-1">Proyecto Deportivo Universidad Católica 2027 · {M.fecha}</div>
        </div>
        <div className="absolute left-0 right-0 bottom-0 h-2" style={{ background: RED }} />
      </footer>
    </div>
  );
}
