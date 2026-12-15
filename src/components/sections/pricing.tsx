import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

// Precios ocultos por ahora. Para mostrarlos, vuelve a importar <Pricing />
// en src/app/page.tsx y a agregar el enlace en NAV_LINKS.
const PLANS = [
  {
    name: "Landing page",
    price: "$490",
    tagline: "Para validar una idea o promocionar un servicio.",
    features: [
      "Diseño de una página",
      "Versión móvil incluida",
      "Formulario y correo",
      "Entrega en 2 semanas",
    ],
    highlighted: false,
  },
  {
    name: "Web de negocio",
    price: "$1.190",
    tagline: "La opción que elige la mayoría de mis clientes.",
    features: [
      "Hasta 8 secciones",
      "Textos orientados a venta",
      "SEO técnico y analítica",
      "Panel para editar contenido",
      "Entrega en 3 semanas",
    ],
    highlighted: true,
  },
  {
    name: "Sistema a medida",
    price: "Desde $2.400",
    tagline: "Para procesos que una web normal no resuelve.",
    features: [
      "Análisis de tu proceso",
      "Base de datos y usuarios",
      "Paneles y reportes",
      "Soporte 3 meses",
    ],
    highlighted: false,
  },
] as const;

export function Pricing() {
  return (
    <section id="precios" className="relative px-5 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Precios"
            title="Precios claros desde el inicio"
            description="Pago 50% al empezar y 50% al entregar. El precio final se confirma en la propuesta, según el alcance de tu proyecto."
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-5 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08}>
              <article
                className={`relative flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${
                  plan.highlighted
                    ? "border-accent/40 bg-gradient-to-b from-accent/[0.1] via-elevated to-elevated shadow-[0_20px_60px_-30px_rgba(16,185,129,0.6)] lg:-mt-4"
                    : "border-line bg-white"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-bold tracking-wide text-ink uppercase">
                    <Sparkles className="size-3" /> Recomendado
                  </span>
                )}
                <h3 className="font-display text-base font-semibold">
                  {plan.name}
                </h3>
                <p className="mt-1.5 text-xs text-fog">{plan.tagline}</p>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-xs text-fog">USD</span>
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-fog"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent/15">
                        <Check className="size-2.5 text-accent" strokeWidth={4} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-accent text-ink hover:bg-accent-soft"
                      : "border border-line text-foreground hover:border-accent/40 hover:bg-accent/5"
                  }`}
                >
                  Cotizar este plan
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
