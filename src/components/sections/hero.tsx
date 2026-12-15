"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Search,
  Smartphone,
  Star,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";

const ease = [0.22, 1, 0.36, 1] as const;

const TRUST = [
  {
    icon: Zap,
    title: "Carga en < 1 segundo",
    detail: "Rápida incluso con mala conexión",
  },
  {
    icon: Smartphone,
    title: "Diseño 100% adaptable",
    detail: "Se ve perfecta en el celular",
  },
  {
    icon: Search,
    title: "Optimizado para Google",
    detail: "Lista para el SEO y las búsquedas",
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  const float = (distance: number, duration: number) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-5 pt-32 pb-14 sm:pt-40 sm:pb-20"
    >
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -right-32 h-[380px] w-[380px] rounded-full bg-electric/[0.08] blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <motion.div {...fade(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.08] px-3.5 py-1.5 text-xs font-medium text-accent-soft">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                Disponible para nuevos proyectos
              </span>
            </motion.div>

            <motion.h1
              {...fade(0.08)}
              className="mt-6 font-display text-[2.1rem] leading-[1.1] font-bold text-balance-pretty sm:text-5xl lg:text-[3.35rem]"
            >
              Transformo tu idea en una web que{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="bg-gradient-to-r from-amber-500 via-accent to-orange-700 bg-clip-text text-transparent">
                  vende
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-accent/50"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C48 3 120 2 218 6"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              y atrae clientes.
            </motion.h1>

            <motion.p
              {...fade(0.16)}
              className="mt-6 max-w-xl text-base leading-relaxed text-balance-pretty text-fog sm:text-lg"
            >
              Diseño y desarrollo landing pages rápidas, tiendas online y sitios
              corporativos a medida, optimizados para Google y listos para
              convertir visitas en ventas.
            </motion.p>

            <motion.div
              {...fade(0.24)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#contacto"
                onClick={() =>
                  trackEvent("cta_click", {
                    place: "hero",
                    label: "Quiero mi página web",
                  })
                }
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-sm font-semibold text-ink shadow-[0_18px_40px_-20px_rgba(234,88,12,0.9)] transition-all hover:bg-accent-soft hover:shadow-[0_20px_44px_-16px_rgba(234,88,12,0.75)]"
              >
                Quiero mi página web
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#proyectos"
                onClick={() =>
                  trackEvent("cta_click", {
                    place: "hero",
                    label: "Ver ejemplos reales",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-accent/40 hover:bg-accent/5"
              >
                Ver ejemplos reales
                <ArrowUpRight className="size-4 opacity-70" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute inset-8 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-accent/20 via-transparent to-electric/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_80px_-40px_rgba(11,21,18,0.45)]">
              <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                <span className="size-2.5 rounded-full bg-red-400/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-accent/70" />
                <div className="mx-auto flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1 text-[10px] text-fog">
                  <BadgeCheck className="size-3 text-accent" />
                  peruviantours.pe
                </div>
              </div>

              <div className="relative aspect-[16/11]">
                <Image
                  src="/peruvian-tours.webp"
                  alt="Portada de la web Peruvian Tours: vista de Machu Picchu con el título Viaje a cada rincón del Perú"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <motion.div
              {...float(8, 6)}
              className="absolute -bottom-7 -left-4 hidden items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(11,21,18,0.5)] sm:-left-8 sm:flex"
            >
              <span className="grid size-8 place-items-center rounded-full bg-accent/12">
                <Zap className="size-4 text-accent" />
              </span>
              <div>
                <p className="font-display text-xs font-semibold text-foreground">
                  Carga en 0.9 s
                </p>
                <p className="text-[10px] text-fog">Medido en celular</p>
              </div>
            </motion.div>

            <motion.div
              {...float(10, 7)}
              className="absolute -top-4 -right-2 hidden rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(11,21,18,0.5)] sm:-right-5 sm:block"
            >
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-3 fill-accent text-accent"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <p className="mt-1 font-display text-xs font-semibold text-foreground">
                5.0 en reseñas
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.ul
          {...fade(0.34)}
          className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 sm:grid-cols-3"
        >
          {TRUST.map((item) => (
            <li
              key={item.title}
              className="flex items-center gap-3 bg-white px-5 py-4 transition-colors hover:bg-surface"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                <item.icon className="size-4.5" strokeWidth={1.9} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="text-xs text-fog">{item.detail}</p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
