import { useLayoutEffect } from "react";
import { principiosJuego, semanaTipo, definicionModelo } from "../data/modelo.js";

const ESCUDO = "/img/clubs/universidad-catolica.svg";

/* ─────────────────────────── Datos objetivos UC ───────────────────────────
   Fuente: informe de equipo (últimos 10 partidos oficiales, 24 sep – 15 dic 2026,
   Liga de Primera y Copa Chile) y tabla oficial de minutos Sub-21 2026. */
const RESULTADOS = [
  { r: "D", s: "1-3", rival: "Everton", c: "Copa Chile" },
  { r: "V", s: "3-0", rival: "U. de Concepción", c: "Liga" },
  { r: "V", s: "2-1", rival: "Huachipato", c: "Liga" },
  { r: "D", s: "0-3", rival: "Colo-Colo", c: "Liga" },
  { r: "V", s: "3-0", rival: "D. Limache", c: "Liga" },
  { r: "V", s: "1-0", rival: "U. de Chile", c: "Liga" },
  { r: "E", s: "1-1", rival: "Audax Italiano", c: "Liga" },
  { r: "D", s: "1-3", rival: "U. La Calera", c: "Liga" },
  { r: "E", s: "0-0", rival: "U. La Calera", c: "Copa Chile" },
  { r: "E", s: "1-1", rival: "U. La Calera", c: "Copa Chile" },
];

const TIROS_TRAMO = [
  ["1-15'", 14], ["16-30'", 17], ["31-45'", 22], ["46-60'", 25], ["61-75'", 33], ["76-90'", 38],
];

const GOLEADORES = [
  ["F. Zampedri", 5], ["Martín Gómez", 3], ["C. Montes", 2], ["J. Giani", 2], ["T. Asta-Buruaga", 1],
];

const SISTEMAS_UC = [
  { s: "4-1-4-1", uso: 35, gf: 9, gc: 2, xgf: 8.12, xgc: 2.88, pos: "51%", ppda: "10,9" },
  { s: "4-3-3", uso: 30, gf: 2, gc: 4, xgf: 4.54, xgc: 2.89, pos: "57%", ppda: "8,7" },
  { s: "4-4-2", uso: 13, gf: 1, gc: 2, xgf: 1.73, xgc: 1.68, pos: "42%", ppda: "14,9" },
];

const MINUTOS_SUB21 = [
  { n: "S. Arancibia", y: 2006, m: 972 },
  { n: "D. Corral", y: 2005, m: 867 },
  { n: "J. F. Rossel", y: 2005, m: 416 },
  { n: "N. L'Huillier", y: 2005, m: 385 },
  { n: "F. Daza", y: 2008, m: 73 },
  { n: "V. Cárcamo", y: 2005, m: 73 },
  { n: "M. Contreras", y: 2008, m: 30 },
  { n: "I. Pérez", y: 2006, m: 5 },
  { n: "J. I. Salas", y: 2008, m: 0 },
  { n: "A. Pérez", y: 2009, m: 0 },
];

const CIES = [
  { club: "Universidad de Chile", pct: 12.09 },
  { club: "River Plate", pct: 11.45 },
  { club: "Colo-Colo", pct: 11.37 },
  { club: "Cruzeiro", pct: 11.2 },
  { club: "Águilas Doradas", pct: 11.12, us: true },
];

/* ─────────────────────────── Piezas visuales ─────────────────────────── */
function Eyebrow({ children, tone = "gold" }) {
  const t = {
    gold: "bg-gold-500/10 border-gold-500/20 text-gold-500",
    blue: "bg-sky-500/10 border-sky-500/25 text-sky-300",
    green: "bg-green-500/10 border-green-500/20 text-green-400",
  }[tone];
  return (
    <div className={`inline-block px-4 py-2 rounded-full border text-xs uppercase tracking-[0.2em] font-semibold mb-6 ${t}`}>{children}</div>
  );
}

function SectionTitle({ eyebrow, tone, children, sub }) {
  return (
    <div className="text-center mb-14 md:mb-16" data-animate>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-bone mb-6 leading-tight tracking-tightest">{children}</h2>
      {sub && <p className="text-bone/60 text-base md:text-lg max-w-3xl mx-auto">{sub}</p>}
    </div>
  );
}

function ChartCard({ title, note, children, className = "" }) {
  return (
    <div className={`card-dark ${className}`} data-animate>
      <h4 className="font-display text-xl md:text-2xl font-bold text-bone tracking-tighter mb-1">{title}</h4>
      {note && <p className="text-bone/45 text-xs mb-6">{note}</p>}
      {children}
    </div>
  );
}

