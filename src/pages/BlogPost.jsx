// src/pages/BlogPost.jsx — artículo con el estilo de la web (fondo tinta, dorado, tipografía editorial)
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { POSTS } from "../data/blog";
import { useLang } from "../i18n/LanguageContext.jsx";
import Contacto from "../sections/Contacto.jsx";

const COPY = {
  es: { volver: "Volver a la revista", noEncontrado: "Artículo no encontrado.", min: "min de lectura", mas: "Seguí leyendo" },
  en: { volver: "Back to the journal", noEncontrado: "Article not found.", min: "min read", mas: "Keep reading" },
  pt: { volver: "Voltar à revista", noEncontrado: "Artigo não encontrado.", min: "min de leitura", mas: "Continue lendo" },
};
const LOCALE = { es: "es-AR", en: "en-US", pt: "pt-BR" };

// Parseo simple de YouTube -> URL embebida (soporta timestamp ?t=)
function toYouTubeEmbed(u = "") {
  try {
    const url = new URL(u);
    const list = url.searchParams.get("list");
    if (list && url.pathname.includes("playlist")) return `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`;
    let id = url.hostname.includes("youtu.be") ? url.pathname.replace("/", "") : url.searchParams.get("v") || "";
    let start = 0;
    const t = url.searchParams.get("t");
    if (t) {
      if (/^\d+$/.test(t)) start = parseInt(t, 10);
      else {
        const m = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
        if (m) start = (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
      }
    }
    if (!id) return null;
    return `https://www.youtube-nocookie.com/embed/${id}?rel=0${start ? `&start=${start}` : ""}`;
  } catch {
    return null;
  }
}

const palabras = (p) => [p.title, p.excerpt, ...(p.sections || []).flatMap((s) => [s.h2, ...(s.p || []), ...(s.bullets || []), ...(s.p2 || [])])].filter(Boolean).join(" ").split(/\s+/).length;

export default function BlogPost() {
  const { slug } = useParams();
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const post = POSTS.find((p) => p.slug === slug);
  useEffect(() => { if (post) document.title = `${post.title} · Flavio Robatto`; window.scrollTo(0, 0); }, [post]);

  if (!post) {
    return (
      <main className="bg-ink-900 container-x py-24">
        <p className="text-bone/60">{t.noEncontrado}</p>
        <Link to="/blog" className="mt-4 inline-flex items-center gap-1.5 text-gold-500 hover:text-gold-400"><ArrowLeft size={16} />{t.volver}</Link>
      </main>
    );
  }

  const otros = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const fecha = new Date(post.date).toLocaleDateString(LOCALE[lang] ?? "es-AR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <main className="bg-ink-900">
      <article>
        <header className="container-x max-w-4xl pt-12 md:pt-16 pb-8">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-bone/60 hover:text-gold-500"><ArrowLeft size={15} />{t.volver}</Link>
          <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-gold-500">{fecha} · {post.author} · {Math.max(2, Math.round(palabras(post) / 200))} {t.min}</div>
          <h1 className="mt-4 display-2 text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] text-bone">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-lg md:text-xl text-bone/65 leading-relaxed">{post.excerpt}</p>}
          {post.tags?.length ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((x) => <span key={x} className="text-[11px] uppercase tracking-[0.14em] text-gold-500/90 border border-gold-500/25 rounded-full px-2.5 py-0.5">{x}</span>)}
            </div>
          ) : null}
        </header>

        {post.cover ? (
          <div className="container-x max-w-6xl">
            <img src={post.cover} alt="" className="w-full aspect-[21/9] object-cover rounded-2xl border border-bone/10" />
          </div>
        ) : null}

        <div className="container-x max-w-3xl py-12 md:py-16">
          {post.sections?.map((sec, i) => {
            const embed = sec.video ? toYouTubeEmbed(sec.video) : null;
            return (
              <section key={i} className="mt-10 first:mt-0">
                {sec.h2 ? <h2 className="font-display text-2xl md:text-3xl font-bold text-bone leading-tight">{sec.h2}</h2> : null}
                {Array.isArray(sec.p) && sec.p.map((txt, j) => <p key={`p-${j}`} className="mt-4 text-[17px] leading-[1.8] text-bone/80">{txt}</p>)}
                {Array.isArray(sec.bullets) && sec.bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2.5">
                    {sec.bullets.map((b, k) => <li key={`b-${k}`} className="flex gap-3 text-[17px] leading-relaxed text-bone/80"><span className="text-gold-500 mt-0.5">—</span><span>{b}</span></li>)}
                  </ul>
                ) : null}
                {Array.isArray(sec.p2) && sec.p2.map((txt, j) => <p key={`p2-${j}`} className="mt-4 text-[17px] leading-[1.8] text-bone/80">{txt}</p>)}
                {sec.note ? <p className="mt-4 text-sm text-bone/50 border-l-2 border-gold-500/50 pl-4">{sec.note}</p> : null}
                {embed ? (
                  <div className="mt-6 aspect-video rounded-xl overflow-hidden border border-bone/10 bg-black">
                    <iframe src={embed} title={post.title} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" />
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </article>

      {otros.length > 0 && (
        <section className="border-t border-bone/10">
          <div className="container-x py-14">
            <div className="eyebrow mb-6">{t.mas}</div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otros.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-2xl overflow-hidden border border-bone/10 bg-ink-800/40 hover:border-gold-500/40 transition-colors">
                  <div className="aspect-[16/9] overflow-hidden bg-ink-950">{p.cover && <img src={p.cover} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />}</div>
                  <div className="p-5"><h3 className="font-display text-lg font-bold text-bone leading-snug group-hover:text-gold-400 transition-colors">{p.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Contacto />
    </main>
  );
}
