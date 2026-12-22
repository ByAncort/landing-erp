"use client";

import { useEffect, useRef } from "react";

/**
 * Frase grande que se enciende palabra por palabra, en orden de lectura, a medida que
 * cada palabra cruza la línea de activación (60% de la pantalla). Un IntersectionObserver por palabra.
 */
export function TaglineReveal({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const palabras = texto.split(" ");

  useEffect(() => {
    const spans = ref.current?.querySelectorAll<HTMLSpanElement>(".lema-palabra");
    if (!spans) return;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          // Encendida si cruzó la línea (está dentro o ya pasó hacia arriba)
          const on = e.isIntersecting || e.boundingClientRect.top < 0;
          e.target.toggleAttribute("data-on", on);
        }
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    spans.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-label="Lema" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p
          ref={ref}
          className="max-w-[680px] font-display text-5xl leading-tight font-medium sm:text-6xl lg:max-w-4xl lg:text-7xl"
        >
          {palabras.map((p, i) => (
            <span key={i}>
              <span className="lema-palabra">{p}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
