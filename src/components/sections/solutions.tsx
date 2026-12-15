"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  LayoutDashboard,
  Rocket,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SOLUTIONS } from "@/lib/site";

const ICONS: Record<string, LucideIcon> = {
  Rocket,
  Building2,
  ShoppingBag,
  LayoutDashboard,
};

const SPANS = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
] as const;

export function Solutions() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="servicios" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="Soluciones web"
            title="No hace falta saber de código. Cuéntame qué necesita tu negocio."
            description="Cada negocio pide algo distinto. Elige la solución que más se parece a lo que necesitas y yo me encargo del resto."
          />
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SOLUTIONS.map((solution, index) => {
            const Icon = ICONS[solution.icon] ?? Rocket;

            return (
              <motion.article
                key={solution.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                  SPANS[index]
                } ${
                  solution.highlighted
                    ? "border-accent/30 bg-gradient-to-br from-accent/[0.1] via-elevated to-elevated hover:border-accent/50 hover:shadow-[0_24px_70px_-40px_rgba(16,185,129,0.8)]"
                    : "border-line bg-black/[0.015] hover:border-black/20 hover:bg-black/[0.03]"
                }`}
              >
                <div className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl border transition-colors ${
                      solution.highlighted
                        ? "border-accent/30 bg-accent/15 text-accent-soft"
                        : "border-line bg-ink/60 text-accent group-hover:bg-accent/10"
                    }`}
                  >
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-black/[0.03] px-2.5 py-1 text-[10px] font-medium text-fog">
                    <Clock className="size-3 text-accent" />
                    {solution.delivery}
                  </span>
                </div>

                <h3 className="mt-5 max-w-sm font-display text-xl font-semibold text-balance-pretty">
                  {solution.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-fog">
                  <span className="font-medium text-foreground/90">
                    Ideal para:{" "}
                  </span>
                  {solution.idealFor}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {solution.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-fog"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent/15">
                        <Check className="size-2.5 text-accent" strokeWidth={4} />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("select-service", {
                        detail: solution.formValue,
                      }),
                    )
                  }
                  className={`group/btn mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    solution.highlighted
                      ? "bg-accent text-ink hover:bg-accent-soft hover:shadow-[0_0_30px_-8px_rgba(16,185,129,0.9)]"
                      : "border border-line text-foreground hover:border-accent/40 hover:bg-accent/10 hover:text-accent-soft"
                  }`}
                >
                  Consultar este servicio
                  <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-fog">
          ¿No sabes cuál elegir?{" "}
          <a
            href="#contacto"
            className="font-medium text-accent-soft underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
          >
            Escríbeme y te oriento sin costo
          </a>
          .
        </p>
      </div>
    </section>
  );
}
