"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ProjectPreview } from "@/components/project-preview";
import type { Project, ProjectType } from "@/lib/site";

const SERVICE_BY_TYPE: Record<ProjectType, string> = {
  all: "Landing Page",
  negocios: "Web de Negocio",
};

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-elevated shadow-2xl shadow-black/40 sm:rounded-3xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-elevated/95 px-5 py-4 backdrop-blur sm:px-7">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-accent-soft uppercase">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 max-w-lg font-display text-lg leading-snug font-semibold sm:text-xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalles"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-fog transition-colors hover:bg-black/5 hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-6 sm:px-7">
              <ProjectPreview project={project} compact />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-foreground">
                    El problema
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-foreground">
                    La solución
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-black/[0.02] p-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-bold text-accent-soft">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-fog">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-black/[0.03] px-2.5 py-1 text-xs text-fog">
                  <Clock className="size-3 text-accent" />
                  Entregado en {project.delivery}
                </span>
                {project.benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-black/[0.03] px-2.5 py-1 text-xs text-fog"
                  >
                    <Check className="size-3 text-accent" strokeWidth={3} />
                    {benefit}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 border-t border-line pt-5 sm:flex-row">
                <a
                  href="#contacto"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("select-service", {
                        detail: SERVICE_BY_TYPE[project.type],
                      }),
                    );
                    onClose();
                  }}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                >
                  Quiero algo así
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                {"demoUrl" in project && project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-accent/5"
                  >
                    <ExternalLink className="size-4" />
                    Ver demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
