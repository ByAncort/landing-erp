"use client";

import { useEffect } from "react";

/**
 * Un solo IntersectionObserver para toda la página: marca con `data-visible` cada elemento
 * con `data-reveal` cuando entra en pantalla (la transición vive en globals.css).
 * Nunca un listener de scroll.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-visible", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}

