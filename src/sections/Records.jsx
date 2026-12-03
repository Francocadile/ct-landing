import { RECORDS, SEASONS, CURRENT_PROCESS } from "../data/results";
import { useLang, tx } from "../i18n/LanguageContext.jsx";
import { useState } from "react";
import ExploradorNumeros from "../components/ExploradorNumeros.jsx";

const COPY = {
  es: {
    eyebrow: "Logros",
    title: (
      <>
        Records del<br />
        <span className="italic text-gold-500">Cuerpo Técnico.</span>
      </>
    ),
    numbersTitle: "Cuerpo técnico en números",
    globalLabel: "Global Proceso",
    stat: { pj: "PJ", g: "G", e: "E", p: "P", gf: "GF", gc: "GC" },
    dg: "DG",
    avg: "Prom",
    perGame: "gol/p",
    verTodos: "Ver todos los logros",
    verTemp: "Ver todas las temporadas",
    currentLabel: "Proceso actual",
    leagueRank: "Ranking en la liga",
  },
  en: {
    eyebrow: "Records",
    title: (
      <>
        Coaching staff<br />
        <span className="italic text-gold-500">records.</span>
      </>
    ),
    numbersTitle: "Coaching staff in numbers",
    globalLabel: "Overall Process",
    stat: { pj: "MP", g: "W", e: "D", p: "L", gf: "GF", gc: "GA" },
    dg: "GD",
    avg: "Avg",
    perGame: "goals/g",
    verTodos: "See all records",
    verTemp: "See all seasons",
    currentLabel: "Current process",
    leagueRank: "League ranking",
  },
  pt: {
    eyebrow: "Recordes",
    title: (
      <>
        Recordes da<br />
        <span className="italic text-gold-500">comissão técnica.</span>
      </>
    ),
    numbersTitle: "Comissão técnica em números",
    globalLabel: "Processo Global",
    stat: { pj: "J", g: "V", e: "E", p: "D", gf: "GP", gc: "GC" },
    dg: "SG",
    avg: "Méd",
    perGame: "gols/j",
    verTodos: "Ver todos os recordes",
    verTemp: "Ver todas as temporadas",
    currentLabel: "Processo atual",
    leagueRank: "Posição na liga",
  },
};

function Rank({ value, className = "" }) {
  const n = String(value).replace(/[º°o]$/, "");
  return (
    <span className={`font-display font-black text-gold-400 tabular-nums leading-none ${className}`}>
      {n}
      <span className="font-sans font-semibold text-[0.42em] align-top ml-[0.06em] relative top-[0.2em]">º</span>
    </span>
  );
}

