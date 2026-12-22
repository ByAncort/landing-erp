"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useSyncExternalStore } from "react";
import { CLAVE_TEMA, type Tema } from "@/lib/tema";
import { cn } from "@/lib/utils";

function leerTema(): Tema {
  return document.documentElement.getAttribute("data-tema") === "claro" ? "claro" : "oscuro";
}

function suscribir(avisar: () => void) {
  const mo = new MutationObserver(avisar);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
  return () => mo.disconnect();
}

function guardado(): string | null {
  try {
    return localStorage.getItem(CLAVE_TEMA);
  } catch {
    return null;
  }
}

/** Botón del navbar para cambiar entre modo claro y oscuro. El ícono gira al cambiar. */
export function ThemeToggle({ className }: { className?: string }) {
  // En el servidor no se sabe el modo: se asume oscuro y React corrige al hidratar.
  const tema = useSyncExternalStore(suscribir, leerTema, () => "oscuro" as Tema);
  const siguiente: Tema = tema === "claro" ? "oscuro" : "claro";

  // Mientras la persona no elija, la página sigue los cambios del sistema en vivo.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const alCambiar = (e: MediaQueryListEvent) => {
      if (!guardado()) document.documentElement.setAttribute("data-tema", e.matches ? "claro" : "oscuro");
    };
    mq.addEventListener("change", alCambiar);
    return () => mq.removeEventListener("change", alCambiar);
  }, []);

  function cambiar() {
    document.documentElement.setAttribute("data-tema", siguiente);
    try {
      localStorage.setItem(CLAVE_TEMA, siguiente);
    } catch {
      // Sin almacenamiento (modo privado estricto): el cambio vale solo para esta visita.
    }
  }

  const icono = "absolute size-5 transition-[opacity,rotate,scale] duration-700 ease-fluid";

  return (
    <button
      type="button"
      onClick={cambiar}
      aria-label={`Cambiar a modo ${siguiente}`}
      title={`Modo ${siguiente}`}
      className={cn(
        "press relative grid size-10 place-items-center rounded-full text-ink-mute hover:bg-ink/5 hover:text-ink",
        className,
      )}
    >
      <Sun aria-hidden="true" className={cn(icono, tema === "claro" ? "scale-50 -rotate-90 opacity-0" : "opacity-100")} />
      <Moon aria-hidden="true" className={cn(icono, tema === "claro" ? "opacity-100" : "scale-50 rotate-90 opacity-0")} />
    </button>
  );
}
