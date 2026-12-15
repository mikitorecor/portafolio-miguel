"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { BUDGETS, PROJECT_TYPES, SITE } from "@/lib/site";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || SITE.web3formsKey;

type FormState = {
  name: string;
  contact: string;
  type: string;
  budget: string;
  message: string;
};

type Status = "idle" | "sending" | "success" | "fallback" | "error";

const EMPTY: FormState = {
  name: "",
  contact: "",
  type: PROJECT_TYPES[0],
  budget: "",
  message: "",
};

const FIELD =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-foreground placeholder:text-fog/60 shadow-sm focus:border-accent/60 focus:ring-2 focus:ring-accent/20 focus:outline-none";

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [highlight, setHighlight] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function handleSelect(event: Event) {
      const value = (event as CustomEvent<string>).detail;
      setForm((current) => ({ ...current, type: value }));
      setHighlight(true);
    }

    window.addEventListener("select-service", handleSelect);
    return () => window.removeEventListener("select-service", handleSelect);
  }, []);

  useEffect(() => {
    if (!highlight) return;
    const timer = setTimeout(() => setHighlight(false), 2000);
    return () => clearTimeout(timer);
  }, [highlight]);

  function openMailFallback() {
    const subject = encodeURIComponent(
      `Cotización web — ${form.name || "nuevo proyecto"}`,
    );
    const body = encodeURIComponent(
      [
        `Nombre: ${form.name}`,
        `Contacto: ${form.contact}`,
        `Tipo de proyecto: ${form.type}`,
        form.budget ? `Presupuesto: ${form.budget}` : null,
        "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    if (!WEB3FORMS_KEY) {
      openMailFallback();
      trackEvent("quote_form_fallback_mailto", { type: form.type });
      setStatus("fallback");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nueva cotización: ${form.type} — ${form.name}`,
          from_name: `Portafolio ${SITE.name}`,
          name: form.name,
          email: form.contact.includes("@") ? form.contact : SITE.email,
          replyto: form.contact.includes("@") ? form.contact : undefined,
          contact: form.contact,
          project_type: form.type,
          budget: form.budget || "No especificado",
          message: form.message,
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) throw new Error("Web3Forms error");

      trackEvent("quote_form_submit", { type: form.type });
      setStatus("success");
    } catch {
      trackEvent("quote_form_error", { type: form.type });
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="relative px-5 pt-8 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-4xl border border-line bg-gradient-to-b from-surface to-white p-6 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-accent/10 blur-[100px]" />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.08] px-3 py-1 text-[11px] font-medium tracking-wide text-accent-soft uppercase">
              Cotización rápida
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight font-bold text-balance-pretty sm:text-4xl">
              Cuéntame qué necesita tu negocio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-fog sm:text-base">
              Responde 5 campos y en menos de 24 horas recibes una propuesta con
              alcance, plazo y precio fijo. Sin compromiso.
            </p>
          </motion.div>

          <div className="relative mt-10">
            <div
              className={`rounded-3xl border bg-white p-5 shadow-[0_24px_60px_-45px_rgba(11,21,18,0.5)] transition-all duration-500 sm:p-7 ${
                highlight
                  ? "border-accent/60 ring-2 ring-accent/25"
                  : "border-line ring-2 ring-transparent"
              }`}
            >
              {status === "success" || status === "fallback" ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <motion.span
                    initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                    className="grid size-16 place-items-center rounded-full border border-accent/30 bg-accent/12 text-accent"
                  >
                    <CheckCircle2 className="size-8" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-xl font-bold">
                    {status === "success"
                      ? "¡Mensaje recibido!"
                      : "Tu mensaje está listo"}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-fog">
                    {status === "success"
                      ? `Gracias, ${form.name.split(" ")[0]}. Te respondo a ${form.contact} dentro de las próximas 24 horas con una propuesta clara.`
                      : "Abrí tu correo con el mensaje escrito. Solo falta que pulses enviar y te respondo en menos de 24 horas."}
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`mailto:${SITE.email}`}
                      onClick={() =>
                        trackEvent("email_click", { place: "success" })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                    >
                      <Mail className="size-4" />
                      Escribir al correo
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(EMPTY);
                        setStatus("idle");
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-accent/5"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-fog">
                      Nombre del cliente
                      <input
                        required
                        value={form.name}
                        onChange={(event) =>
                          setForm({ ...form, name: event.target.value })
                        }
                        placeholder="Tu nombre y apellido"
                        className={FIELD}
                      />
                    </label>
                    <label className="block text-xs font-medium text-fog">
                      Correo o teléfono de contacto
                      <input
                        required
                        value={form.contact}
                        onChange={(event) =>
                          setForm({ ...form, contact: event.target.value })
                        }
                        placeholder="tu@correo.com o 999 999 999"
                        className={FIELD}
                      />
                    </label>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-fog">
                      Tipo de proyecto
                      <select
                        value={form.type}
                        onChange={(event) =>
                          setForm({ ...form, type: event.target.value })
                        }
                        className={`${FIELD} appearance-none`}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-medium text-fog">
                      Presupuesto aproximado{" "}
                      <span className="font-normal text-fog/70">(opcional)</span>
                      <select
                        value={form.budget}
                        onChange={(event) =>
                          setForm({ ...form, budget: event.target.value })
                        }
                        className={`${FIELD} appearance-none`}
                      >
                        <option value="">Selecciona un rango</option>
                        {BUDGETS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {highlight && (
                    <p className="mt-3 text-[11px] text-accent-soft">
                      Servicio seleccionado: {form.type}. Cuéntame un poco más
                      abajo.
                    </p>
                  )}

                  <label className="mt-4 block text-xs font-medium text-fog">
                    Breve descripción de tu idea
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(event) =>
                        setForm({ ...form, message: event.target.value })
                      }
                      placeholder="Vendo clases de yoga y quiero recibir reservas y pagos desde la web…"
                      className={`${FIELD} resize-none`}
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition-all hover:bg-accent-soft hover:shadow-[0_18px_40px_-20px_rgba(234,88,12,0.9)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Enviando tu solicitud…
                      </>
                    ) : (
                      <>
                        Quiero mi cotización
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="mt-3 rounded-xl border border-red-500/30 bg-red-500/5 px-3.5 py-2.5 text-center text-[11px] text-red-700"
                    >
                      No pudimos enviar el mensaje. Intenta de nuevo o escribe
                      al correo{" "}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="underline underline-offset-2"
                      >
                        {SITE.email}
                      </a>
                      .
                    </p>
                  )}

                  <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-fog/80">
                    <ShieldCheck className="size-3" />
                    Tus datos solo se usan para responderte. Nunca los comparto.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