function HBars({ rows, max, color = "bg-sky-400", fmt = (v) => v, hl }) {
  return (
    <div className="space-y-3">
      {rows.map(([label, v, isHl]) => {
        const on = hl ? isHl : false;
        return (
          <div key={label} className="grid grid-cols-[7.5rem_1fr_3.5rem] sm:grid-cols-[9.5rem_1fr_4rem] items-center gap-3">
            <span className={`text-sm truncate ${on ? "text-gold-500 font-semibold" : "text-bone/75"}`}>{label}</span>
            <div className="h-3 rounded-full bg-bone/5 overflow-hidden">
              <div className={`h-full rounded-full ${on ? "bg-gold-500" : color}`} style={{ width: `${Math.max((v / max) * 100, v > 0 ? 1.5 : 0)}%` }} />
            </div>
            <span className={`font-display font-bold text-right whitespace-nowrap leading-none ${on ? "text-gold-500" : "text-bone"}`}>{fmt(v)}</span>
          </div>
        );
      })}
    </div>
  );
}

/* Cancha vertical dividida en tercios (arriba = arco rival) */
function Tercios({ values, tone }) {
  const base = tone === "blue" ? "56,140,230" : "212,162,76";
  const labels = ["Tercio rival", "Zona media", "Tercio propio"];
  return (
    <div className="relative aspect-[3/4] max-w-[260px] mx-auto rounded-2xl border border-bone/15 overflow-hidden bg-emerald-950/30">
      {values.map((v, i) => (
        <div
          key={labels[i]}
          className="relative h-1/3 flex flex-col items-center justify-center border-b border-bone/15 last:border-b-0"
          style={{ background: `rgba(${base},${0.12 + (v / 50) * 0.7})` }}
        >
          <div className="font-display text-3xl md:text-4xl font-black text-bone leading-none whitespace-nowrap">{String(v).replace(".", ",")}%</div>
          <div className="text-bone/60 text-[11px] uppercase tracking-[0.18em] mt-1">{labels[i]}</div>
        </div>
      ))}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 border-b border-x border-bone/25 rounded-b" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-6 border-t border-x border-bone/25 rounded-t" />
    </div>
  );
}

function Pitch({ src, code, nombre, formacion, texto }) {
  return (
    <div className="card-dark p-5 md:p-6 border-t-4 border-gold-500/60" data-animate>
      <div className="rounded-xl overflow-hidden bg-ink-900 mb-5 aspect-[4/5] flex items-center justify-center">
        <img src={src} alt={`${nombre} ${formacion}`} className="w-full h-full object-contain" />
      </div>
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <span className="text-gold-500 text-xs uppercase tracking-[0.2em] font-bold">{code} · {nombre}</span>
        <span className="font-display text-2xl font-black text-bone whitespace-nowrap leading-none">{formacion}</span>
      </div>
      <p className="text-bone/65 text-sm">{texto}</p>
    </div>
  );
}

