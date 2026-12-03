// src/components/ContactForm.jsx — formulario profesional (propuesta ejecutiva, punto 23)
// Envía con FormSubmit al mail del cuerpo técnico. La primera vez, FormSubmit manda
// un mail de activación a esa casilla: hay que confirmarlo una sola vez.
import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const DESTINO = "https://formsubmit.co/ajax/cuerpotecnicorobatto@gmail.com";
// Copia interna (no se muestra en la web)
const COPIA = typeof atob === "function" ? atob("ZnJhbmNvLmNhZGlsZUBnbWFpbC5jb20=") : "";

const COPY = {
  es: {
    titulo: "Escribinos",
    nombre: "Nombre y apellido", cargo: "Cargo", institucion: "Club o institución", email: "Correo electrónico",
    motivo: "Motivo", mensaje: "Mensaje (opcional)",
    motivos: ["Propuesta para dirigir un equipo", "Proyecto deportivo / consultoría", "Prensa o entrevista", "Formación / charla", "Otro"],
    elegir: "Elegí un motivo",
    consent: "Acepto que estos datos se usen solo para responder esta consulta. No se comparten con terceros.",
    enviar: "Enviar consulta", enviando: "Enviando…",
    ok: "¡Gracias! Recibimos tu consulta y te respondemos a la brevedad.",
    error: "No se pudo enviar. Probá de nuevo o escribinos directo a cuerpotecnicorobatto@gmail.com.",
    otra: "Enviar otra consulta",
  },
  en: {
    titulo: "Write to us",
    nombre: "Full name", cargo: "Position", institucion: "Club or institution", email: "Email",
    motivo: "Reason", mensaje: "Message (optional)",
    motivos: ["Offer to coach a team", "Sporting project / consultancy", "Press or interview", "Education / talk", "Other"],
    elegir: "Choose a reason",
    consent: "I agree that this data will be used only to answer this inquiry. It is not shared with third parties.",
    enviar: "Send inquiry", enviando: "Sending…",
    ok: "Thank you! We received your inquiry and will get back to you shortly.",
    error: "It couldn't be sent. Please try again or write directly to cuerpotecnicorobatto@gmail.com.",
    otra: "Send another inquiry",
  },
  pt: {
    titulo: "Escreva para nós",
    nombre: "Nome e sobrenome", cargo: "Cargo", institucion: "Clube ou instituição", email: "E-mail",
    motivo: "Motivo", mensaje: "Mensagem (opcional)",
    motivos: ["Proposta para comandar uma equipe", "Projeto esportivo / consultoria", "Imprensa ou entrevista", "Formação / palestra", "Outro"],
    elegir: "Escolha um motivo",
    consent: "Aceito que estes dados sejam usados apenas para responder a esta consulta. Não são compartilhados com terceiros.",
    enviar: "Enviar consulta", enviando: "Enviando…",
    ok: "Obrigado! Recebemos sua consulta e responderemos em breve.",
    error: "Não foi possível enviar. Tente de novo ou escreva direto para cuerpotecnicorobatto@gmail.com.",
    otra: "Enviar outra consulta",
  },
};

const campo =
  "w-full rounded-lg bg-ink-950/60 border border-bone/15 px-3.5 py-2.5 text-[15px] text-bone placeholder:text-bone/30 focus:outline-none focus:border-gold-500/70 focus:ring-1 focus:ring-gold-500/40 transition";
const etiqueta = "block text-[11px] uppercase tracking-[0.16em] text-bone/50 mb-1.5";

export default function ContactForm() {
  const { lang } = useLang();
  const t = COPY[lang] ?? COPY.es;
  const vacio = { nombre: "", cargo: "", institucion: "", email: "", motivo: "", mensaje: "", acepto: false, _honey: "" };
  const [f, setF] = useState(vacio);
  const [estado, setEstado] = useState("idle"); // idle | enviando | ok | error
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    if (f._honey) return; // bot
    setEstado("enviando");
    try {
      const r = await fetch(DESTINO, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nombre: f.nombre, Cargo: f.cargo, "Institución": f.institucion, email: f.email,
          Motivo: f.motivo, Mensaje: f.mensaje || "—", Idioma: lang.toUpperCase(),
          _subject: `Web · ${f.motivo} · ${f.institucion}`,
          _template: "table", _captcha: "false", _replyto: f.email, _cc: COPIA,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === "false" || j.success === false) throw new Error();
      setEstado("ok");
      setF(vacio);
    } catch {
      setEstado("error");
    }
  };

  if (estado === "ok") {
    return (
      <div className="card-dark flex flex-col items-start gap-4 justify-center min-h-[320px]" role="status">
        <CheckCircle2 className="text-gold-500" size={36} />
        <p className="font-display text-2xl font-bold text-bone leading-snug">{t.ok}</p>
        <button type="button" onClick={() => setEstado("idle")} className="text-sm text-gold-500 hover:text-gold-400">{t.otra} →</button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="card-dark space-y-4" noValidate={false}>
      <div className="text-xs uppercase tracking-[0.2em] text-gold-500">{t.titulo}</div>
      <input type="text" name="_honey" value={f._honey} onChange={set("_honey")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block"><span className={etiqueta}>{t.nombre}</span>
          <input required className={campo} value={f.nombre} onChange={set("nombre")} autoComplete="name" maxLength={80} /></label>
        <label className="block"><span className={etiqueta}>{t.cargo}</span>
          <input required className={campo} value={f.cargo} onChange={set("cargo")} autoComplete="organization-title" maxLength={80} /></label>
        <label className="block"><span className={etiqueta}>{t.institucion}</span>
          <input required className={campo} value={f.institucion} onChange={set("institucion")} autoComplete="organization" maxLength={100} /></label>
        <label className="block"><span className={etiqueta}>{t.email}</span>
          <input required type="email" className={campo} value={f.email} onChange={set("email")} autoComplete="email" maxLength={120} /></label>
      </div>
      <label className="block"><span className={etiqueta}>{t.motivo}</span>
        <select required className={campo} value={f.motivo} onChange={set("motivo")}>
          <option value="" disabled>{t.elegir}</option>
          {t.motivos.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      <label className="block"><span className={etiqueta}>{t.mensaje}</span>
        <textarea rows={3} className={`${campo} resize-y`} value={f.mensaje} onChange={set("mensaje")} maxLength={1500} /></label>
      <label className="flex items-start gap-2.5 text-sm text-bone/60 cursor-pointer">
        <input required type="checkbox" checked={f.acepto} onChange={set("acepto")} className="mt-1 accent-[#D4A24C]" />
        <span>{t.consent}</span>
      </label>
      {estado === "error" && (
        <div className="flex items-start gap-2 text-sm text-red-300" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" />{t.error}</div>
      )}
      <button type="submit" disabled={estado === "enviando"} className="btn-gold inline-flex items-center gap-2 disabled:opacity-60">
        <Send size={16} />{estado === "enviando" ? t.enviando : t.enviar}
      </button>
    </form>
  );
}
