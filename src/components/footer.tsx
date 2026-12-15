"use client";

import { ArrowUp, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { NAV_LINKS, SITE, SOCIALS } from "@/lib/site";

// lucide-react removed brand icons, so these come from the official logos.
const ICONS = {
  Linkedin: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  ),
  Github: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
    </svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.1 1.37A5.9 5.9 0 0 0 .67 4.1C.37 4.87.17 5.75.11 7.02.05 8.3.04 8.71.04 12s.01 3.7.07 4.98c.06 1.27.26 2.15.56 2.92a5.9 5.9 0 0 0 1.37 2.1 5.9 5.9 0 0 0 2.1 1.38c.77.3 1.65.5 2.92.56C8.33 24 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.92-.56a5.9 5.9 0 0 0 2.1-1.37 5.9 5.9 0 0 0 1.38-2.1c.3-.77.5-1.65.56-2.92.06-1.28.07-1.69.07-4.98s-.01-3.7-.07-4.98c-.06-1.27-.26-2.15-.56-2.92a5.9 5.9 0 0 0-1.37-2.1A5.9 5.9 0 0 0 19.86.63c-.77-.3-1.65-.5-2.92-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
    </svg>
  ),
} as const;

const QUICK_LINKS = [
  ...NAV_LINKS,
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-5 pt-12 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-2.5">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-xl bg-surface ring-1 ring-line">
                <Image
                  src="/uploads/miguelfoto.jpg"
                  alt={`${SITE.name} — foto de perfil`}
                  fill
                  sizes="32px"
                  className="object-cover object-[50%_28%]"
                />
              </span>
              <span className="font-display text-sm font-semibold text-foreground">
                {SITE.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-fog">
              Diseño y desarrollo webs que venden, atraen clientes y se ven
              bien en cualquier pantalla. Hecho en Perú, para negocios de
              cualquier lugar.
            </p>
            <div className="mt-4 space-y-2 text-xs">
              <a
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("email_click", { place: "footer" })}
                className="flex items-center gap-2 font-medium text-accent underline-offset-4 hover:underline"
              >
                <Mail className="size-3.5" />
                {SITE.email}
              </a>
              <p className="flex items-center gap-2 text-fog">
                <Phone className="size-3.5" />
                {SITE.phoneDisplay}
              </p>
            </div>
          </div>

          <nav aria-label="Enlaces rápidos">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-fog/70 uppercase">
              Enlaces rápidos
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-fog">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-fog/70 uppercase">
              Redes profesionales
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-fog">
              {SOCIALS.map((social) => {
                const Icon = ICONS[social.icon as keyof typeof ICONS];
                return (
                  <li
                    key={social.label}
                    className="flex w-fit items-center gap-2"
                  >
                    <Icon />
                    {social.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[11px] text-fog/80 sm:flex-row sm:items-center">
          <p>© 2026 {SITE.name}. Todos los derechos reservados.</p>
          <div className="flex items-center gap-5">
            <span>Diseño y desarrollo web</span>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 transition-colors hover:border-accent/40 hover:text-foreground"
            >
              Volver arriba
              <ArrowUp className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
