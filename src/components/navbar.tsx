"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href),
    ).filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-5xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          open ? "rounded-3xl" : "rounded-full"
        } ${
          scrolled || open
            ? "glass border-line bg-white/95 shadow-[0_10px_40px_-24px_rgba(11,21,18,0.4)] backdrop-blur-xl"
            : "border-line/70 bg-white/70 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 rounded-full pr-2 text-foreground"
          >
            <span className="relative size-8 shrink-0 overflow-hidden rounded-xl bg-surface ring-1 ring-line">
              <Image
                src="/uploads/miguelfoto.jpg"
                alt={`${SITE.name} — foto de perfil`}
                fill
                priority
                sizes="32px"
                className="object-cover object-[50%_28%]"
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              Info<span className="text-accent">Tec</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === link.href
                      ? "text-foreground"
                      : "text-fog hover:text-foreground"
                  }`}
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-line bg-black/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contacto"
              className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-all hover:bg-accent-soft hover:shadow-[0_16px_30px_-16px_rgba(234,88,12,0.9)] sm:inline-flex"
            >
              Cotizar mi web
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full border border-line text-foreground transition-colors hover:bg-black/5 md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden md:hidden"
            >
              <ul className="mt-3 flex flex-col gap-1 border-t border-line pt-3 pb-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-3 py-3 text-sm text-fog transition-colors hover:bg-black/5 hover:text-foreground"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4 opacity-50" />
                    </a>
                  </li>
                ))}
                <li className="mt-1">
                  <a
                    href="#contacto"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-full bg-accent px-4 py-3 text-sm font-semibold text-ink"
                  >
                    Cotizar mi web
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
