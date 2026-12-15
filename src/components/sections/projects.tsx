"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Maximize2 } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectModal } from "@/components/project-modal";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/section-heading";
import { trackEvent } from "@/lib/analytics";
import {
  PROJECTS,
  PROJECT_FILTERS,
  type Project,
  type ProjectType,
} from "@/lib/site";

export function Projects() {
  const [filter, setFilter] = useState<ProjectType>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  const projects = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.type === filter),
    [filter],
  );

  return (
    <section id="proyectos" className="relative px-5 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Proyectos"
            title="Proyectos destacados"
            description="Negocios reales con un objetivo claro. Mira qué necesitaban y cómo la web los ayudó a vender más."
          />
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-fog transition-colors hover:border-black/20 hover:text-foreground"
          >
            Quiero un proyecto así
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar proyectos"
          className="mt-10 flex w-full gap-1 overflow-x-auto rounded-full border border-line bg-black/[0.02] p-1.5 [scrollbar-width:none] sm:w-auto sm:inline-flex [&::-webkit-scrollbar]:hidden"
        >
          {PROJECT_FILTERS.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(item.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                  isActive ? "text-ink" : "text-fog hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className={`mt-8 grid gap-5 ${
            projects.length === 1
              ? "mx-auto max-w-2xl md:grid-cols-1"
              : "md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, scale: 0.96, y: -10 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-black/[0.015] p-3 transition-colors duration-300 hover:border-black/15 sm:p-4"
              >
                <div className="relative">
                  <div className="transition-transform duration-500 group-hover:scale-[1.015]">
                    <ProjectPreview project={project} compact />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-2 pt-5 pb-2 sm:px-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent-soft">
                      {project.category}
                    </span>
                    <span className="text-[11px] tracking-[0.12em] text-fog uppercase">
                      {project.client} · {project.delivery}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-balance-pretty">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="rounded-md border border-line bg-black/[0.03] px-2 py-1 text-[10px] text-fog"
                      >
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-accent/5"
                    >
                      <Maximize2 className="size-3.5" />
                      Ver detalles del proyecto
                    </button>
                    {"demoUrl" in project && project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("project_demo_click", {
                            project: project.id,
                          })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-accent-soft"
                      >
                        <ExternalLink className="size-3.5" />
                        Ver demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
