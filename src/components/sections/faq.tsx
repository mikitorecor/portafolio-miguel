"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { FAQ } from "@/lib/site";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="relative px-5 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Lo que todos me preguntan antes de empezar"
            description="Respuestas cortas y sin vueltas. Si te queda una duda, escríbeme y te contesto el mismo día."
          />
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {FAQ.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={item.q} delay={index * 0.06}>
                <div>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={`font-display text-sm font-semibold transition-colors sm:text-base ${
                          isOpen
                            ? "text-accent"
                            : "text-foreground group-hover:text-accent"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-accent/40 bg-accent/15 text-accent"
                            : "border-line text-fog group-hover:border-black/25 group-hover:text-foreground"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="size-3.5" />
                        ) : (
                          <Plus className="size-3.5" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pr-10 pb-6 text-sm leading-relaxed text-fog">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-xs text-fog">
            ¿Tienes otra duda?{" "}
            <a
              href="#contacto"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              Cuéntame tu proyecto
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
