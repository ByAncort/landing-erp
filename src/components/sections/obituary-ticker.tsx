import { obituarios } from "@/content/site";

/** Cinta de obituarios: planillas que cualquier pyme reconoce, tachadas. Decorativa. */
export function ObituaryTicker() {
  const fila = (oculta: boolean) => (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {obituarios.map((o) => (
        <li key={o} className="flex items-center gap-3 font-mono text-sm whitespace-nowrap text-ink-mute">
          <span aria-hidden="true" className="text-accent">
            †
          </span>
          <span className="line-through decoration-ink-mute/60">{o}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="En memoria de las planillas" className="mt-24 border-y border-line bg-card py-4">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 sm:px-6">
        <p className="shrink-0 font-mono text-xs tracking-wide text-ink-soft uppercase">En memoria de</p>
        <div className="relative flex min-w-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex animate-ticker">
            {fila(false)}
            {fila(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
