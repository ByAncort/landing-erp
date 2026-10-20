"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { botonPrimario } from "@/components/ui/cta-link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; texto: string };

const retrasos = ["delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350", "delay-400"];

export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const [abierto, setAbierto] = useState(false);
  const [actual, setActual] = useState<string | null>(null);

  // Sección actual: IntersectionObserver sobre las secciones del menú, nunca un listener de scroll.
  useEffect(() => {
    const secciones = nav
      .map((n) => document.querySelector(n.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secciones.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [nav]);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setAbierto(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [abierto]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4">
      <div className="pointer-events-auto relative z-10 mx-auto mt-6 flex w-max max-w-full items-center gap-6 rounded-full border border-line-strong/70 bg-canvas/70 py-2 pr-2 pl-4 shadow-[0_8px_32px_rgb(23_21_15/0.08)] backdrop-blur-xl">
        <a href="#inicio" className="rounded-full" onClick={() => setAbierto(false)}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={actual === item.href ? "location" : undefined}
                  className="press block rounded-full px-3 py-2 text-sm text-ink-soft hover:text-ink aria-[current]:bg-subtle aria-[current]:text-ink"
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.ctaUrl} className={cn(botonPrimario, "hidden px-4 text-sm sm:inline-flex")}>
            {site.ctaTexto}
          </a>
          <button
            type="button"
            className="press relative grid size-10 place-items-center rounded-full hover:bg-subtle lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            {/* Dos líneas que rotan hasta formar una X: nunca desaparecen */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-700 ease-fluid",
                abierto ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-700 ease-fluid",
                abierto ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        inert={!abierto}
        className={cn(
          "fixed inset-0 bg-white/80 backdrop-blur-3xl transition-opacity duration-700 ease-fluid lg:hidden",
          abierto ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav aria-label="Menú móvil" className="flex h-full flex-col justify-center px-6 pt-24 pb-12">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  onClick={() => setAbierto(false)}
                  aria-current={actual === item.href ? "location" : undefined}
                  className={cn(
                    "block py-2 text-4xl font-semibold tracking-tight text-ink transition-all duration-700 ease-fluid aria-[current]:text-accent",
                    abierto ? cn("translate-y-0 opacity-100", retrasos[i]) : "translate-y-12 opacity-0",
                  )}
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.ctaUrl}
            onClick={() => setAbierto(false)}
            className={cn(
              botonPrimario,
              "mt-12 py-3 transition-all duration-700 ease-fluid",
              abierto ? cn("translate-y-0 opacity-100", retrasos[nav.length] ?? "delay-500") : "translate-y-12 opacity-0",
            )}
          >
            {site.ctaTexto}
          </a>
        </nav>
      </div>
    </header>
  );
}