export default function Records() {
  const { lang } = useLang();
  const t = (COPY[lang] ?? COPY.es);
  const [rolF, setRolF] = useState("todos");
  const ROLES_F = [
    { id: "todos", es: "Todos", en: "All", pt: "Todos" },
    { id: "dt", es: "Como entrenador principal", en: "As head coach", pt: "Como treinador principal" },
    { id: "at", es: "Como asistente técnico", en: "As assistant coach", pt: "Como auxiliar técnico" },
  ];
  const allRecords = RECORDS.filter((r) => rolF === "todos" || (rolF === "at") === /Asistente/.test(r.role));
  const [todosLogros, setTodosLogros] = useState(false);
  const [todasTemp, setTodasTemp] = useState(false);

  // Todas las temporadas individuales
  const seasonStats = SEASONS.filter(s => s.team !== "GLOBAL PROCESO");

  // Calcular totales reales
  const totals = seasonStats.reduce((acc, s) => ({
    pj: acc.pj + (s.stats?.pj ?? 0),
    v: acc.v + (s.stats?.v ?? 0),
    e: acc.e + (s.stats?.e ?? 0),
    d: acc.d + (s.stats?.d ?? 0),
    gf: acc.gf + (s.stats?.gf ?? 0),
    gc: acc.gc + (s.stats?.gc ?? 0),
  }), { pj: 0, v: 0, e: 0, d: 0, gf: 0, gc: 0 });

  const effectivity = totals.pj > 0 ? Math.round(((totals.v + totals.e * 0.5) / totals.pj) * 100) : 0;

  return (
    <section id="records" className="bg-ink-900 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">
        {/* Encabezado */}
        <div className="max-w-3xl mb-16">
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone leading-[1.05]">
            {t.title}
          </h2>
        </div>

        {/* Filtro por rol */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap">
          {ROLES_F.map((x) => (
            <button key={x.id} type="button" onClick={() => setRolF(x.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm border whitespace-nowrap transition-colors ${rolF === x.id ? "bg-gold-500 text-ink-900 border-gold-500 font-semibold" : "border-bone/15 text-bone/70 hover:text-gold-500"}`}>
              {x[lang] ?? x.es}
            </button>
          ))}
        </div>

        {/* Grid de TODOS los logros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden mb-16">
          {allRecords.map((record, idx) => (
            <div
              key={record.title + record.year + idx}
              className={`bg-ink-800 hover:bg-ink-700 transition-colors p-6 md:p-8 ${idx > 3 && !todosLogros ? "hidden md:block" : ""}`}
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 flex-shrink-0 bg-ink-900 rounded-xl flex items-center justify-center ring-1 ring-bone/10">
                  <img
                    src={record.logo}
                    alt={record.club}
                    className="w-9 h-9 object-contain opacity-90"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl md:text-2xl font-bold text-bone leading-tight mb-1.5">
                    {tx(record, "title", lang)}
                  </h3>
                  <div className="flex items-baseline gap-2 text-sm mb-3">
                    <span className="text-bone/60">{record.club}</span>
                    <span className="text-bone/30">·</span>
                    <span className="text-bone/60">{tx(record, "role", lang)}</span>
                  </div>
                  <div className="flex items-baseline gap-3 text-xs">
                    <span className="text-gold-500 font-semibold">{record.year}</span>
                  </div>
                  {record.badge && (
                    <div className="mt-3 text-xs text-bone/50">
                      {record.badge}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {!todosLogros && allRecords.length > 4 && (
          <button type="button" onClick={() => setTodosLogros(true)} className="md:hidden -mt-10 mb-16 w-full btn-ghost justify-center text-sm">{t.verTodos} ({allRecords.length})</button>
        )}

        {/* Cuerpo técnico en números */}
        <div className="max-w-3xl mb-10">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-bone">
            {t.numbersTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {/* Card GLOBAL primero */}
          <div className="bg-gradient-to-br from-gold-600/20 to-gold-700/10 p-6 md:p-8 border-2 border-gold-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-ink-900/30 rounded-lg flex items-center justify-center">
                    <div className="font-display text-xl font-black text-gold-400">
                      FR
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-gold-400 font-bold">
                      {t.globalLabel}
                    </div>
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-md bg-gold-500/30 border border-gold-500/50">
                  <div className="font-display text-xl font-black text-gold-400 tabular-nums">
                    {effectivity}%
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-3">
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.pj}</div>
                  <div className="font-display text-xl font-bold text-bone">{totals.pj}</div>
                </div>
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.g}</div>
                  <div className="font-display text-xl font-bold text-gold-400">{totals.v}</div>
                </div>
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.e}</div>
                  <div className="font-display text-xl font-bold text-bone/60">{totals.e}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-3">
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.p}</div>
                  <div className="font-display text-xl font-bold text-bone/40">{totals.d}</div>
                </div>
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.gf}</div>
                  <div className="font-display text-xl font-bold text-gold-400">{totals.gf}</div>
                </div>
                <div className="bg-ink-900/20 rounded-lg p-2">
                  <div className="text-[10px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.gc}</div>
                  <div className="font-display text-xl font-bold text-bone/60">{totals.gc}</div>
                </div>
              </div>
              <div className="pt-3 border-t border-gold-500/20 text-[10px] text-bone/50">
                {t.dg}: +{totals.gf - totals.gc} · {t.avg}: {(totals.gf / totals.pj).toFixed(1)} {t.perGame}
              </div>
            </div>
          </div>

          {/* Proceso actual (más reciente): Águilas Doradas */}
          <div className="bg-ink-800 p-6 md:p-8 hover:bg-ink-700 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-ink-900 rounded-lg flex items-center justify-center ring-1 ring-bone/10">
                <img src={CURRENT_PROCESS.logo} alt={CURRENT_PROCESS.team} className="w-7 h-7 object-contain opacity-90" />
              </div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-gold-500">{CURRENT_PROCESS.team}</div>
                  <div className="text-[10px] text-bone/40 mt-0.5">{CURRENT_PROCESS.season}</div>
                </div>
                <div className="px-2.5 py-1 rounded-md bg-gold-500/20 border border-gold-500/40">
                  <Rank value={CURRENT_PROCESS.highlight.rank} className="text-lg" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center mb-3">
              {CURRENT_PROCESS.stats.map((st) => (
                <div key={st.es} className="bg-ink-900/50 rounded p-2">
                  <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1 truncate">{st[lang] ?? st.es}</div>
                  <Rank value={st.rank} className="text-lg" />
                  <div className="text-[9px] text-bone/40 mt-0.5 tabular-nums">{st.value}</div>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-bone/10 text-[9px] text-bone/50">
              {CURRENT_PROCESS.highlight.rank} {CURRENT_PROCESS.highlight[lang] ?? CURRENT_PROCESS.highlight.es} · {CURRENT_PROCESS.highlight[`sub_${lang}`] ?? CURRENT_PROCESS.highlight.sub_es}
              <div className="mt-1">{t.leagueRank}</div>
            </div>
          </div>

          {/* Resto de temporadas */}
          {seasonStats.map((season, idx) => {
            const pj = season.stats?.pj ?? 0;
            const v = season.stats?.v ?? 0;
            const e = season.stats?.e ?? 0;
            const d = season.stats?.d ?? 0;
            const gf = season.stats?.gf ?? 0;
            const gc = season.stats?.gc ?? 0;
            const eff = pj > 0 ? Math.round(((v + e * 0.5) / pj) * 100) : 0;
            const dg = gf - gc;
            const prom = pj > 0 ? (gf / pj).toFixed(1) : "0.0";

            return (
              <div
                key={`${season.team}-${season.year}`}
                className={`bg-ink-800 p-6 md:p-8 hover:bg-ink-700 transition-colors ${idx > 1 && !todasTemp ? "hidden md:block" : ""}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-ink-900 rounded-lg flex items-center justify-center ring-1 ring-bone/10">
                    <img
                      src={season.logo || "/img/clubs/bolivar.png"}
                      alt={season.team}
                      className="w-7 h-7 object-contain opacity-90"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.15em] text-gold-500">
                        {season.team}
                      </div>
                      <div className="text-[10px] text-bone/40 mt-0.5">{season.year}</div>
                    </div>
                    <div className="px-2.5 py-1 rounded-md bg-gold-500/20 border border-gold-500/40">
                      <div className="font-display text-lg font-black text-gold-400 tabular-nums">
                        {eff}%
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center mb-3">
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.pj}</div>
                    <div className="font-display text-lg font-bold text-bone">{pj}</div>
                  </div>
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.g}</div>
                    <div className="font-display text-lg font-bold text-bone">{v}</div>
                  </div>
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.e}</div>
                    <div className="font-display text-lg font-bold text-bone/60">{e}</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center mb-3">
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.p}</div>
                    <div className="font-display text-lg font-bold text-bone/40">{d}</div>
                  </div>
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.gf}</div>
                    <div className="font-display text-lg font-bold text-bone">{gf}</div>
                  </div>
                  <div className="bg-ink-900/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-bone/40 mb-1">{t.stat.gc}</div>
                    <div className="font-display text-lg font-bold text-bone/60">{gc}</div>
                  </div>
                </div>
                <div className="pt-2 border-t border-bone/10 text-[9px] text-bone/50">
                  {t.dg}: {dg > 0 ? '+' : ''}{dg} · {t.avg}: {prom} {t.perGame}
                  {(() => {
                    const n = [].concat(tx(season, "notes", lang) || [])
                      .filter((x) => !/^(DG|GD|SG|Prom|Avg|Méd)/.test(x));
                    return n.length > 0 && <div className="mt-1 text-gold-500/80">{n.join(" · ")}</div>;
                  })()}
                </div>
              </div>
            );
          })}

          {(() => {
            const n = seasonStats.length + 2;
            const lg = (3 - (n % 3)) % 3;
            const md = (2 - (n % 2)) % 2;
            return (
              <>
                {md > 0 && <div className="hidden md:block lg:hidden bg-ink-800" />}
                {lg > 0 && <div className={`hidden lg:block bg-ink-800 ${lg === 2 ? "lg:col-span-2" : ""}`} />}
              </>
            );
          })()}
        </div>

        {!todasTemp && seasonStats.length > 2 && (
          <button type="button" onClick={() => setTodasTemp(true)} className="md:hidden mt-4 w-full btn-ghost justify-center text-sm">{t.verTemp} ({seasonStats.length})</button>
        )}

        <ExploradorNumeros />
      </div>
    </section>
  );
}
