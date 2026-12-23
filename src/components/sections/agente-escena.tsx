"use client";

import { useEffect, useRef, useState } from "react";
import { CtaLink } from "@/components/ui/cta-link";
import { ParticleAgent, type ParticleAgentState } from "@/components/ui/particle-agent";
import { Etiqueta } from "@/components/ui/section-heading";
import { agente, hero } from "@/content/site";
import { cn } from "@/lib/utils";

const estados: ParticleAgentState[] = ["idle", ...agente.pasos.map((p) => p.estado as ParticleAgentState)];

/**
 * Hero y recorrido de la versión /agente en una sola escena. La figura queda fija mientras el
 * texto pasa, y cambia de estado con cada paso: lee, busca, analiza, responde y espera.
 *
 * Es una sola figura (un canvas) para toda la escena: cada una mueve unas 100 mil partículas.
 * En modo claro se invierte y queda como polvo de tinta sobre el fondo blanco.
 */
export function AgenteEscena() {
  const ref = useRef<HTMLDivElement>(null);
  // null hasta que haya JavaScript: así ningún paso queda atenuado si no llega a cargar.
  const [actual, setActual] = useState<number | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActual(Number((e.target as HTMLElement).dataset.paso));
        }
      },
      // La línea que decide el paso: el centro de la pantalla.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ref.current?.querySelectorAll("[data-paso]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const atenuado = (i: number) =>
    cn(
      "transition-opacity duration-700 ease-fluid motion-reduce:transition-none",
      actual !== null && actual !== i && "opacity-0 lg:opacity-10",
    );

  return (
    <div ref={ref} className="relative isolate overflow-x-clip bg-night">
      {/* Marcador para el navbar: mientras se ve, la barra queda transparente */}
      <span data-tope aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 h-px" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(179,32,44,0.28),transparent_70%)] lg:bg-[radial-gradient(42%_60%_at_74%_62%,rgba(179,32,44,0.3),transparent_70%)] claro:opacity-40" />
          <div className="grain absolute inset-0 opacity-[0.07] claro:hidden" />
          <ParticleAgent
            state={estados[actual ?? 0]}
            className="absolute inset-x-0 top-12 h-[48svh] bg-transparent lg:inset-y-0 lg:top-12 lg:right-0 lg:left-auto lg:h-auto lg:w-[60%] lg:[mask-image:linear-gradient(90deg,transparent,#000_22%)] claro:invert"
          />
        </div>
      </div>

      <section
        id="inicio"
        data-paso={0}
        aria-labelledby="inicio-titulo"
        className="mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-4 pt-[50svh] pb-12 sm:px-6 lg:justify-center lg:pt-24"
      >
        <div className={atenuado(0)}>
          <p className="flex animate-rise items-center gap-3 text-xs font-medium tracking-[0.28em] text-night-soft uppercase">
            <span aria-hidden="true" className="size-2 rounded-full bg-ember" />
            {agente.hero.etiqueta}
          </p>
          <h1
            id="inicio-titulo"
            className="mt-6 max-w-xl font-display text-5xl leading-none font-medium tracking-[-0.02em] text-night-ink sm:text-7xl lg:mt-8 lg:text-8xl"
          >
            <span className="block animate-rise [animation-delay:150ms]">{agente.hero.titulo[0]}</span>{" "}
            <em className="block animate-rise font-normal text-night-ink/85 italic [animation-delay:650ms]">
              {agente.hero.titulo[1]}
            </em>
          </h1>
          <p className="mt-6 max-w-md animate-rise leading-relaxed text-night-soft [animation-delay:900ms] sm:text-lg lg:mt-8">
            {agente.hero.subtitulo}
          </p>
          <div className="mt-8 flex animate-rise flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:1050ms] lg:mt-10">
            <CtaLink variante="brillante" />
            <a
              href="#ia"
              className="text-sm text-night-ink/70 underline-offset-4 transition-colors duration-700 ease-fluid hover:text-night-ink hover:underline"
            >
              {agente.hero.enlace}
            </a>
          </div>
          <p className="mt-6 hidden animate-rise text-sm text-night-soft [animation-delay:1150ms] sm:block">{hero.microcopy}</p>
        </div>
      </section>

      <section id="ia" aria-labelledby="ia-titulo" className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="ia-titulo" className="sr-only">
          {agente.pasosTitulo}
        </h2>
        <ol>
          {agente.pasos.map((p, i) => (
            <li
              key={p.estado}
              data-paso={i + 1}
              className="flex min-h-svh flex-col justify-end pt-[52svh] pb-16 lg:justify-center lg:py-24"
            >
              <div className={cn("max-w-md", atenuado(i + 1))}>
                <Etiqueta>{p.etiqueta}</Etiqueta>
                <h3 className="mt-6 font-display text-4xl leading-none font-medium tracking-[-0.01em] text-night-ink sm:text-6xl">
                  {p.titulo}
                </h3>
                <p className="mt-6 text-lg text-ink-soft">{p.texto}</p>
                {"datos" in p && p.datos && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.datos.map((d) => (
                      <li key={d} className="rounded-full bg-subtle px-3 py-1 font-mono text-xs text-ink-soft">
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
