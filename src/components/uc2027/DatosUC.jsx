import { useMemo, useState } from "react";
import D from "../../data/ucDatos2026.json";

/* Explorador de datos reales de la UC 2026: Liga partido a partido, plantel, minutos Sub-21 y formativas. */
const B1 = "#20609F", B2 = "#368DD7", B3 = "#A3D2FF", RED = "#E2101B", NAVY = "#14213D", LIGHT = "#EEF4FA";
const H = { fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase", fontWeight: 700 };
const RES = { G: { c: B1, t: "Ganó" }, E: { c: "#94A3B8", t: "Empató" }, P: { c: RED, t: "Perdió" } };
const res = (a, b) => (a > b ? "G" : a === b ? "E" : "P");

function Chips({ value, set, options }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([v, t]) => (
        <button key={v} onClick={() => set(v)} className="px-3 py-1 rounded-full text-[12px] font-semibold transition"
          style={{ background: value === v ? B1 : "#fff", color: value === v ? "#fff" : B1, border: `1px solid ${value === v ? B1 : "#C9D9EA"}` }}>{t}</button>
      ))}
    </div>
  );
}
const Stat = ({ v, l, c = B1 }) => (
  <div className="rounded-lg px-3 py-2.5 bg-white" style={{ borderTop: `4px solid ${c}` }}>
    <div style={{ ...H, color: c, fontSize: 30, lineHeight: 1 }}>{v}</div>
    <div className="text-[11px] font-semibold mt-0.5" style={{ color: "rgba(20,33,61,.7)" }}>{l}</div>
  </div>
);

