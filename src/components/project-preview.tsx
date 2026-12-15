import Image from "next/image";
import type { Project } from "@/lib/site";

export function ProjectPreview({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
        <span className="size-2 rounded-full bg-red-400/70" />
        <span className="size-2 rounded-full bg-amber-400/70" />
        <span className="size-2 rounded-full bg-accent/60" />
        <div className="mx-auto flex items-center gap-1 rounded border border-line bg-surface px-2 py-0.5 text-[9px] text-fog">
          <span className="size-1 rounded-full bg-accent" />
          {project.domain}
        </div>
      </div>

      <div className={`relative ${compact ? "h-52" : "h-56 sm:h-64"}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
