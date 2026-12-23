"use client";

import { useEffect } from "react";

/**
 * Los enlaces internos (#demo, #inventario…) bajan a su sección sin dejar el # en la barra de
 * direcciones. El href se mantiene: funciona sin JavaScript y al abrir en otra pestaña.
 */
export function AnclasLimpias() {
  useEffect(() => {
    const quitarHash = () => {
      if (!location.hash) return;
      // Cambiar la dirección corta el scroll suave del navegador: se llega a la sección de una vez.
      const destino = document.getElementById(location.hash.slice(1));
      history.replaceState(history.state, "", location.pathname + location.search);
      destino?.scrollIntoView({ behavior: "instant" });
    };

    const alHacerClic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const enlace = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const destino = enlace && document.getElementById(enlace.hash.slice(1));
      if (!destino) return;
      e.preventDefault();

      // En el siguiente turno, cuando el menú móvil ya se cerró y devolvió el scroll a la página.
      setTimeout(() => {
        destino.scrollIntoView();
        // Igual que un ancla nativa: el teclado y el lector de pantalla siguen desde la sección.
        if (!destino.hasAttribute("tabindex")) {
          destino.tabIndex = -1;
          destino.style.outline = "none";
          destino.addEventListener(
            "blur",
            () => {
              destino.removeAttribute("tabindex");
              destino.style.outline = "";
            },
            { once: true },
          );
        }
        destino.focus({ preventScroll: true });
      });
    };

    // Enlace compartido con #: se baja a la sección al terminar de cargar y se limpia.
    if (document.readyState === "complete") quitarHash();
    else window.addEventListener("load", quitarHash, { once: true });
    window.addEventListener("hashchange", quitarHash);
    document.addEventListener("click", alHacerClic);
    return () => {
      window.removeEventListener("load", quitarHash);
      window.removeEventListener("hashchange", quitarHash);
      document.removeEventListener("click", alHacerClic);
    };
  }, []);

  return null;
}
