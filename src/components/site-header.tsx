"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { botonPrimario } from "@/components/ui/cta-link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; texto: string };

const retrasos = ["delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350", "delay-400"];

/**
 * Barra con el estilo de landing-necro: NECRONET espaciado a la izquierda, enlaces en ceniza
 * y el botón como cápsula de borde fino. Transparente sobre el hero y tinta translúcida con
 * borde en cuanto se baja. La sección actual se marca con una línea de brasa bajo el enlace.
 */
export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const [abierto, setAbierto] = useState(false);
  const [actual, setActual] = useState<string | null>(null);
  const [sobreOscuro, setSobreOscuro] = useState(true);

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
    // Toda la página es oscura: la barra es transparente solo mientras se está arriba del todo
    // (marcador [data-tope] del hero). Apenas el contenido pasa por debajo, toma fondo y borde.
    const tope = document.querySelector("[data-tope]");
    if (!tope) {
      // Página sin marcador: la barra parte con fondo (en el próximo cuadro, fuera del render del efecto).
      const id = requestAnimationFrame(() => setSobreOscuro(false));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => setSobreOscuro(Boolean(e?.isIntersecting)));
    io.observe(tope);
    return () => io.disconnect();
  }, []);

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

  const oscuro = sobreOscuro && !abierto;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Fondo de la barra en su propia capa: un backdrop-filter en <header> encerraría al menú móvil */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 border-b transition-colors duration-700 ease-fluid",
          oscuro ? "border-transparent bg-transparent" : "border-line bg-canvas/80 backdrop-blur-xl",
        )}
      />

      <div className="relative z-10 mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-6">
        <a href="#inicio" className="rounded-md" onClick={() => setAbierto(false)}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="mx-auto hidden h-full lg:block">
          <ul className="flex h-full items-center gap-8">
            {nav.map((item) => (
              <li key={item.href} className="h-full">
                <a
                  href={item.href}
                  aria-current={actual === item.href ? "location" : undefined}
                  className={cn(
                    "relative flex h-full items-center text-sm text-ink-mute transition-colors duration-700 ease-fluid hover:text-ink aria-[current]:text-ink",
                    "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-700 after:ease-fluid aria-[current]:after:scale-x-100",
                  )}
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <a
            href={site.ctaUrl}
            className="press hidden rounded-full border border-ink/20 px-4 py-2 text-sm text-ink hover:border-ink/50 hover:bg-ink/5 sm:inline-flex"
          >
            {site.ctaTexto}
          </a>
          <button
            type="button"
            className={cn(
              "press relative grid size-10 place-items-center rounded-full hover:bg-ink/5 lg:hidden",
            )}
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
          "fixed inset-0 bg-canvas/90 backdrop-blur-3xl transition-opacity duration-700 ease-fluid lg:hidden",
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
                    "block py-2 font-display text-5xl font-medium text-ink transition-all duration-700 ease-fluid aria-[current]:text-accent",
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
