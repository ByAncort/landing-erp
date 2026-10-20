/** Atributos para que un elemento entre con el fade up pesado (ver RevealObserver), con retraso opcional. */
export function reveal(retrasoMs = 0) {
  return {
    "data-reveal": "",
    style: { "--reveal-delay": `${retrasoMs}ms` } as React.CSSProperties,
  };
}
