import { useEffect, useLayoutEffect, useState } from "react";
import C from "../data/ucProyectoDeportivo2027.json";
import svgRueda from "../components/uc2027/identidad_rueda.svg?raw";
import svgMie from "../components/uc2027/mie_ciclo.svg?raw";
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
  ["nosotros", "", "Cuerpo técnico"], ["c1", "01", "Diagnóstico"], ["c2", "02", "Conservar y cambiar"], ["c3", "03", "Identidad"],
  ["c4", "04", "Modelo de juego"], ["c5", "05", "Evaluación"], ["c6", "06", "Plantel 2027"], ["c7", "07", "Refuerzos"],
  ["c8", "08", "Estructuras"], ["c9", "09", "Metodología"], ["c10", "10", "Pretemporada"], ["c11", "11", "Juveniles"],
  ["c12", "12", "Cultura"], ["c13", "13", "Rendimiento"], ["c14", "14", "Plan y objetivos"], ["videos", "▶", "Videos"],
];
const CAPF = {
  c1: [1, "Diagnóstico deportivo de Universidad Católica"], c2: [2, "Qué conservaríamos y qué cambiaríamos"], c3: [3, "Identidad futbolística propuesta"],
  c4: [4, "Modelo de juego aplicado a Católica"], c5: [5, "Evaluación individual del plantel"], c6: [6, "Conformación del plantel 2027"],
  c7: [7, "Perfiles de refuerzos prioritarios"], c8: [8, "Estructuras tácticas y posibles alineaciones"], c9: [9, "Metodología de entrenamiento"],
  partido: [9, null, "Ciclo de partido"], c10: [10, "Planificación de la pretemporada"], c11: [11, "Desarrollo e integración de juveniles"],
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
const OCOL = { Estructura: "#BFDBFE", Fuerza: "#FCA5A5", Velocidad: "#FDE68A", "Activación": "#99F6E4", "Recuperación": "#BBF7D0", "Evaluación": "#DDD6FE", Amistoso: "#7C3AED", Partido: "#7C3AED", Oficial: RED, Libre: "#E2E8F0" };
const Tag = ({ o }) => <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: OCOL[o], color: ["Amistoso", "Partido", "Oficial"].includes(o) ? "#fff" : NAVY }}>{o}</span>;
function SemanaReal({ sr }) {
  return (
    <div>
      <h3 style={{ ...H, color: B1, fontSize: 26 }}>{sr.t}</h3>
      <p className="text-sm mt-1" style={{ color: "rgba(20,33,61,.7)" }}>{sr.sub}</p>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-2 mt-4">
        {sr.dias.map((d) => d.o === "Libre" ? (
          <div key={d.d} className="rounded-lg p-3 flex flex-col items-center justify-center" style={{ background: "#F1F5F9" }}><div style={{ ...H, fontSize: 15 }}>{d.d}</div><div style={{ ...H, color: "#94A3B8" }}>Libre</div></div>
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
          <h3 style={{ ...H, color: B1, fontSize: 22 }}>Evaluación inicial: los primeros 2 días</h3>
          <div className="mt-3 rounded-xl bg-white divide-y" style={{ borderColor: "#E1E9F2" }}>
            {a.bateria.map((b) => <div key={b.t} className="px-4 py-2.5 grid grid-cols-5 gap-3 text-sm"><span className="col-span-2 font-semibold">{b.t}</span><span className="col-span-3" style={{ color: B1 }}>{b.u}</span></div>)}
          </div>
        </div>
        <div>
          <h3 style={{ ...H, color: B1, fontSize: 22 }}>Control diario</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {a.diario.map((d) => <div key={d.t} className="rounded-lg bg-white p-3"><div style={{ ...H, color: B1, fontSize: 17 }}>{d.t}</div><div className="text-[11px] font-bold" style={{ color: RED }}>{d.c}</div><div className="text-[12.5px] mt-1">{d.d}</div></div>)}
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

export default function UCProyectoDeportivo2027() {
  useReveal();
  useFonts();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);
  const [fase, setFase] = useState(0);
  const [tercio, setTercio] = useState("recuperaciones");
  const [grupoVid, setGrupoVid] = useState("Todos");
  const [modulo, setModulo] = useState(0);
  const { meta: M, nosotros: NS, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14 } = C;
  const wy = c1.wyscout;
  const f = c4.fases[fase];

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", color: NAVY, background: "#fff" }}>
      {/* HERO */}
      <header className="relative min-h-[92vh] flex items-end overflow-hidden">
        <img src={`${IMG}/claro_arena_aerea.jpg`} alt="Claro Arena" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(20,47,92,.96) 0%, rgba(32,96,159,.85) 50%, rgba(32,96,159,.2) 100%)" }} />
        <div className="absolute left-0 right-0 bottom-0 h-2" style={{ background: RED }} />
        <div className="relative max-w-6xl mx-auto px-5 pb-20 pt-28 w-full text-white">
          <img src={ESCUDO} alt="Universidad Católica" className="h-24 md:h-32" />
          <div className="mt-8" style={{ ...H, color: B3, letterSpacing: ".24em", fontWeight: 600 }}>{M.club}</div>
          <h1 style={{ ...H, fontSize: "clamp(54px,9vw,112px)", lineHeight: .86 }} className="mt-2">Proyecto<br />Deportivo 2027</h1>
          <p className="mt-6 max-w-2xl" style={{ ...H, textTransform: "none", fontWeight: 600, fontSize: "clamp(20px,2.4vw,28px)", lineHeight: 1.15 }}>{M.lema}</p>
          <p className="mt-6 text-white/85 max-w-xl text-[15px]">{M.bajada}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#nosotros" className="px-5 py-3 rounded-full font-semibold text-sm" style={{ background: "#fff", color: B1 }}>Recorrer el proyecto</a>
            <a href="#videos" className="px-5 py-3 rounded-full font-semibold text-sm border border-white/60 text-white">Ver cómo trabajamos</a>
          </div>
        </div>
        <img src="/img/flavio/flavio-hero-pizarra.webp" alt="Flavio Robatto" className="hidden lg:block absolute right-[6%] bottom-2 h-[82%] object-contain" />
        <span className="absolute right-4 bottom-4 text-[10px] text-white/70">Foto: Beto Comunicaciones, CC BY-SA 4.0</span>
      </header>

      {/* NAV DE CAPÍTULOS */}
      <nav className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b" style={{ borderColor: "#D6E2EF" }}>
        <div className="max-w-6xl mx-auto px-3 flex items-center gap-1 overflow-x-auto py-2">
          <img src={ESCUDO} alt="" className="h-7 mr-2 shrink-0" />
          {CAPS.map(([id, n, t]) => (
            <a key={id} href={`#${id}`} className="shrink-0 px-2.5 py-1 rounded-full text-[12px] hover:bg-[#EEF4FA] whitespace-nowrap" style={{ color: B1 }}>
              <span style={{ ...H, color: B2, marginRight: 4 }}>{n}</span>{t}
            </a>
          ))}
        </div>
      </nav>

      {/* 00 NOSOTROS */}
      <Seccion id="nosotros" num="00 · Nosotros" titulo={NS.titulo} sub={NS.intro} concl={NS.concl}>
        <Kpis items={NS.kpis} />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {NS.staff.map((s) => (
            <div key={s.n} className="text-center">
              <img src={`${IMG}/staff-${{ "Flavio Robatto": "flavio-robatto", "Diego Fernández": "diego-fernandez", "Sandro Domínguez": "sandro-domingez", "Franco Cadile": "franco-cadile", "Gabriel González": "gabriel-gonzalez" }[s.n]}.jpg`} alt={s.n} className="w-full aspect-square object-cover object-top rounded-xl" style={{ background: LIGHT }} />
              <div className="mt-2" style={{ ...H, fontSize: 18 }}>{s.n}</div>
              <div className="text-xs" style={{ color: "rgba(20,33,61,.6)" }}>{s.r}</div>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl overflow-hidden" style={{ background: NAVY }}>
          <div className="grid lg:grid-cols-2">
            <div className="p-6 md:p-8 text-white">
              <div style={{ ...H, color: B3, letterSpacing: ".16em", fontSize: 13, fontWeight: 600 }}>{NS.aguilas.t}</div>
              <div className="flex items-baseline gap-3 mt-3"><span style={{ ...H, fontSize: 72, lineHeight: .85 }}>5º</span><span style={{ ...H, fontSize: 24, lineHeight: 1 }}>{NS.aguilas.cies.t}</span></div>
              <p className="text-xs text-white/60 mt-2">{NS.aguilas.cies.s}</p>
              <div className="mt-5 space-y-2">
                {NS.aguilas.cies.rank.map((r) => (
                  <div key={r.c} className="flex items-center gap-3">
                    <span className="w-40 text-[13px]" style={{ fontWeight: r.nos ? 700 : 400, color: r.nos ? B3 : "#fff" }}>{r.c}</span>
                    <div className="flex-1 h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${((r.v - 9) / 3.3) * 100}%`, background: r.nos ? B3 : "rgba(255,255,255,.35)" }} /></div>
                    <span className="w-14 text-right text-sm" style={{ ...H }}>{String(r.v).replace(".", ",")}%</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 mt-6">
                {NS.aguilas.liga.map((k) => (
                  <div key={k.l} className="rounded-lg p-3" style={{ background: "rgba(255,255,255,.07)" }}>
                    <div style={{ ...H, color: B3, fontSize: 26, lineHeight: 1 }}>{k.r}</div><div className="text-[12px] font-semibold">{k.l}</div><div className="text-[11px] text-white/60">{k.v}</div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-white/55 mt-3">{NS.aguilas.liga_fuente} {NS.aguilas.nota}</p>
            </div>
            <div className="p-4 md:p-6 flex items-center"><div className="w-full"><Video id={NS.aguilas.video} titulo="Águilas Doradas 2026-II" /></div></div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Club Bolívar 2024–2025</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              {NS.bolivar.map((b) => (
                <div key={b.t} className="rounded-xl p-4" style={{ background: LIGHT }}>
                  <div className="flex items-baseline justify-between"><span style={{ ...H, color: B1, fontSize: 30 }}>{b.t}</span><span style={{ ...H, color: RED, fontSize: 26 }}>{b.ef}</span></div>
                  <div className="text-sm mt-1">{b.pj} PJ · {b.g}G {b.e}E {b.p}P · {b.gf}-{b.gc}</div>
                  <div className="text-xs mt-2" style={{ color: "rgba(20,33,61,.7)" }}>{b.nota}</div>
                </div>
              ))}
            </div>
            <Lista className="mt-5" items={NS.logros} />
          </div>
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Cómo juegan nuestros equipos</h3>
            <div className="mt-3 space-y-3">
              {NS.sportdata.map((r) => (
                <div key={r.l} className="rounded-xl p-4 border" style={{ borderColor: "#D6E2EF" }}>
                  <div className="text-[13px]">{r.l}</div>
                  <div className="flex items-baseline gap-3 mt-1"><span style={{ ...H, color: B1, fontSize: 30 }}>{r.nos}</span><span className="text-xs" style={{ color: "rgba(20,33,61,.6)" }}>mediana {r.med} · {r.lect}</span></div>
                </div>
              ))}
            </div>
            <p className="text-xs mt-3" style={{ color: "rgba(20,33,61,.6)" }}>{NS.sportdata_fuente}</p>
            
          </div>
        </div>
      </Seccion>

      {/* CAMPEONES */}
      <section className="relative overflow-hidden" style={{ background: NAVY }}>
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <img src={`${IMG}/campeones.jpg`} alt="Cuerpo técnico campeón con Bolívar" className="w-full rounded-2xl shadow-2xl" />
          <div className="text-white">
            <div style={{ ...H, color: B3, letterSpacing: ".2em", fontWeight: 600, fontSize: 14 }}>Lo que hicimos</div>
            <h2 style={{ ...H, fontSize: "clamp(38px,5vw,62px)", lineHeight: .92 }} className="mt-2">Ya sabemos lo que es levantar una copa juntos</h2>
            <p className="mt-5 text-white/85 text-[16px] leading-relaxed">Bolívar 2024: campeón del Clausura y campeón absoluto del fútbol boliviano, con 111 goles en 49 partidos. Campeones del Torneo de Verano 2025.</p>
            <div className="mt-8 pl-5" style={{ borderLeft: `6px solid ${RED}` }}>
              <div style={{ ...H, color: B3, letterSpacing: ".2em", fontWeight: 600, fontSize: 14 }}>Lo que venimos a buscar</div>
              <p className="mt-1" style={{ ...H, textTransform: "none", fontSize: 26, fontWeight: 600, lineHeight: 1.15 }}>Con el mismo grupo de trabajo, una UC reconocible que compita por todo lo que juega.</p>
            </div>
          </div>
        </div>
      </section>
      {/* 01 DIAGNÓSTICO */}
      <Seccion id="c1" num="01 · Diagnóstico" titulo={c1.titulo} sub={c1.sub} concl={c1.concl} gris>
        <Kpis items={c1.kpis} />
        <h3 className="mt-10 mb-3" style={{ ...H, color: B1, fontSize: 24 }}>La temporada 2026 de la UC, en datos reales</h3>
        <DatosUC inicial="liga" tabs={["liga", "plantel"]} />
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Temporada 2026</h3>
            <div className="mt-3 divide-y" style={{ borderColor: "#D6E2EF" }}>
              {c1.competencias.map((r) => (
                <div key={r.c} className="py-2.5 flex gap-4"><span className="w-44 shrink-0" style={{ ...H, fontSize: 16 }}>{r.c}</span><span className="text-sm">{r.r}</span></div>
              ))}
            </div>
            <h3 className="mt-8" style={{ ...H, color: B1, fontSize: 22 }}>Goles vs. goles esperados</h3>
            <div className="mt-3"><Barra label="xG generado" v={19.2} max={20} txt="19,2" col={B2} /><Barra label="Goles" v={13} max={20} txt="13" /></div>
            <h3 className="mt-6" style={{ ...H, color: B1, fontSize: 22 }}>Tiros por origen (149)</h3>
            <div className="mt-3">{wy.origen.map((o) => <Barra key={o.l} label={o.l} v={o.tiros} max={80} txt={`${o.tiros} · ${o.goles}G`} />)}</div>
          </div>
          <div>
            <div className="flex gap-2">
              {["recuperaciones", "perdidas"].map((k) => (
                <button key={k} onClick={() => setTercio(k)} className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: tercio === k ? (k === "perdidas" ? RED : B1) : "#fff", color: tercio === k ? "#fff" : NAVY }}>
                  {k === "perdidas" ? "Dónde pierde" : "Dónde recupera"}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-xl overflow-hidden flex flex-col" style={{ height: 300, background: "#2F8A4E" }}>
              {[["rival", "Campo rival"], ["medio", "Zona media"], ["propio", "Campo propio"]].map(([k, t]) => {
                const v = wy[tercio][k], col = tercio === "perdidas" ? "226,16,27" : "54,141,215";
                return (
                  <div key={k} className="flex-1 flex items-center justify-between px-6 border-b border-white/30" style={{ background: `rgba(${col},${0.15 + v / 60})` }}>
                    <span className="text-white text-sm font-semibold">{t}</span><span className="text-white" style={{ ...H, fontSize: 34 }}>{String(v).replace(".", ",")}%</span>
                  </div>
                );
              })}
            </div>
            <h3 className="mt-8" style={{ ...H, color: B1, fontSize: 22 }}>Estructuras utilizadas</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr style={{ ...H, color: B1, fontSize: 13, letterSpacing: ".08em" }}>{["Sistema", "Uso", "Res.", "xG", "Pos.", "PPDA"].map((t) => <th key={t} className="text-left py-1.5 border-b-2" style={{ borderColor: B1 }}>{t}</th>)}</tr></thead>
                <tbody>{wy.sistemas.map((s) => <tr key={s.s} className="border-b" style={{ borderColor: "#D6E2EF" }}><td className="py-2" style={{ ...H, color: B1, fontSize: 18 }}>{s.s}</td><td>{s.uso}%</td><td>{s.res}</td><td>{s.xg}</td><td>{s.pos}</td><td>{s.ppda}</td></tr>)}</tbody>
              </table>
            </div>
            <Lista className="mt-6" items={c1.lecturas} />
          </div>
        </div>
        <figure className="mt-10">
          <img src={`${IMG}/complejo_canchas.jpg`} alt="Complejo San Carlos de Apoquindo" className="w-full h-72 object-cover rounded-xl" />
          <figcaption className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>Canchas del complejo San Carlos de Apoquindo. Foto: Edimartin12, CC BY 4.0. {c1.infra}</figcaption>
        </figure>
      </Seccion>

      {/* 02 */}
      <Seccion id="c2" num="02 · Transformación" titulo={c2.titulo} sub={c2.sub} concl={c2.concl}>
        <div className="grid md:grid-cols-2 gap-6">
          {[["Conservaríamos", c2.conservar, "#15803D", "#E8F5EC"], ["Cambiaríamos", c2.cambiar, RED, "#FDECEC"]].map(([t, items, col, bg]) => (
            <div key={t}>
              <div className="rounded-lg px-4 py-2.5" style={{ background: bg, ...H, color: col, fontSize: 22 }}>{t}</div>
              <div className="divide-y" style={{ borderColor: "#E1E9F2" }}>{items.map((x) => <div key={x.t} className="py-3"><div style={{ ...H, color: col, fontSize: 18 }}>{x.t}</div><div className="text-sm">{x.d}</div></div>)}</div>
            </div>
          ))}
        </div>
      </Seccion>
      {/* 03 */}
      <Seccion id="c3" num="03 · Identidad" titulo={c3.titulo} concl={c3.concl} gris>
        <div className="rounded-2xl p-6 md:p-8 mb-10 text-white" style={{ background: NAVY }}>
          <div style={{ ...H, color: RED, letterSpacing: ".2em", fontSize: 14 }}>{C.identidad.titulo}</div>
          <div style={{ ...H, fontSize: "clamp(28px,4vw,44px)", lineHeight: 1 }} className="mt-1">{C.identidad.idea}</div>
          <div style={{ ...H, color: B3, fontSize: 16, letterSpacing: ".12em" }} className="mt-6">Cómo la logramos</div>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-2 mt-2">
            {C.identidad.como.map((x) => (
              <a key={x.c} href={`#c${x.c.slice(0, 2).replace(/^0/, "")}`} className="rounded-lg p-3 transition hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,.08)" }}>
                <div style={{ ...H, color: B3, fontSize: 14 }}>Cap. {x.c}</div><div className="text-[13px] font-semibold leading-tight mt-0.5">{x.t}</div>
              </a>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-5 gap-8 items-center mb-10">
          <div className="md:col-span-2"><Svg src={svgRueda} /></div>
          <div className="md:col-span-3">
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Idea madre</h3>
            <p className="mt-2 text-[17px] leading-relaxed">{c3.idea_madre}</p>
            <blockquote className="mt-6 pl-5" style={{ borderLeft: `6px solid ${RED}` }}>
              <p style={{ ...H, textTransform: "none", color: B1, fontSize: 30, fontWeight: 600, lineHeight: 1.1 }}>“{c3.cita}”</p>
              <footer className="text-sm mt-2" style={{ color: "rgba(20,33,61,.6)" }}>Flavio Robatto</footer>
            </blockquote>
          </div>
          <div className="md:col-span-2 rounded-xl bg-white p-5">
            <h3 style={{ ...H, color: B1, fontSize: 20 }}>Nuestras convicciones</h3>
            <Lista className="mt-3" items={c3.frases} />
            <p className="text-sm mt-4">{c3.uc}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-10">
          {c3.pilares.map((p, i) => (
            <div key={p.t} className="rounded-xl bg-white p-4">
              <div style={{ ...H, color: B3, fontSize: 48, lineHeight: .8, fontWeight: 800 }}>{i + 1}</div>
              <div className="mt-2" style={{ ...H, fontSize: 17 }}>{p.t}</div>
              <p className="text-[13px] mt-1">{p.d}</p>
            </div>
          ))}
        </div>
      </Seccion>

      {/* 04 MODELO */}
      <Seccion id="c4" num="04 · Modelo de juego" titulo={c4.titulo} sub={c4.sub} concl={c4.concl}>
        <PizarraUC data={c4.pizarra} />
        <h3 className="mt-12" style={{ ...H, color: B1, fontSize: 22 }}>Cada fase, en video</h3>
        <div className="flex flex-wrap gap-2 mt-3">
          {c4.fases.map((x, i) => (
            <button key={x.f} onClick={() => setFase(i)} className="px-4 py-2 rounded-full text-sm font-semibold border transition" style={{ background: fase === i ? B1 : "#fff", color: fase === i ? "#fff" : B1, borderColor: B1 }}>{x.f}</button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div>
            <div style={{ ...H, fontSize: 24, color: B1 }}>{f.f}</div>
            <div className="font-semibold mt-1">{f.est}</div>
            <Lista className="mt-4" items={f.claves} />
          </div>
          <div>{f.video ? <Video key={f.video} id={f.video} titulo={f.vt || f.f} /> : <div className="rounded-xl p-6 h-full flex items-center" style={{ background: LIGHT }}><p className="text-sm">Repertorio propio de balón parado, a favor y en contra, entrenado cada semana en MD-1.</p></div>}</div>
        </div>
        <div className="mt-12">
          <h3 style={{ ...H, color: B1, fontSize: 22 }}>12 recursos para atacar defensas cerradas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
            {c4.recursos.map((r, i) => (
              <div key={r} className="rounded-lg px-3 py-2.5 text-sm flex gap-2" style={{ background: LIGHT }}><span style={{ ...H, color: B2 }}>{String(i + 1).padStart(2, "0")}</span>{r}</div>
            ))}
          </div>
        </div>
      </Seccion>
      {/* 05 */}
      <Seccion id="c5" num="05 · Plantel" titulo={c5.titulo} sub={c5.sub} concl={c5.concl} gris>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Cómo lo leemos</h3>
            <div className="mt-3 space-y-2">
              {c5.lectura.map((p) => (
                <div key={p.t} className="rounded-lg bg-white px-4 py-3 border-l-4" style={{ borderColor: B1 }}><div style={{ ...H, color: B1, fontSize: 16 }}>{p.t}</div><div className="text-sm">{p.d}</div></div>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Datos de competencia 2026</h3>
            <div className="mt-3 rounded-xl bg-white divide-y" style={{ borderColor: "#D6E2EF" }}>
              {c5.datos.map((d) => (
                <div key={d.j} className="px-4 py-2.5 flex items-center gap-3 text-sm"><span className="font-semibold w-40 shrink-0">{d.j}</span><Pill tono="l">{d.p}</Pill><span className="flex-1">{d.d}</span><span className="text-xs" style={{ color: "rgba(20,33,61,.55)" }}>{d.f}</span></div>
              ))}
            </div>
          </div>
        </div>
      </Seccion>

      {/* 06 */}
      <Seccion id="c6" num="06 · Plantel 2027" titulo={c6.titulo} sub={c6.sub} concl={c6.concl}>
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-5">
            <div><h4 style={{ ...H, color: B1, fontSize: 18 }}>Salidas oficiales ({c6.salidas.length})</h4><div className="flex flex-wrap gap-1.5 mt-2">{c6.salidas.map((s) => <Pill key={s} tono="r">{s}</Pill>)}</div></div>
            <div><h4 style={{ ...H, color: B1, fontSize: 18 }}>Llegadas</h4>{c6.llegadas.map((l) => <p key={l.j} className="text-sm mt-1"><b>{l.j}</b> · {l.d}</p>)}</div>
            <div><h4 style={{ ...H, color: B1, fontSize: 18 }}>Sin definir</h4><p className="text-sm">{c6.sin_definir.join(" · ")}</p></div>
            <div><h4 style={{ ...H, color: B1, fontSize: 18 }}>Posibles salidas</h4><p className="text-sm">{c6.posibles_salidas.join(" · ")}</p></div>
            <div><h4 style={{ ...H, color: B1, fontSize: 18 }}>Renovaciones</h4><p className="text-sm">{c6.renovaciones.join(" · ")}</p></div>
          </div>
          <div className="md:col-span-3">
            <h4 style={{ ...H, color: B1, fontSize: 18 }}>Estructura por puesto</h4>
            <div className="mt-2 divide-y" style={{ borderColor: "#D6E2EF" }}>
              {c6.estructura.map((e) => (
                <div key={e.pos} className="py-2.5 grid grid-cols-3 gap-3 text-sm"><span style={{ ...H, fontSize: 16 }}>{e.pos}</span><span>{e.n}</span><span className="font-semibold" style={{ color: B1 }}>{e.falta}</span></div>
              ))}
            </div>
          </div>
        </div>
      </Seccion>

      {/* 07 */}
      <Seccion id="c7" num="07 · Mercado" titulo={c7.titulo} sub={c7.sub} concl={c7.concl} gris>
        <div className="grid md:grid-cols-3 gap-4">
          {c7.perfiles.map((p) => (
            <div key={p.p} className="rounded-xl bg-white p-5">
              <div className="flex items-center justify-between"><span style={{ ...H, color: B1, fontSize: 22 }}>{p.p}</span><Pill tono={p.prio === "Alta" ? "r" : "l"}>{p.prio}</Pill></div>
              <p className="text-sm font-semibold mt-2">{p.func}</p>
              <Lista className="mt-3" items={p.req} />
            </div>
          ))}
        </div>
      </Seccion>

      {/* 08 */}
      <Seccion id="c8" num="08 · Estructuras" titulo={c8.titulo} sub={c8.sub} concl={c8.concl}>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div><h3 style={{ ...H, color: B1, fontSize: 22 }} className="mb-3">{c8.xi_base.nombre}</h3><CanchaXI nombres={c8.xi_base.jug} /></div>
          <div className="space-y-3">
            {c8.estructuras.map((e) => (
              <div key={e.s} className="rounded-xl border p-4" style={{ borderColor: "#D6E2EF" }}>
                <div className="flex items-center gap-3"><span style={{ ...H, color: B1, fontSize: 28 }}>{e.s}</span><Pill tono="l">{e.uso}</Pill></div>
                <p className="text-sm mt-1">{e.d}</p>
              </div>
            ))}
            <a href="#c4" className="inline-block text-sm font-semibold mt-2" style={{ color: B1 }}>Ver las estructuras en la pizarra →</a>
          </div>
        </div>
      </Seccion>

      {/* 09 */}
      <Seccion id="c9" num="09 · Metodología" titulo={c9.titulo} sub={c9.def} concl={c9.concl} gris>
        <div className="max-w-xl mx-auto mb-10"><Svg src={svgMie} /></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {c9.componentes.map((c) => (
            <div key={c.n} className="rounded-xl bg-white p-4"><div style={{ ...H, color: B3, fontSize: 40, lineHeight: .8, fontWeight: 800 }}>{c.n}</div><div className="mt-2" style={{ ...H, color: B1, fontSize: 17 }}>{c.t}</div><p className="text-[13px] mt-1">{c.d}</p></div>
          ))}
        </div>
        <div className="mt-10"><h3 style={{ ...H, color: B1, fontSize: 22 }}>Semana tipo</h3><div className="mt-4"><SemanaUC dias={c9.semana} /></div></div>
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="rounded-xl bg-white p-5"><h3 style={{ ...H, color: B1, fontSize: 22 }}>Protocolo diario en el predio</h3><Lista className="mt-3" items={c9.dia} /></div>
          <div><Video id="0bT2Wv8_Rdo" titulo="Metodología Integrada Estructural" /><div className="grid grid-cols-2 gap-2 mt-3">{c9.videos_metodo.slice(1).map((v) => <Video key={v.v} id={v.v} titulo={v.t} />)}</div></div>
        </div>
        <h3 className="mt-10" style={{ ...H, color: B1, fontSize: 22 }}>Así entrenamos: sesiones de Águilas Doradas</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">{c9.tareas.map((t) => <Video key={t.v} id={t.v} titulo={t.t} />)}</div>
      </Seccion>

      {/* CICLO DE PARTIDO */}
      <section className="py-14 bg-white"><div className="max-w-6xl mx-auto px-5"><SemanaReal sr={c9.semana_real} /></div></section>
      <Seccion id="partido" num="09 · Metodología" titulo={c9.ciclo.t} sub={c9.ciclo.sub} concl={c9.ciclo.uc}>
        <CicloPartido ciclo={c9.ciclo} Video={Video} />
      </Seccion>

      {/* 10 */}
      <Seccion id="c10" num="10 · Pretemporada" titulo={c10.titulo} sub={c10.sub} concl={c10.concl}>
        <div className="relative">
          <div className="hidden md:block absolute left-0 right-0 top-2 h-1 rounded" style={{ background: B3 }} />
          <div className="grid md:grid-cols-6 gap-4">
            {c10.hitos.map((h) => {
              const comp = /Copa|Supercopa|Liga/.test(h.t);
              return (
                <div key={h.f} className="relative md:pt-7">
                  <span className="hidden md:block absolute top-0 left-0 w-5 h-5 rounded-full" style={{ background: comp ? RED : B1 }} />
                  <div style={{ ...H, color: B1, fontSize: 18 }}>{h.f}</div><div className="text-sm font-semibold">{h.t}</div><div className="text-xs mt-0.5" style={{ color: "rgba(20,33,61,.65)" }}>{h.d}</div>
                </div>
              );
            })}
          </div>
        </div>
        <h3 className="mt-12" style={{ ...H, color: B1, fontSize: 22 }}>Enero 2027, día por día</h3>
        <p className="text-xs mt-1" style={{ color: "rgba(20,33,61,.6)" }}>{c10.nota_dias}</p>
        <div className="mt-4"><CalendarioEnero dias={c10.dias} /></div>
        <div className="mt-10 grid md:grid-cols-4 gap-3">
          {c10.bloques.map((b, i) => (
            <div key={b.b} className="rounded-xl p-4" style={{ background: `rgba(32,96,159,${0.07 + i * 0.05})` }}>
              <div style={{ ...H, color: B1, fontSize: 20 }}>{b.b}</div><div className="text-sm font-semibold mt-1">{b.obj}</div><p className="text-[13px] mt-1">{b.cont}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-3">
          {c10.claves.map((x, i) => (
            <div key={x.t} className="rounded-xl p-5 bg-white border" style={{ borderColor: "#D6E2EF", borderTop: `5px solid ${[B2, NAVY, "#F5B700", "#15803D", B1, "#7C3AED"][i]}` }}>
              <div style={{ ...H, color: B1, fontSize: 20 }}>{x.t}</div><p className="text-[13px] mt-1">{x.d}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-14" style={{ ...H, color: B1, fontSize: 26 }}>{c10.real.t}</h3>
        <p className="text-sm mt-1 mb-4" style={{ color: "rgba(20,33,61,.7)" }}>{c10.real.sub}</p>
        <PretempoReal r={c10.real} />
      </Seccion>

      {/* 11 */}
      <Seccion id="c11" num="11 · Cantera" titulo={c11.titulo} sub={c11.sub} concl={c11.concl} gris>
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <div className="rounded-b-lg bg-white px-5 py-4" style={{ borderTop: `5px solid ${RED}` }}><div style={{ ...H, color: RED, fontSize: 52, lineHeight: 1 }}>{c11.regla.min}</div><div className="text-sm font-semibold">Escenario de minutos juveniles 2027</div><div className="text-xs">{c11.regla.d}</div></div>
            <div className="mt-5"><Barra label="Sub-21 2026" v={2529} max={2529} txt="2.529'" col={B2} /><Barra label="Nac. 2007+ (2026)" v={103} max={2529} txt="103'" /><Barra label="Escenario 2027" v={1890} max={2529} txt="1.890'" col={RED} /></div>
            <h4 className="mt-5" style={{ ...H, color: B1, fontSize: 18 }}>Contexto</h4><Lista className="mt-2" items={c11.contexto} />
            <h4 className="mt-5" style={{ ...H, color: B1, fontSize: 18 }}>Elegibles hoy (nacidos desde 2007)</h4><Lista className="mt-2" items={c11.elegibles} />
          </div>
          <div className="md:col-span-3">
            <div className="grid grid-cols-2 gap-3">
              {c11.ruta.map((r, i) => (
                <div key={r.t} className="rounded-xl bg-white p-4"><div style={{ ...H, color: B3, fontSize: 40, lineHeight: .8, fontWeight: 800 }}>{i + 1}</div><div className="mt-1" style={{ ...H, color: B1, fontSize: 20 }}>{r.t}</div><p className="text-sm mt-1">{r.d}</p></div>
              ))}
            </div>
            <div className="mt-4"><SimuladorSub20 sim={c11.sim} /></div>
            <div className="rounded-xl p-5 mt-4 text-white" style={{ background: B1 }}><div style={{ ...H, color: B3, fontSize: 18 }}>OpenBase en formativas</div><p className="text-sm mt-1">{c11.openbase}</p></div>
          </div>
        </div>
        <h3 className="mt-12 mb-3" style={{ ...H, color: B1, fontSize: 24 }}>Los juveniles de la UC, partido a partido</h3>
        <DatosUC inicial="sub21" tabs={["sub21", "form"]} />
      </Seccion>
      {/* 12 */}
      <Seccion id="c12" num="12 · Cultura" titulo={c12.titulo} concl={c12.concl}>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            {c12.frases.map((t, i) => <p key={t} className={i ? "mt-3" : ""} style={{ ...H, textTransform: "none", color: i ? B2 : B1, fontSize: i ? 22 : 30, fontWeight: 600, lineHeight: 1.1 }}>“{t}”</p>)}
            <div className="mt-6 space-y-3">{c12.principios.map((p) => <div key={p.t}><div style={{ ...H, color: B1, fontSize: 18 }}>{p.t}</div><p className="text-sm">{p.d}</p></div>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {c12.herramientas.map((h) => (
              <div key={h.t}>
                {h.v ? <Video id={h.v} titulo={h.t} /> : <div className="w-full rounded-xl flex items-center justify-center text-white p-4 text-center" style={{ aspectRatio: "16/9", background: `linear-gradient(135deg, ${B1}, ${NAVY})`, ...H, fontSize: 20 }}>{h.t}</div>}
                <div className="mt-2" style={{ ...H, fontSize: 16 }}>{h.t}</div><p className="text-[13px]">{h.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Seccion>

      {/* 13 */}
      <Seccion id="c13" num="13" titulo={c13.titulo} sub={c13.area.intro} concl={c13.concl} gris>
        <AreaRendimiento a={c13.area} />
        <div className="mt-10"><RendimientoVivo /></div>
        <h3 className="mt-14" style={{ ...H, color: B1, fontSize: 26 }}>OpenBase: la plataforma del área</h3>
        <p className="text-sm mt-1 max-w-3xl" style={{ color: "rgba(20,33,61,.72)" }}>{c13.openbase_intro}</p>
        <div className="mt-5" />
        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-2 space-y-1.5">
            {c13.openbase_modulos.map((m, i) => (
              <button key={m.t} onClick={() => setModulo(i)} className="w-full text-left px-4 py-2.5 rounded-lg transition" style={{ background: modulo === i ? B1 : "#fff", color: modulo === i ? "#fff" : NAVY }}>
                <span style={{ ...H, fontSize: 17 }}>{m.t}</span>
              </button>
            ))}
          </div>
          <div className="md:col-span-3">
            <div className="rounded-xl bg-white p-6 min-h-[120px]"><div style={{ ...H, color: B1, fontSize: 26 }}>{c13.openbase_modulos[modulo].t}</div><p className="mt-2">{c13.openbase_modulos[modulo].d}</p></div>

          </div>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[["ob-lab.jpg", "Laboratorio de rendimiento", "md:col-span-2 md:row-span-2"], ["ob-videos.jpg", "Videos para el plantel, con registro de quién los vio", ""], ["ob-rivales.jpg", "Rivales para el trabajo jugador por jugador", ""]].map(([f, t, c]) => (
            <figure key={f} className={c}>
              <img src={`${IMG}/${f}`} alt={`OpenBase · ${t}`} className="w-full rounded-xl border shadow-md" style={{ borderColor: "#D6E2EF" }} loading="lazy" />
              <figcaption className="text-xs mt-1.5 font-semibold" style={{ color: B1 }}>OpenBase · {t}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <h3 style={{ ...H, color: B1, fontSize: 26 }}>{c13.departamento.t}</h3>
          <p className="text-sm" style={{ color: "rgba(20,33,61,.7)" }}>{c13.departamento.sub}</p>
          <div className="grid md:grid-cols-3 gap-3 mt-4">
            {c13.departamento.bloques.map((b, i) => (
              <div key={b.t} className="rounded-b-xl bg-white p-5" style={{ borderTop: `5px solid ${[B1, RED, NAVY][i]}` }}>
                <div style={{ ...H, color: [B1, RED, NAVY][i], fontSize: 20 }}>{b.t}</div><Lista className="mt-2" items={b.items} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid md:grid-cols-5">
          <div className="md:col-span-5 rounded-xl p-6 text-white" style={{ background: NAVY }}>
            <div style={{ ...H, color: B3, fontSize: 24 }}>{c13.whoop.t}</div>
            <p className="text-sm mt-2 text-white/85">{c13.whoop.d}</p>
            <ul className="mt-3 space-y-1.5">{c13.whoop.uso.map((u) => <li key={u} className="text-sm flex gap-2"><span style={{ color: B3 }}>●</span>{u}</li>)}</ul>
            <div className="mt-5 text-[12px] text-white/75 border-t border-white/20 pt-3">WHOOP (noche) + wellness y RPE (app) + GPS (sesión) + evaluaciones → OpenBase calcula readiness y alertas → el cuerpo técnico decide la carga de cada jugador.</div>
          </div>
        </div>
        <div className="mt-10"><Svg src={svgHub} /></div>
        <div className="mt-12">
          <h3 style={{ ...H, color: B1, fontSize: 26 }}>Cómo decidimos con los datos</h3>
          <div className="grid md:grid-cols-3 gap-3 mt-5">
            {c13.area.semaforo.map((x) => (
              <div key={x.t} className="rounded-xl p-5 text-white" style={{ background: x.c }}>
                <div style={{ ...H, fontSize: 22 }}>{x.t}</div><div className="font-semibold">{x.r}</div><p className="text-sm mt-1 text-white/90">{x.a}</p>
              </div>
            ))}
          </div>
          <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>{c13.area.semaforo_nota}</p>
          <div className="grid md:grid-cols-5 gap-6 mt-8">
            <div className="md:col-span-3 rounded-xl bg-white divide-y" style={{ borderColor: "#D6E2EF" }}>
              <div className="px-4 py-2 grid grid-cols-2 gap-3" style={{ ...H, color: B1, fontSize: 14, letterSpacing: ".08em" }}><span>Lo que muestran los datos</span><span>Lo que hacemos</span></div>
              {c13.area.decisiones.map((d) => <div key={d.e} className="px-4 py-3 grid grid-cols-2 gap-3 text-sm"><span>{d.e}</span><span className="font-semibold" style={{ color: B1 }}>{d.d}</span></div>)}
            </div>
            <div className="md:col-span-2">
              <div className="rounded-xl bg-white p-5"><div style={{ ...H, color: B1, fontSize: 18 }}>Objetivos semanales por jugador</div>
                {c13.area.objetivos.map((k) => <div key={k.k} className="flex justify-between gap-3 py-1.5 border-b text-sm" style={{ borderColor: "#E1E9F2" }}><span>{k.k}</span><b className="text-right" style={{ color: B1 }}>{k.o}</b></div>)}</div>
              <div className="rounded-xl bg-white p-5 mt-3"><div style={{ ...H, color: RED, fontSize: 18 }}>Prevención de lesiones</div><Lista className="mt-2" items={c13.area.prevencion} /></div>
            </div>
          </div>
        </div>
        <div className="mt-10 rounded-xl p-6 border-l-8 bg-white" style={{ borderColor: RED }}>
          <div style={{ ...H, color: B1, fontSize: 22 }}>{c13.propuesta_club.t}</div>
          <Lista className="mt-3" items={c13.propuesta_club.items} />
        </div>
        <h3 className="mt-12" style={{ ...H, color: B1, fontSize: 22 }}>Cómo decidimos la carga de cada jugador, cada día</h3>
        <div className="mt-4"><FlujoRendimiento /></div>
        <div className="mt-12">
          <div>
            <h3 style={{ ...H, color: B1, fontSize: 22 }}>Indicadores de rendimiento</h3>
            <div className="mt-3 rounded-xl bg-white divide-y" style={{ borderColor: "#D6E2EF" }}>
              {c13.indicadores.map((i) => (
                <div key={i.k} className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center text-sm">
                  <span className="col-span-2"><Pill tono={i.area === "Juego" ? undefined : "l"}>{i.area}</Pill></span>
                  <span className="col-span-4 font-semibold">{i.k}</span><span className="col-span-3 text-xs">{i.base}</span>
                  <span className="col-span-1 text-center" style={{ ...H, color: B1, fontSize: 20 }}>{i.dir}</span><span className="col-span-2 text-xs">{i.obj}</span>
                </div>
              ))}
            </div>
            <p className="text-xs mt-2" style={{ color: "rgba(20,33,61,.6)" }}>Los valores numéricos de cada objetivo se definen tras la evaluación de pretemporada.</p>
          </div>
        </div>
      </Seccion>

      {/* 14 */}
      <Seccion id="c14" num="14 · Intervención" titulo={c14.titulo} concl={c14.concl}>
        <div className="mb-10"><Svg src={svgRuta} /></div>
        <div className="grid md:grid-cols-4 gap-4 mt-8">{c14.objetivos.map((o) => <div key={o.t}><Pill>{o.t}</Pill><p className="text-sm mt-2">{o.d}</p></div>)}</div>
        <blockquote className="mt-10 pl-5" style={{ borderLeft: `6px solid ${RED}` }}><p style={{ ...H, textTransform: "none", color: B1, fontSize: 30, fontWeight: 600, lineHeight: 1.12 }}>{c14.cierre}</p></blockquote>
      </Seccion>

      {/* VIDEOS */}
      <Seccion id="videos" num="Anexo" titulo="Cómo trabajamos, en video" gris>
        <div className="flex flex-wrap gap-2">
          {["Todos", "Águilas Doradas", "Metodología"].map((g) => (
            <button key={g} onClick={() => setGrupoVid(g)} className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: grupoVid === g ? B1 : "#fff", color: grupoVid === g ? "#fff" : B1 }}>{g}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {C.videos.filter((v) => grupoVid === "Todos" || v.g === grupoVid).map((v) => <Video key={v.v} id={v.v} titulo={v.t} />)}
        </div>
      </Seccion>

      <footer className="py-10 text-center text-white" style={{ background: B1 }}>
        <img src={ESCUDO} alt="" className="h-14 mx-auto" />
        <div className="mt-3" style={{ ...H, fontSize: 20, letterSpacing: ".1em" }}>Cuerpo Técnico Flavio Robatto</div>
        <div className="text-xs text-white/70 mt-1">Proyecto Deportivo Universidad Católica 2027 · {M.fecha}</div>
      </footer>
    </div>
  );
}
