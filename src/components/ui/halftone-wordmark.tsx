"use client";

import { useEffect, useRef } from "react";

/**
 * Marca gigante en semitono, cortada por el borde inferior (inspiración: 21st.dev
 * "Halftone Wordmark Footer"). Los puntos se apartan del puntero con resortes y se tiñen
 * de brasa al moverse. Solo anima mientras está en pantalla y algo se mueve. El color de reposo
 * es el del texto del tema (--color-ink), así que funciona en modo claro y oscuro.
 */
export function HalftoneWordmark({ texto, className }: { texto: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PASO = 8;
    const RADIO_MAX = PASO * 0.42;
    const ALCANCE = 96;

    type Punto = { x: number; y: number; r: number; ox: number; oy: number; vx: number; vy: number };
    let puntos: Punto[] = [];
    let ancho = 0;
    let alto = 0;
    let dpr = 1;
    let puntero: { x: number; y: number } | null = null;
    let raf = 0;
    let visible = false;
    // Color de reposo (texto del tema) y de movimiento (brasa)
    let base: [number, number, number] = [236, 231, 220];
    const BRASA: [number, number, number] = [179, 32, 44];

    function leerColor() {
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--color-ink").trim();
      const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
      if (m) base = [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
    }

    function construir() {
      const familia = getComputedStyle(document.body).fontFamily;
      ancho = canvas!.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Tamaño de letra que ocupa todo el ancho; el lienzo corta la parte baja de las letras.
      const medir = document.createElement("canvas").getContext("2d")!;
      medir.font = `600 100px ${familia}`;
      const tam = Math.floor((ancho * 0.98 * 100) / medir.measureText(texto).width);
      alto = Math.round(tam * 0.62);

      canvas!.width = ancho * dpr;
      canvas!.height = alto * dpr;
      canvas!.style.height = `${alto}px`;

      // Máscara de la palabra en un lienzo aparte para muestrear la cobertura de cada celda.
      const off = document.createElement("canvas");
      off.width = ancho;
      off.height = alto;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.font = `600 ${tam}px ${familia}`;
      o.textAlign = "center";
      o.textBaseline = "alphabetic";
      o.letterSpacing = `${-tam * 0.04}px`;
      o.fillText(texto, ancho / 2, tam * 0.78);
      const datos = o.getImageData(0, 0, ancho, alto).data;

      puntos = [];
      for (let y = PASO / 2; y < alto; y += PASO) {
        for (let x = PASO / 2; x < ancho; x += PASO) {
          let suma = 0;
          for (const [dx, dy] of [[-2, -2], [2, -2], [0, 0], [-2, 2], [2, 2]]) {
            const px = Math.min(ancho - 1, Math.max(0, Math.round(x + dx)));
            const py = Math.min(alto - 1, Math.max(0, Math.round(y + dy)));
            suma += datos[(py * ancho + px) * 4 + 3];
          }
          const cobertura = suma / (5 * 255);
          if (cobertura > 0.08) puntos.push({ x, y, r: RADIO_MAX * Math.sqrt(cobertura), ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }
      dibujar();
    }

    function dibujar() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, ancho, alto);
      for (const p of puntos) {
        const t = Math.min(1, Math.hypot(p.ox, p.oy) / 14);
        // color del texto → brasa según cuánto se desplazó
        const r = Math.round(base[0] + (BRASA[0] - base[0]) * t);
        const g = Math.round(base[1] + (BRASA[1] - base[1]) * t);
        const b = Math.round(base[2] + (BRASA[2] - base[2]) * t);
        ctx!.fillStyle = `rgba(${r},${g},${b},${0.14 + 0.76 * t})`;
        ctx!.beginPath();
        ctx!.arc(p.x + p.ox, p.y + p.oy, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function paso() {
      let enMovimiento = false;
      for (const p of puntos) {
        let tx = 0;
        let ty = 0;
        if (puntero) {
          const dx = p.x - puntero.x;
          const dy = p.y - puntero.y;
          const d = Math.hypot(dx, dy);
          if (d < ALCANCE && d > 0.01) {
            const fuerza = (1 - d / ALCANCE) ** 2 * 22;
            tx = (dx / d) * fuerza;
            ty = (dy / d) * fuerza;
          }
        }
        // resorte amortiguado hacia el desplazamiento objetivo
        p.vx = (p.vx + (tx - p.ox) * 0.14) * 0.76;
        p.vy = (p.vy + (ty - p.oy) * 0.14) * 0.76;
        p.ox += p.vx;
        p.oy += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.ox - tx) + Math.abs(p.oy - ty) > 0.05) enMovimiento = true;
      }
      dibujar();
      raf = enMovimiento && visible ? requestAnimationFrame(paso) : 0;
    }

    const despertar = () => {
      if (!raf && visible && !reducir) raf = requestAnimationFrame(paso);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      puntero = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      despertar();
    };
    const onLeave = () => {
      puntero = null;
      despertar();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) despertar();
    });
    io.observe(canvas);

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(construir);
    });

    document.fonts.ready.then(() => {
      leerColor();
      construir();
      ro.observe(canvas);
    });

    // Al cambiar entre claro y oscuro se relee el color y se redibuja
    const tema = new MutationObserver(() => {
      leerColor();
      dibujar();
    });
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      io.disconnect();
      ro.disconnect();
      tema.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [texto]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