/* ---------- 1 · Liga partido a partido ---------- */
function Liga() {
  const [loc, setLoc] = useState("T");
  const [sel, setSel] = useState(29);
  const rows = D.liga.map((r) => ({ f: r[0], fecha: r[1], lv: r[2], rival: r[3], gf: r[4], gc: r[5], est: r[6], r: res(r[4], r[5]) }));
  const vis = rows.filter((x) => loc === "T" || x.lv === loc);
  const pts = (m) => m.reduce((a, x) => a + (x.r === "G" ? 3 : x.r === "E" ? 1 : 0), 0);
  let acc = 0; const curva = rows.map((x) => (acc += x.r === "G" ? 3 : x.r === "E" ? 1 : 0));
  const W = 600, Hh = 150, max = 60;
  const px = (i) => 20 + (i * (W - 40)) / 29, py = (v) => Hh - 18 - (v / max) * (Hh - 34);
  const m = rows[sel];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Chips value={loc} set={setLoc} options={[["T", "Los 30 partidos"], ["L", "De local"], ["V", "De visitante"]]} />
        <div className="text-[12px]" style={{ color: "rgba(20,33,61,.6)" }}>Tocá un partido para ver el detalle</div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
        <Stat v={vis.length} l="Partidos" />
        <Stat v={pts(vis)} l="Puntos" />
        <Stat v={`${Math.round((100 * pts(vis)) / (3 * vis.length || 1))}%`} l="Efectividad" c={B2} />
        <Stat v={`${vis.reduce((a, x) => a + x.gf, 0)}–${vis.reduce((a, x) => a + x.gc, 0)}`} l="Goles a favor y en contra" c={NAVY} />
      </div>
      {[[0, 15, "Primera rueda"], [15, 30, "Segunda rueda"]].map(([a, b, t]) => (
        <div key={t} className="mt-5">
          <div style={{ ...H, fontSize: 13, color: B2, letterSpacing: ".14em" }}>{t}</div>
          <div className="grid grid-cols-5 md:grid-cols-15 gap-1.5 mt-1.5" style={{ gridTemplateColumns: "repeat(15,minmax(0,1fr))" }}>
            {rows.slice(a, b).map((x, k) => {
              const i = a + k, on = loc === "T" || x.lv === loc;
              return (
                <button key={i} onClick={() => setSel(i)} title={`F${x.f} · ${x.rival}`}
                  className="rounded-md aspect-square flex flex-col items-center justify-center text-white transition"
                  style={{ background: RES[x.r].c, opacity: on ? 1 : 0.18, outline: sel === i ? `3px solid ${NAVY}` : "none", outlineOffset: 2 }}>
                  <span style={{ ...H, fontSize: 15, lineHeight: 1 }}>{x.gf}-{x.gc}</span>
                  <span className="text-[9px] font-semibold opacity-85">{x.lv === "L" ? "LOC" : "VIS"}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="grid md:grid-cols-5 gap-4 mt-5 items-stretch">
        <div className="md:col-span-2 rounded-xl p-5 text-white" style={{ background: RES[m.r].c === "#94A3B8" ? NAVY : RES[m.r].c }}>
          <div style={{ ...H, fontSize: 13, letterSpacing: ".16em", opacity: .85 }}>Fecha {m.f} · {m.fecha} · {m.lv === "L" ? "Local" : "Visitante"}</div>
          <div style={{ ...H, fontSize: 34, lineHeight: 1 }} className="mt-2">UC {m.gf} – {m.gc} {m.rival}</div>
          <div className="text-[13px] mt-2 opacity-90">{m.est}</div>
          <div className="mt-3 inline-block px-3 py-1 rounded-full text-[12px] font-bold bg-white/20">{RES[m.r].t} · {curva[sel]} puntos acumulados</div>
        </div>
        <div className="md:col-span-3 rounded-xl p-3 bg-white border" style={{ borderColor: "#D6E2EF" }}>
          <div style={{ ...H, fontSize: 13, color: B2, letterSpacing: ".14em" }} className="px-1">Puntos acumulados</div>
          <svg viewBox={`0 0 ${W} ${Hh}`} className="w-full h-auto">
            {[0, 20, 40, 60].map((v) => <g key={v}><line x1="20" x2={W - 20} y1={py(v)} y2={py(v)} stroke="#E1E9F2" /><text x="2" y={py(v) + 4} fontSize="10" fill="#64748B">{v}</text></g>)}
            <line x1={px(14.5)} x2={px(14.5)} y1="10" y2={Hh - 18} stroke="#C9D9EA" strokeDasharray="4 4" />
            <polyline fill="none" stroke={B1} strokeWidth="2.5" points={curva.map((v, i) => `${px(i)},${py(v)}`).join(" ")} />
            {curva.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r={sel === i ? 6 : 3.5} fill={RES[rows[i].r].c} stroke="#fff" strokeWidth="1.5" onClick={() => setSel(i)} style={{ cursor: "pointer" }} />)}
            <text x={px(0)} y={Hh - 3} fontSize="10" fill="#64748B">F1</text><text x={px(29) - 14} y={Hh - 3} fontSize="10" fill="#64748B">F30</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2 · Plantel ---------- */
const EST = { A: ["Sigue", B1], B: ["Sale", RED], P: ["Sin definir", "#D97706"], M: ["Juvenil", B2] };
function Plantel() {
  const [met, setMet] = useState("goles");
  const [lin, setLin] = useState("T");
  const IDX = { goles: 9, remates: 7, pases: 5 };
  const NOM = { goles: "Goles", remates: "Remates", pases: "Pases" };
  const rows = D.roster.map((r) => ({ dor: r[0], n: r[1], lin: r[2], est: r[4], pases: r[5], ok: r[6], remates: r[7], arco: r[8], goles: r[9] }))
    .filter((x) => (lin === "T" || x.lin === lin) && (x[met] || 0) > 0)
    .sort((a, b) => (b[met] || 0) - (a[met] || 0)).slice(0, 14);
  const max = Math.max(...rows.map((x) => x[met] || 0), 1);
  return (
    <div>
      <div className="flex flex-wrap gap-3 justify-between">
        <Chips value={met} set={setMet} options={[["goles", "Goles"], ["remates", "Remates"], ["pases", "Pases"]]} />
        <Chips value={lin} set={setLin} options={[["T", "Todos"], ["ARQ", "Arqueros"], ["DEF", "Defensas"], ["VOL", "Volantes"], ["DEL", "Delanteros"]]} />
      </div>
      <div className="mt-5 space-y-1.5">
        {rows.map((x) => (
          <div key={x.n} className="grid items-center gap-3" style={{ gridTemplateColumns: "minmax(130px,190px) 1fr 74px" }}>
            <div className="text-[13px] font-semibold truncate"><span style={{ ...H, color: B2, marginRight: 6 }}>{x.dor !== "-" ? x.dor : ""}</span>{x.n}</div>
            <div className="h-6 rounded-md relative" style={{ background: LIGHT }}>
              <div className="h-full rounded-md flex items-center justify-end pr-2 text-white text-[12px] font-bold" style={{ width: `${Math.max(8, (100 * x[met]) / max)}%`, background: met === "goles" ? RED : B1 }}>{x[met].toLocaleString("es-AR")}</div>
            </div>
            <span className="text-[11px] text-center rounded-full py-0.5 font-semibold text-white" style={{ background: EST[x.est][1] }}>{EST[x.est][0]}</span>
          </div>
        ))}
      </div>
      <p className="text-[12px] mt-3" style={{ color: "rgba(20,33,61,.6)" }}>{NOM[met]} en la Liga 2026. Estado del jugador al 17 de diciembre.</p>
    </div>
  );
}

/* ---------- 3 · Minutos Sub-21 ---------- */
function Sub21() {
  const [gen, setGen] = useState("T");
  const yr = (f) => +f.slice(-4);
  const rows = D.mins.filter((r) => gen === "T" || (gen === "N" ? yr(r[1]) >= 2007 : yr(r[1]) < 2007)).sort((a, b) => b[3] - a[3]);
  const cell = (v) => v === null ? { bg: "#F1F5F9", t: "" } : v === "B" ? { bg: "#fff", t: "B", br: "#C9D9EA" } : v >= 60 ? { bg: B1, t: "" } : { bg: B3, t: "" };
  const rk = D.ranking, mx = rk[0][1];
  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3">
        <Chips value={gen} set={setGen} options={[["T", "Todos"], ["N", "Nacidos desde 2007"], ["V", "2005 y 2006"]]} />
        <div className="mt-4 overflow-x-auto">
          <div style={{ minWidth: 560 }}>
            {rows.map((r) => (
              <div key={r[0]} className="grid items-center gap-2 py-1 border-b" style={{ gridTemplateColumns: "150px 1fr 54px", borderColor: "#E1E9F2" }}>
                <div className="text-[12px] font-semibold truncate">{r[0]} <span style={{ color: "#94A3B8", fontWeight: 500 }}>{yr(r[1])}</span></div>
                <div className="flex gap-[2px]">{r[2].map((v, i) => { const c = cell(v); return <div key={i} title={`F${i + 1}: ${v ?? "no citado"}`} className="flex-1 h-4 rounded-[2px] text-[8px] leading-4 text-center" style={{ background: c.bg, border: c.br ? `1px solid ${c.br}` : "none", color: "#94A3B8" }}>{c.t}</div>; })}</div>
                <div style={{ ...H, color: B1, fontSize: 17, textAlign: "right" }}>{r[3]}'</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px] mt-2" style={{ color: "rgba(20,33,61,.7)" }}>
          <span><i className="inline-block w-3 h-3 rounded-sm align-middle mr-1" style={{ background: B1 }} />60' o más</span>
          <span><i className="inline-block w-3 h-3 rounded-sm align-middle mr-1" style={{ background: B3 }} />1 a 59'</span>
          <span><i className="inline-block w-3 h-3 rounded-sm align-middle mr-1 border" style={{ borderColor: "#C9D9EA" }} />Banco sin ingresar</span>
          <span><i className="inline-block w-3 h-3 rounded-sm align-middle mr-1" style={{ background: "#F1F5F9" }} />No citado</span>
        </div>
      </div>
      <div className="lg:col-span-2 rounded-xl p-4 bg-white border" style={{ borderColor: "#D6E2EF" }}>
        <div style={{ ...H, fontSize: 15, color: B1 }}>Minutos Sub-21 por club · Liga 2026</div>
        <div className="mt-3 space-y-1 relative">
          {rk.map(([c, v]) => {
            const uc = c === "Universidad Católica";
            return (
              <div key={c} className="grid items-center gap-2" style={{ gridTemplateColumns: "118px 1fr 42px" }}>
                <div className="text-[11px] truncate" style={{ fontWeight: uc ? 800 : 500, color: uc ? RED : NAVY }}>{c}</div>
                <div className="h-3 rounded-sm relative" style={{ background: LIGHT }}>
                  <div className="h-full rounded-sm" style={{ width: `${(100 * v) / mx}%`, background: uc ? RED : B3 }} />
                  <div className="absolute top-[-3px] bottom-[-3px] w-[2px]" style={{ left: `${(100 * 1890) / mx}%`, background: NAVY }} />
                </div>
                <div className="text-[11px] text-right font-semibold">{v.toLocaleString("es-AR")}</div>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] mt-2" style={{ color: "rgba(20,33,61,.65)" }}>La línea marca el mínimo anual de 1.890 minutos.</p>
      </div>
    </div>
  );
}

/* ---------- 4 · Formativas ---------- */
function Formativas() {
  const [serie, setSerie] = useState("20");
  const [sel, setSel] = useState(null);
  const series = ["20", "18", "16", "15"];
  const resumen = useMemo(() => Object.fromEntries(series.map((s) => {
    const m = D.form.filter((r) => r[0] === s);
    return [s, { pj: m.length, g: m.filter((r) => r[6] > r[7]).length, e: m.filter((r) => r[6] === r[7]).length, p: m.filter((r) => r[6] < r[7]).length, gf: m.reduce((a, r) => a + r[6], 0), gc: m.reduce((a, r) => a + r[7], 0) }];
  })), []);
  const lista = D.form.filter((r) => r[0] === serie);
  const fase = (f) => (f === "CF" ? "Cuartos" : f === "SF" ? "Semifinal" : f === "Final" ? "Final" : f);
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {series.map((s) => {
          const r = resumen[s], on = s === serie;
          return (
            <button key={s} onClick={() => { setSerie(s); setSel(null); }} className="rounded-xl p-4 text-left transition" style={{ background: on ? B1 : "#fff", color: on ? "#fff" : NAVY, border: `1px solid ${on ? B1 : "#D6E2EF"}` }}>
              <div style={{ ...H, fontSize: 26, lineHeight: 1 }}>Sub-{s}</div>
              <div className="flex h-2.5 rounded-full overflow-hidden mt-2">
                <div style={{ flex: r.g, background: on ? "#fff" : B1 }} /><div style={{ flex: r.e, background: on ? B3 : "#94A3B8" }} /><div style={{ flex: r.p, background: RED }} />
              </div>
              <div className="text-[12px] mt-2 font-semibold">{r.pj} PJ · {r.g}G {r.e}E {r.p}P · {r.gf}-{r.gc}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid gap-1" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(46px,1fr))" }}>
        {lista.map((r, i) => {
          const x = res(r[6], r[7]);
          return <button key={i} onClick={() => setSel(r)} title={`${r[1]} ${r[2]} · ${r[5]}`} className="rounded-md py-1.5 text-white text-center" style={{ background: RES[x].c, outline: sel === r ? `3px solid ${NAVY}` : "none", outlineOffset: 2 }}>
            <div style={{ ...H, fontSize: 14, lineHeight: 1 }}>{r[6]}-{r[7]}</div><div className="text-[9px] opacity-85">{r[1].slice(0, 3)} {r[2].startsWith("F") ? r[2] : fase(r[2]).slice(0, 4)}</div>
          </button>;
        })}
      </div>
      {sel && (
        <div className="mt-4 rounded-xl p-4 bg-white border flex flex-wrap gap-x-6 gap-y-1 items-baseline" style={{ borderColor: "#D6E2EF" }}>
          <span style={{ ...H, fontSize: 22, color: B1 }}>Sub-{sel[0]} {sel[6]} – {sel[7]} {sel[5]}</span>
          <span className="text-[13px]">{sel[1]} · {sel[2].startsWith("F") ? `Fecha ${+sel[2].slice(1)}` : fase(sel[2])} · {sel[3]} · {sel[4] === "L" ? "Local" : "Visitante"}</span>
          <span className="text-[13px]" style={{ color: "rgba(20,33,61,.6)" }}>{sel[8]}</span>
        </div>
      )}
    </div>
  );
}

const TABS = [["liga", "Liga 2026, partido a partido", Liga], ["plantel", "El plantel en números", Plantel], ["sub21", "Minutos Sub-21", Sub21], ["form", "Formativas: 136 partidos", Formativas]];
export default function DatosUC({ inicial = "liga", tabs }) {
  const lista = TABS.filter(([k]) => !tabs || tabs.includes(k));
  const [tab, setTab] = useState(inicial);
  const Comp = TABS.find(([k]) => k === tab)[2];
  return (
    <div className="rounded-2xl p-4 md:p-6" style={{ background: LIGHT, border: "1px solid #D6E2EF" }}>
      <div className="flex flex-wrap gap-2 mb-5">
        {lista.map(([k, t]) => (
          <button key={k} onClick={() => setTab(k)} className="px-4 py-2 rounded-lg" style={{ ...H, fontSize: 15, letterSpacing: ".04em", background: tab === k ? NAVY : "#fff", color: tab === k ? "#fff" : NAVY }}>{t}</button>
        ))}
      </div>
      <Comp />
    </div>
  );
}
