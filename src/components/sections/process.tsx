import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PROCESS } from "@/lib/site";

export function Process() {
  return (
    <section id="proceso" className="relative px-5 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Cómo trabajaremos juntos"
            title="Cuatro pasos, cero incertidumbre"
            description="Sabes qué pasa en cada momento y cuánto cuesta antes de empezar. Nada de proyectos que se alargan sin fin."
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute top-[38px] right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
          <ol className="grid gap-8 md:grid-cols-4 md:gap-5">
            {PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.08}>
                <li className="relative">
                  <div className="flex items-center gap-3 md:flex-col md:items-start">
                    <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-elevated font-display text-sm font-bold text-accent shadow-[0_0_0_6px_var(--color-ink)]">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.14em] text-fog/70 uppercase md:mt-5">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold md:mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