export default function UniversidadCatolicaProyecto() {
  useLayoutEffect(() => {
    const page = document.querySelector(".uc-page");
    const els = document.querySelectorAll("[data-animate], [data-animate-strong], [data-heat]");

    const winH = window.innerHeight || document.documentElement.clientHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < winH && r.bottom > 0) el.classList.add("in-view");
    });

    if (page) page.classList.add("anim-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const safeguard = setTimeout(() => {
      els.forEach((el) => el.classList.add("in-view"));
    }, 1200);

    return () => {
      io.disconnect();
      clearTimeout(safeguard);
    };
  }, []);

  const maxTramo = Math.max(...TIROS_TRAMO.map(([, v]) => v));
  const maxCies = 12.6;

  return (
    <>
      <style>{`
        @keyframes ucFadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ucFadeIn { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ucScaleIn { from { opacity: 0; transform: scale(0.6); } to { opacity: var(--target-opacity, 0.7); transform: scale(1); } }
        .uc-page.anim-ready [data-animate]:not(.in-view) { opacity: 0; }
        .uc-page [data-animate].in-view { animation: ucFadeUp 0.7s ease-out forwards; }
        .uc-page.anim-ready [data-animate-strong]:not(.in-view) { opacity: 0; }
        .uc-page [data-animate-strong].in-view { animation: ucFadeIn 0.8s ease-out forwards; }
        .uc-page.anim-ready [data-heat]:not(.in-view) { opacity: 0; transform: scale(0.6); }
        .uc-page [data-heat].in-view { animation: ucScaleIn 0.9s ease-out forwards; }
        @media (prefers-reduced-motion: reduce) {
          .uc-page [data-animate],
          .uc-page [data-animate-strong],
          .uc-page [data-heat] { opacity: 1 !important; transform: none !important; animation: none !important; }
        }
      `}</style>

      <div className="uc-page bg-ink-950">

        {/* ═════════════ HERO ═════════════ */}
        <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-sky-950/25 to-ink-950" />
          <img src={ESCUDO} alt="" aria-hidden="true" className="absolute right-[-6%] top-1/2 -translate-y-1/2 h-[120%] opacity-[0.04] pointer-events-none select-none" />
          <div className="container-x relative z-10">
            <div className="text-center mb-14" data-animate-strong>
              <div className="flex items-center justify-center gap-6 md:gap-8 mb-10">
                <img src={ESCUDO} alt="Club Deportivo Universidad Católica" className="h-28 md:h-36 w-auto object-contain drop-shadow-[0_0_30px_rgba(56,140,230,0.35)]" />
                <div className="h-20 w-px bg-bone/20" />
                <div className="text-left">
                  <div className="text-bone/50 text-[11px] uppercase tracking-[0.25em] mb-1">Cuerpo técnico</div>
                  <div className="font-display text-2xl md:text-3xl font-black text-bone tracking-tighter leading-none">Flavio Robatto</div>
                </div>
              </div>
              <Eyebrow>Propuesta de trabajo · Temporada 2027</Eyebrow>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-bone tracking-tightest mb-6 leading-[0.92]">
                Proyecto Universidad Católica
              </h1>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-bone/90 tracking-tighter leading-tight max-w-4xl mx-auto">
                Una propuesta para construir una identidad, un estilo y un modelo
                <span className="italic text-gold-500"> en el que la gente de la UC se reconozca.</span>
              </p>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3" data-animate>
              {[
                { l: "Modelo", v: "Juego de posición", s: "La pelota ordena" },
                { l: "Método", v: "Integrado Estructural", s: "Táctica + físico, a diario" },
                { l: "Cantera", v: "Primera opción", s: "Ruta Sub-20 → Primera" },
                { l: "Decisiones", v: "Con datos", s: "GPS · KPIs · análisis" },
              ].map((k) => (
                <div key={k.l} className="p-5 rounded-2xl bg-ink-900/70 border border-gold-500/20 text-center">
                  <div className="text-gold-500 text-[11px] uppercase tracking-[0.2em] font-bold mb-2">{k.l}</div>
                  <div className="font-display text-lg md:text-xl font-black text-bone leading-tight tracking-tighter">{k.v}</div>
                  <div className="text-bone/50 text-xs mt-1">{k.s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════ NUESTRA IDEA ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-gold-900/10 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Nuestra idea" sub={definicionModelo}>
              Una idea,<br /><span className="italic text-gold-500">en cualquier contexto.</span>
            </SectionTitle>

            <div className="max-w-4xl mx-auto mb-14 text-center" data-animate>
              <p className="text-bone/75 text-base md:text-lg leading-relaxed">
                Ser protagonistas a través del balón, con una identidad reconocible que no depende del rival ni del escenario. Trabajamos desde los principios del juego de posición: ocupar bien los espacios, juntarnos a través del pase, generar superioridades y usar la amplitud para llegar con ventaja. <strong className="text-bone">La posesión es el medio: nos permite controlar el partido, desgastar al rival y crear situaciones de gol.</strong>
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { n: "01", t: "La pelota ordena", d: "La posesión intencionada organiza al equipo: con la pelota decidimos dónde y cómo jugar." },
                { n: "02", t: "Dibujo equilibrado", d: "Una estructura que ataca y, al mismo tiempo, se prepara para defender." },
                { n: "03", t: "Viajar juntos + cinco segundos", d: "Distancias cortas entre líneas y, tras la pérdida, cinco segundos para recuperar." },
              ].map((p) => (
                <div key={p.n} className="card-dark border-t-4 border-gold-500 relative overflow-hidden" data-animate>
                  <div className="absolute -right-2 -top-4 font-display text-[120px] font-black text-gold-500/10 leading-none select-none">{p.n}</div>
                  <div className="relative">
                    <div className="font-display text-gold-500 text-sm font-bold tracking-[0.2em] mb-3">{p.n}</div>
                    <h3 className="font-display text-2xl md:text-3xl font-black text-bone tracking-tighter mb-3 leading-tight">{p.t}</h3>
                    <p className="text-bone/70 text-sm leading-relaxed">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════ CÓMO JUGAMOS ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-ink-900/40 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Cómo jugamos" sub="El juego de posición consiste en obtener ventajas a partir de un ordenamiento estructural. Un correcto ordenamiento permite progresar en el juego.">
              Tres estructuras,<br /><span className="italic text-gold-500">una misma idea.</span>
            </SectionTitle>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
              <Pitch src="/img/modelo/sb-1433.png" code="SB" nombre="Sistema base" formacion="1-4-3-3" texto="Dibujo equilibrado: amplitud máxima, interiores entre líneas y un pivote que sostiene." />
              <Pitch src="/img/modelo/ip-12323.png" code="IP" nombre="Inicio y progresión" formacion="1-2-3-2-3" texto="Salida desde atrás con el portero para generar superioridad y superar la primera presión." />
              <Pitch src="/img/modelo/fd-14141.png" code="FD" nombre="Fase defensiva" formacion="1-4-1-4-1" texto="Bloque compacto, achique hacia adelante y presión coordinada tras pérdida." />
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {[
                { t: "Con la pelota", tone: "gold", items: principiosJuego.ofensivos },
                { t: "Sin la pelota", tone: "green", items: principiosJuego.defensivos },
              ].map((g) => (
                <div key={g.t} className={`card-dark border-l-4 ${g.tone === "gold" ? "border-gold-500" : "border-green-500"}`} data-animate>
                  <h3 className="font-display text-2xl font-bold text-bone tracking-tighter mb-6">{g.t}</h3>
                  <div className="space-y-5">
                    {g.items.map((p) => (
                      <div key={p.titulo}>
                        <h4 className={`font-semibold mb-2 ${g.tone === "gold" ? "text-gold-500" : "text-green-400"}`}>{p.titulo}</h4>
                        <ul className="space-y-1.5">
                          {p.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-bone/70 text-sm"><span className={`${g.tone === "gold" ? "text-gold-500" : "text-green-400"} flex-shrink-0`}>→</span><span>{b}</span></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════ PUNTO DE PARTIDA: UC EN DATOS ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-sky-950/20 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="El punto de partida · datos" tone="blue" sub="Últimos 10 partidos oficiales de Liga de Primera y Copa Chile (24 de septiembre – 15 de diciembre de 2026). Una lectura externa, con datos de partido, que se completa con el conocimiento interno del club.">
              Universidad Católica<br /><span className="italic text-sky-300">en números.</span>
            </SectionTitle>

            {/* KPIs */}
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 mb-6" data-animate>
              {[
                { l: "Liga de Primera 2026", v: "3°", s: "55 puntos" },
                { l: "2027", v: "Sudamericana", s: "Clasificado" },
                { l: "Pts/PJ (últimos 10)", v: "1.50", s: "4V · 3E · 3D" },
                { l: "Goles / GC (últimos 10)", v: "13 / 12", s: "1,30 y 1,20 por partido" },
              ].map((k) => (
                <div key={k.l} className="p-5 rounded-2xl bg-sky-500/5 border border-sky-400/20 text-center">
                  <div className="text-bone/50 text-xs mb-2">{k.l}</div>
                  <div className={`font-display font-black text-bone leading-none whitespace-nowrap ${k.v.length > 7 ? "text-xl sm:text-2xl md:text-3xl" : "text-3xl md:text-4xl"}`}>{k.v}</div>
                  <div className="text-sky-300/80 text-xs mt-2">{k.s}</div>
                </div>
              ))}
            </div>

            {/* Tira de resultados */}
            <div className="max-w-5xl mx-auto mb-12" data-animate>
              <div className="text-bone/45 text-xs uppercase tracking-[0.2em] mb-3 text-center">Secuencia · del más reciente al más antiguo</div>
              <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {RESULTADOS.map((m, i) => {
                  const c = m.r === "V" ? "bg-green-500/20 border-green-500/40 text-green-300" : m.r === "E" ? "bg-bone/10 border-bone/25 text-bone/80" : "bg-sky-900/40 border-sky-700/40 text-sky-200/80";
                  return (
                    <div key={i} className={`rounded-xl border p-2 text-center ${c}`}>
                      <div className="font-display text-lg font-black leading-none">{m.r}</div>
                      <div className="text-xs font-semibold mt-1 whitespace-nowrap">{m.s}</div>
                      <div className="text-[10px] opacity-70 mt-1 leading-tight truncate">{m.rival}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-6">
              {/* Goles vs xG */}
              <ChartCard title="Lo que se generó y lo que se convirtió" note="Tiros totales 149 · al arco 55 (36,9%)">
                <div className="grid grid-cols-2 gap-6 items-end h-56">
                  {[["xG generado", 19.2, "bg-sky-400/70"], ["Goles", 13, "bg-gold-500"]].map(([l, v, c]) => (
                    <div key={l} className="flex flex-col items-center justify-end h-full">
                      <div className="font-display text-4xl font-black text-bone mb-2 leading-none">{String(v).replace(".", ",")}</div>
                      <div className={`w-20 md:w-24 rounded-t-xl ${c}`} style={{ height: `${(v / 19.2) * 70}%` }} />
                      <div className="text-bone/60 text-sm mt-3">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                  {[["Dentro del área", "79 tiros · 8 goles"], ["Fuera del área", "67 tiros · 2 goles"], ["Balón parado", "27 tiros · 4 goles"]].map(([a, b]) => (
                    <div key={a} className="p-3 rounded-xl bg-bone/5 border border-bone/10">
                      <div className="text-bone/50 text-[11px] mb-1">{a}</div>
                      <div className="text-bone text-xs font-semibold">{b}</div>
                    </div>
                  ))}
                </div>
              </ChartCard>

              {/* Tiros por tramo */}
              <ChartCard title="Tiros por tramo del partido" note="Total de tiros en los 10 partidos, por bloques de 15 minutos">
                <div className="flex items-end gap-2 md:gap-3 h-56">
                  {TIROS_TRAMO.map(([l, v]) => (
                    <div key={l} className="flex-1 flex flex-col items-center justify-end h-full">
                      <div className="font-display text-xl font-black text-bone mb-1 leading-none">{v}</div>
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-sky-600/60 to-sky-300/80" style={{ height: `${(v / maxTramo) * 78}%` }} />
                      <div className="text-bone/55 text-[11px] mt-2 whitespace-nowrap">{l}</div>
                    </div>
                  ))}
                </div>
                <p className="text-bone/55 text-xs mt-6">El volumen de tiro crece de forma sostenida a lo largo del partido: 31 en el primer cuarto de hora más 71 en la última media hora.</p>
              </ChartCard>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-6">
              {/* Recuperaciones */}
              <ChartCard title="Dónde se recupera" note="% de recuperaciones por tercio">
                <Tercios values={[15, 38.2, 46.8]} tone="blue" />
              </ChartCard>
              {/* Pérdidas */}
              <ChartCard title="Dónde se pierde" note="% de pérdidas por tercio">
                <Tercios values={[38.8, 35, 26.2]} tone="gold" />
              </ChartCard>
              {/* Goleadores */}
              <ChartCard title="Reparto del gol" note="13 goles · 4 de ellos de balón parado">
                <HBars rows={GOLEADORES.map(([n, v]) => [n, v])} max={5} color="bg-sky-400" />
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex-1 h-4 rounded-full overflow-hidden flex">
                    <div className="h-full bg-gold-500" style={{ width: `${(4 / 13) * 100}%` }} />
                    <div className="h-full bg-sky-500/60" style={{ width: `${(9 / 13) * 100}%` }} />
                  </div>
                </div>
                <div className="flex justify-between text-[11px] text-bone/55 mt-2"><span>Balón parado · 4</span><span>Juego · 9</span></div>
              </ChartCard>
            </div>

            {/* Sistemas */}
            <ChartCard className="max-w-6xl mx-auto" title="Rendimiento por sistema utilizado" note="Goles y xG a favor (dorado) y en contra (azul) según la estructura">
              <div className="space-y-6">
                {SISTEMAS_UC.map((f) => (
                  <div key={f.s} className="grid md:grid-cols-[9rem_1fr] gap-3 md:gap-6 items-center">
                    <div>
                      <div className={`font-display text-3xl font-black leading-none ${f.s === "4-1-4-1" ? "text-gold-500" : "text-bone"}`}>{f.s}</div>
                      <div className="text-bone/50 text-xs mt-1">{f.uso}% del tiempo · posesión {f.pos} · PPDA {f.ppda}</div>
                    </div>
                    <div className="space-y-2">
                      {[["Goles", f.gf, f.gc, 10], ["xG", f.xgf, f.xgc, 10]].map(([lab, a, b, mx]) => (
                        <div key={lab} className="grid grid-cols-[3rem_1fr_1fr] items-center gap-2">
                          <span className="text-bone/50 text-xs">{lab}</span>
                          <div className="flex items-center justify-end gap-2">
                            <span className="text-bone text-xs font-semibold whitespace-nowrap">{String(a).replace(".", ",")}</span>
                            <div className="h-3 rounded-l-full bg-gold-500" style={{ width: `${(a / mx) * 100}%` }} />
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 rounded-r-full bg-sky-400/70" style={{ width: `${(b / mx) * 100}%` }} />
                            <span className="text-bone text-xs font-semibold whitespace-nowrap">{String(b).replace(".", ",")}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-5 rounded-xl bg-gold-500/10 border border-gold-500/25">
                <p className="text-bone/80 text-sm md:text-base leading-relaxed">
                  <strong className="text-gold-500">Un punto de encuentro:</strong> el 4-1-4-1 fue la estructura más utilizada (35%) y la de mejor saldo (9 goles a favor, 2 en contra; 8,12 de xG a favor contra 2,88). Coincide con la estructura de nuestra fase defensiva (1-4-1-4-1), algo que el plantel ya conoce.
                </p>
              </div>
            </ChartCard>
          </div>
        </section>

        {/* ═════════════ DEL DATO AL MODELO ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-green-950/10 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Del dato al modelo" tone="green" sub="Una primera aproximación desde nuestra forma de jugar y de entrenar, para validar con el trabajo diario.">
              Cómo leemos<br /><span className="italic text-green-400">cada dato.</span>
            </SectionTitle>

            <div className="space-y-5 max-w-6xl mx-auto mb-20">
              {[
                { d: "19,2 de xG · 13 goles", sub: "79 tiros dentro del área, 67 fuera", p: "Progresión en finalización", r: "Llegada mínima de 6 jugadores y superioridades en todos los sectores para rematar dentro del área, con distancias de relación óptimas." },
                { d: "15% de recuperaciones en el tercio rival", sub: "46,8% en el tercio propio", p: "Viajar juntos + cinco segundos", r: "Presión tras pérdida: acción conjunta y coordinada para el robo inmediato. Todo el equipo se vuelca hacia la pelota y defiende corriendo hacia adelante." },
                { d: "38,8% de las pérdidas en el tercio rival", sub: "Primer lugar donde se pierde la pelota", p: "Vigilancia para presión", r: "Marca en ataque de los jugadores retrasados, pensando en la posterior presión tras pérdida: la idea es que perder arriba sea también una oportunidad de recuperar arriba." },
                { d: "4-1-4-1: 9 goles a favor, 2 en contra", sub: "Estructura más utilizada (35%)", p: "Dibujo equilibrado", r: "Partiríamos de una estructura que el plantel ya conoce: 1-4-1-4-1 en fase defensiva y 1-4-3-3 como sistema base, con el pivote como eje del equilibrio." },
                { d: "4 de 13 goles de balón parado", sub: "27 tiros de ABP", p: "Modelo de juego y ABP", r: "Balón parado entrenado cada semana (MD-1: repaso de salidas, laterales y ABP) y conducido directamente por el entrenador." },
                { d: "Volumen de tiro creciente: 38 tiros del 76' en adelante", sub: "Contra 14 en el primer cuarto de hora", p: "Método Integrado Estructural", r: "Carga y recuperación controladas con GPS, wellness y control neuromuscular para buscar sostener la misma intensidad desde el minuto 1." },
              ].map((c, i) => (
                <div key={i} className="grid md:grid-cols-[1fr_auto_1.2fr] gap-4 md:gap-6 items-stretch" data-animate>
                  <div className="p-6 rounded-2xl bg-sky-500/5 border border-sky-400/25 flex flex-col justify-center">
                    <div className="text-sky-300 text-[11px] uppercase tracking-[0.2em] font-bold mb-2">Dato UC</div>
                    <div className="font-display text-xl md:text-2xl font-black text-bone tracking-tighter leading-tight">{c.d}</div>
                    <div className="text-bone/50 text-xs mt-2">{c.sub}</div>
                  </div>
                  <div className="hidden md:flex items-center justify-center text-gold-500 text-3xl">→</div>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-green-900/30 to-green-950/10 border border-green-500/30">
                    <div className="text-green-400 text-[11px] uppercase tracking-[0.2em] font-bold mb-2">Nuestro modelo · {c.p}</div>
                    <p className="text-bone/85 text-sm md:text-base leading-relaxed">{c.r}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════ CANTERA ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-yellow-950/10 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Cantera" sub="La primera opción es el jugador de la casa. En 2027 la regla pasa de Sub-21 a Sub-20 (nacidos desde 2007) y exige 1.890 minutos.">
              La primera opción,<br /><span className="italic text-gold-500">el chico de la casa.</span>
            </SectionTitle>

            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 max-w-6xl mx-auto">
              <ChartCard title="Minutos de juveniles en 2026" note="Tabla oficial de minutos Sub-21 · en dorado, los nacidos desde 2007 (suman en 2027)">
                <HBars
                  rows={MINUTOS_SUB21.map((j) => [`${j.n} (${String(j.y).slice(2)})`, j.m, j.y >= 2007])}
                  max={1000}
                  color="bg-sky-400/70"
                  hl
                  fmt={(v) => `${v}'`}
                />
              </ChartCard>

              <div className="flex flex-col gap-6">
                <div className="card-dark border-l-4 border-gold-500" data-animate>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    {[["2.529'", "Sub-21 en 2026"], ["1.890'", "Exigencia 2027"], ["103'", "Nacidos 2007+ en 2026"], ["4", "Juveniles 2008-09 en la lista"]].map(([v, l]) => (
                      <div key={l}>
                        <div className="font-display text-3xl font-black text-gold-500 leading-none whitespace-nowrap">{v}</div>
                        <div className="text-bone/55 text-xs mt-2">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between text-[11px] text-bone/50 mb-1"><span>103' jugados</span><span>1.890' exigidos</span></div>
                    <div className="h-3 rounded-full bg-bone/10 overflow-hidden"><div className="h-full bg-gold-500" style={{ width: `${(103 / 1890) * 100}%` }} /></div>
                  </div>
                </div>

                <div className="card-dark border-l-4 border-green-500" data-animate>
                  <h4 className="font-display text-xl font-bold text-bone tracking-tighter mb-4">Ruta Sub-20 → Primera</h4>
                  <ul className="space-y-2.5">
                    {[
                      "Banco de minutos planificado desde la pretemporada, no al final del torneo",
                      "Puestos del sistema donde un juvenil puede competir desde el primer día: laterales, extremos e interiores",
                      "Mismo modelo de juego en el primer equipo y en la Sub-20 para acelerar la adaptación",
                      "Seguimiento individual: carga, minutos y evolución en cada microciclo",
                    ].map((b) => (
                      <li key={b} className="flex items-start gap-2 text-bone/75 text-sm"><span className="text-green-400 flex-shrink-0">→</span><span>{b}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════ MÉTODO ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-ink-900/40 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Metodología Integrada Estructural" sub="Combina a diario los contenidos tácticos del modelo con todas las direcciones que condicionan el rendimiento. El descanso y la recuperación son parte del entrenamiento.">
              Una semana<br /><span className="italic text-gold-500">pensada para competir.</span>
            </SectionTitle>

            <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-12">
              {semanaTipo.map((d) => (
                <div key={d.dia} className={`rounded-2xl p-4 border ${d.carga.nota === "MD" ? "bg-gold-500/15 border-gold-500/50" : "bg-ink-900/70 border-bone/10"}`} data-animate>
                  <div className={`font-display text-2xl font-black leading-none mb-1 ${d.carga.nota === "MD" ? "text-gold-500" : "text-bone"}`}>{d.carga.nota}</div>
                  <div className="text-bone/50 text-[11px] uppercase tracking-[0.15em] mb-3">{d.dia}</div>
                  <ul className="space-y-1.5">
                    {d.bloques.slice(0, 4).map((b) => (
                      <li key={b} className="text-bone/70 text-[11px] leading-snug">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { t: "El jugador, parte del proceso", d: "Compartimos el plan y promovemos la expresión verbal y la autocrítica para planificar mejor el entrenamiento." },
                { t: "Carga medida", d: "GPS, wellness y control neuromuscular en cada sesión, con reporte físico por microciclo y prevención de lesiones." },
                { t: "Datos para decidir", d: "Análisis pre y post partido, KPIs tácticos y físicos conectados con el modelo, para equivocarnos menos." },
              ].map((c) => (
                <div key={c.t} className="card-dark border-t-4 border-gold-500/60" data-animate>
                  <h4 className="font-display text-xl font-bold text-bone tracking-tighter mb-3">{c.t}</h4>
                  <p className="text-bone/70 text-sm leading-relaxed">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════ RESPALDO ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-green-950/15 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Trayectoria" tone="green">
              Nuestro recorrido<br /><span className="italic text-green-400">reciente.</span>
            </SectionTitle>

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 mb-6" data-animate>
              {[
                { l: "Bolívar · efectividad", v: "70%", s: "127 partidos · 82V 21E 24D" },
                { l: "Bolívar · goles", v: "315", s: "2,48 por partido · DG +173" },
                { l: "Títulos", v: "4", s: "Clausura y Absoluto 2024 · Verano 2025 y 2026" },
                { l: "Libertadores 2024", v: "1.º", s: "de grupo · Flamengo, Millonarios y Palestino" },
              ].map((k) => (
                <div key={k.l} className="p-5 rounded-2xl bg-green-500/5 border border-green-500/25 text-center">
                  <div className="text-bone/50 text-xs mb-2">{k.l}</div>
                  <div className="font-display text-4xl md:text-5xl font-black text-green-400 leading-none whitespace-nowrap">{k.v}</div>
                  <div className="text-bone/55 text-xs mt-2">{k.s}</div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 max-w-6xl mx-auto">
              <ChartCard title="Intensidad sin balón · Sudamérica" note="CIES Football Observatory · Águilas Doradas 2026-II, 5.º del continente y 1.º de Colombia">
                <HBars rows={CIES.map((c) => [c.club, c.pct, c.us])} max={12.6} hl color="bg-bone/30" fmt={(v) => `${v.toFixed(2).replace(".", ",")}%`} />
              </ChartCard>
              <div className="card-dark" data-animate>
                <h4 className="font-display text-xl md:text-2xl font-bold text-bone tracking-tighter mb-1">Águilas Doradas 2026-II</h4>
                <p className="text-bone/45 text-xs mb-6">Indicadores de la temporada en la liga colombiana</p>
                <div className="space-y-4">
                  {[["Posesión", "58%", "2.º de Colombia"], ["xG por partido", "1,86", "2.º de Colombia"], ["PPDA", "9,95", "2.º de Colombia"]].map(([l, v, s]) => (
                    <div key={l} className="flex items-center justify-between gap-3 p-4 rounded-xl bg-ink-950 border border-gold-500/20">
                      <div>
                        <div className="text-bone/80 text-sm">{l}</div>
                        <div className="text-bone/45 text-xs">{s}</div>
                      </div>
                      <div className="font-display text-3xl font-black text-gold-500 leading-none whitespace-nowrap">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════ PLAN 90 DÍAS ═════════════ */}
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-ink-950 via-blue-950/15 to-ink-950">
          <div className="container-x">
            <div className="text-center mb-16" data-animate>
              <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs uppercase tracking-[0.2em] font-semibold mb-6">Plan de trabajo</div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-black text-bone mb-6 leading-tight tracking-tightest">
                Los primeros<br /><span className="text-blue-400">90 días en la UC</span>
              </h2>
            </div>

            <div className="max-w-4xl mx-auto space-y-6 mb-20">
              {[
                { weeks: "1-2", title: "Conocer y medir", color: "blue", icon: "🔍", tasks: ["Evaluación física, técnica y táctica de todo el plantel", "Reuniones uno a uno", "Integración de las incorporaciones", "Mapa de minutos Sub-20"], deliverable: "Informe técnico + plan individual por jugador + banco de minutos juveniles" },
                { weeks: "3-6", title: "Instalar la base", color: "gold", icon: "🧭", tasks: ["1-4-1-4-1 y presión tras pérdida", "Salida con el portero (1-2-3-2-3)", "Distancias cortas: viajar juntos", "ABP ofensiva y defensiva"], deliverable: "Que el equipo empiece a reconocerse en la idea desde las primeras fechas" },
                { weeks: "6-12", title: "Consolidar el modelo", color: "green", icon: "⚽", tasks: ["Finalización con llegada de 6 jugadores", "Juveniles con rol en el sistema", "Modelo escrito y transferible", "Gestión de cargas Liga + Sudamericana"], deliverable: "Competir con regularidad en la Liga y en la Copa Sudamericana 2027" },
              ].map((p) => {
                const colorMap = {
                  blue: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
                  gold: { bg: "bg-gold-500/10", border: "border-gold-500/30", text: "text-gold-500" },
                  green: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400" },
                };
                const c = colorMap[p.color];
                return (
                  <div key={p.weeks} className="card-dark" data-animate>
                    <div className="flex flex-col sm:flex-row items-start gap-6">
                      <div className="flex items-center gap-4 sm:flex-col sm:items-center sm:w-32 flex-shrink-0">
                        <div className={`w-16 h-16 rounded-2xl ${c.bg} flex items-center justify-center text-4xl`}>{p.icon}</div>
                        <div className="sm:text-center">
                          <div className={`text-xs uppercase tracking-[0.2em] ${c.text} font-bold`}>Semana</div>
                          <div className="font-display text-2xl font-black text-bone">{p.weeks}</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-2xl font-bold text-bone mb-4 tracking-tighter">{p.title}</h3>
                        <div className="grid sm:grid-cols-2 gap-2 mb-4">
                          {p.tasks.map((t) => (
                            <div key={t} className="flex items-start gap-2 text-bone/70 text-sm"><span className={`${c.text} mt-1 flex-shrink-0`}>→</span><span>{t}</span></div>
                          ))}
                        </div>
                        <div className={`p-4 ${c.bg} border ${c.border} rounded-xl`}>
                          <p className={`text-xs ${c.text} font-semibold mb-1`}>ENTREGABLE:</p>
                          <p className="text-bone/80 text-sm">{p.deliverable}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div data-animate>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-bone text-center mb-12 tracking-tighter">Indicadores de seguimiento</h3>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {[
                  { title: "Con la pelota", border: "border-gold-500/30", text: "text-gold-500", stats: [["Goles vs xG", "≥ 1:1"], ["Tiros dentro del área", "↑"]] },
                  { title: "Sin la pelota", border: "border-blue-500/30", text: "text-blue-400", stats: [["Recuperación en tercio rival", "↑"], ["PPDA", "↓"]] },
                  { title: "Club", border: "border-green-500/30", text: "text-green-400", stats: [["Minutos Sub-20", "1.890'"], ["Sudamericana", "2027"]] },
                ].map((c) => (
                  <div key={c.title} className={`card-dark border-l-4 ${c.border}`}>
                    <h4 className="font-display text-xl font-bold text-bone mb-4 tracking-tighter">{c.title}</h4>
                    <div className="space-y-3">
                      {c.stats.map(([label, value]) => (
                        <div key={label} className="flex justify-between items-center gap-3 p-3 bg-ink-950 rounded-xl">
                          <span className="text-bone/70 text-sm">{label}</span>
                          <span className={`font-display text-lg md:text-xl font-bold ${c.text} whitespace-nowrap leading-none flex-shrink-0`}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════ CUERPO TÉCNICO ═════════════ */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-ink-950 via-gold-900/10 to-ink-950">
          <div className="container-x">
            <SectionTitle eyebrow="Cuerpo técnico">
              Cercanía<br /><span className="italic text-gold-500">con exigencia.</span>
            </SectionTitle>
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4" data-animate>
              {[
                ["Flavio Robatto", "Director técnico", "/img/staff/flavio-robatto.png"],
                ["Diego Fernández", "Asistente técnico", "/img/staff/diego-fernandez.png"],
                ["Franco Cadile", "Preparador físico", "/img/staff/franco-cadile.png"],
                ["Gabriel González", "Analista de rendimiento", "/img/staff/gabriel-gonzalez.png"],
                ["Sandro Domínguez", "Asistente técnico", "/img/staff/sandro-domingez.png"],
              ].map(([n, r, img]) => (
                <div key={n} className="text-center">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-ink-900 border border-gold-500/20 mb-3">
                    <img src={img} alt={n} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  </div>
                  <div className="font-display font-bold text-bone tracking-tighter leading-tight">{n}</div>
                  <div className="text-bone/50 text-xs">{r}</div>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto mt-16 text-center" data-animate>
              <img src={ESCUDO} alt="" aria-hidden="true" className="h-16 w-auto mx-auto mb-6 opacity-90" />
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-bone leading-tight tracking-tighter">
                Trabajo, método y convicción.<br className="hidden sm:block" />
                <span className="italic text-gold-500"> Una idea, en cualquier contexto.</span>
              </p>
            </div>
          </div>
        </section>

        <footer className="py-12 border-t border-bone/5 bg-ink-950">
          <div className="container-x text-center">
            <p className="text-bone/40 text-sm">Cuerpo Técnico Flavio Robatto — Metodología Integrada Estructural · 2027</p>
            <p className="text-bone/25 text-xs mt-2">Datos de Universidad Católica: últimos 10 partidos oficiales (sep–dic 2026) y tabla oficial de minutos Sub-21 2026.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
