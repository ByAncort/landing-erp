/*
 * Modo claro / oscuro. Vive fuera de theme-toggle.tsx porque ese archivo es "use client":
 * un componente de servidor (layout.tsx) que importa un valor desde ahí recibe una referencia,
 * no el texto del script.
 */
export type Tema = "claro" | "oscuro";

/** Clave en localStorage. */
export const CLAVE_TEMA = "tema";

/**
 * Corre en el <head> antes de pintar: aplica el modo guardado o, si nunca se eligió, el del
 * sistema. Así no hay un destello oscuro al cargar en modo claro.
 */
export const scriptTema = `(function(){try{var t=localStorage.getItem("${CLAVE_TEMA}");if(t!=="claro"&&t!=="oscuro")t=matchMedia("(prefers-color-scheme: light)").matches?"claro":"oscuro";document.documentElement.setAttribute("data-tema",t)}catch(e){}})()`;
