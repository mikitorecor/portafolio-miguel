import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-black/[0.03] px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-fog uppercase">
        <span className="size-1 rounded-full bg-accent" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl leading-tight font-bold text-balance-pretty sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-balance-pretty text-fog sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
