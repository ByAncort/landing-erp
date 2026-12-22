"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lapida } from "@/content/site";
import { cn } from "@/lib/utils";

const INTERVALO_MS = 4200;
const SALIDA_MS = 450;

/**
 * La lápida del hero entierra una planilla distinta cada pocos segundos, y también cuando se la
 * toca. El movimiento y reconocer el nombre de un archivo propio son lo que detiene la mirada.
 * Solo corre mientras está en pantalla; con movimiento reducido queda quieta en la primera.
 */
export function LapidaViva({ lapidas, className }: { lapidas: Lapida[]; className?: string }) {
  const [indice, setIndice] = useState(0);
  const [saliendo, setSaliendo] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const salida = useRef<ReturnType<typeof setTimeout>>(undefined);

  const siguiente = useCallback(() => {
    clearTimeout(salida.current);
    setSaliendo(true);
    salida.current = setTimeout(() => {
      setIndice((i) => (i + 1) % lapidas.length);
      setSaliendo(false);
    }, SALIDA_MS);
  }, [lapidas.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let reloj: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entrada]) => {
      clearInterval(reloj);
      if (entrada?.isIntersecting) reloj = setInterval(siguiente, INTERVALO_MS);
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      clearInterval(reloj);
      clearTimeout(salida.current);
    };
  }, [siguiente]);

  const { archivo, fechas, epitafio } = lapidas[indice] ?? lapidas[0];

  return (
    <figure ref={ref} className={cn("relative isolate mx-auto w-64 lg:mx-0", className)}>
      {/* Brasa que respira detrás de la lápida: el movimiento lento atrae la mirada sin cansar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/4 -z-10 mx-auto size-56 rounded-full bg-ember/50 blur-3xl motion-safe:animate-[breathe_6s_ease-in-out_infinite]"
      />

      <button
        type="button"
        onClick={siguiente}
        aria-label="Enterrar otra planilla"
        className="press block w-full -rotate-3 rounded-t-full rounded-b-lg bg-stone-ink px-6 pt-12 pb-8 text-center text-night shadow-[0_24px_80px_rgb(179_32_44/0.35)] hover:rotate-0"
      >
        <span aria-hidden="true" className="block font-display text-4xl font-medium">
          Q.E.P.D.
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "block transition-[opacity,filter,transform] duration-500 ease-fluid",
            saliendo ? "translate-y-2 opacity-0 blur-sm" : "translate-y-0 opacity-100 blur-0",
          )}
        >
          <span className="mt-6 block min-h-8 font-mono text-xs break-all">{archivo}</span>
          <span className="mt-2 block font-mono text-xs text-night/60">{fechas}</span>
          <span className="mx-auto mt-6 block h-px w-12 bg-night/20" />
          <span className="mt-6 block min-h-14 font-display text-lg text-night/75 italic">{epitafio}</span>
        </span>
      </button>
      {/* Los lectores de pantalla leen solo la primera; el cambio cada pocos segundos es decorativo */}
      <span className="sr-only">
        Lápida: {lapidas[0]?.archivo}, {lapidas[0]?.fechas}. {lapidas[0]?.epitafio}
      </span>
      <div aria-hidden="true" className="mx-auto mt-0 h-3 w-72 max-w-full -translate-x-4 rounded-full bg-night-line" />
      <figcaption aria-hidden="true" className="mt-4 text-center text-xs tracking-[0.2em] text-night-soft uppercase">
        Toca para enterrar otra
      </figcaption>
    </figure>
  );
}
