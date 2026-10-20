import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { CtaLink } from "@/components/ui/cta-link";
import { Screenshot } from "@/components/ui/screenshot";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative overflow-x-clip pt-40 sm:pt-48">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="animate-rise font-mono text-xs tracking-wide text-accent uppercase">{hero.etiqueta}</p>

          <h1
            id="inicio-titulo"
            className="text-hero mt-6 max-w-[680px] animate-rise text-5xl font-semibold tracking-tight [animation-delay:100ms] sm:text-6xl lg:text-7xl"
          >
            {hero.titulo.map((linea, i) => (
              <span key={i} className="block pb-1">
                {linea}
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-[680px] animate-rise text-lg text-ink-soft [animation-delay:250ms]">{hero.subtitulo}</p>

          <div className="mt-10 animate-rise [animation-delay:400ms]">
            <CtaLink />
          </div>

          <ul
            aria-label="Incluido"
            className="mt-12 flex animate-rise flex-wrap gap-x-6 gap-y-3 text-sm text-ink-soft [animation-delay:550ms]"
          >
            {hero.prueba.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle aria-hidden="true" weight="fill" className="size-4 text-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Lapida />
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <div className="animate-rise [animation-delay:700ms]">
          <Screenshot captura="tablero" prioridad className="inclinado origin-top shadow-[0_40px_120px_rgb(124_58_237/0.14)]" />
        </div>
      </div>
    </section>
  );
}

/** La lápida de la planilla: el remate visual del titular. */
function Lapida() {
  const { archivo, fechas, epitafio } = hero.lapida;
  return (
    <figure
      aria-label={`Lápida: ${archivo}, ${fechas}. ${epitafio}`}
      className="mx-auto w-64 animate-rise [animation-delay:500ms] lg:mx-0 lg:mb-6"
    >
      <div className="press -rotate-3 rounded-t-full rounded-b-lg bg-stone px-6 pt-12 pb-8 text-center text-stone-ink shadow-[0_24px_64px_rgb(23_21_15/0.25)] hover:rotate-0">
        <p aria-hidden="true" className="text-3xl font-semibold tracking-tight">
          Q.E.P.D.
        </p>
        <p aria-hidden="true" className="mt-6 font-mono text-xs break-all">
          {archivo}
        </p>
        <p aria-hidden="true" className="mt-2 font-mono text-xs text-stone-ink/60">
          {fechas}
        </p>
        <div aria-hidden="true" className="mx-auto mt-6 h-px w-12 bg-stone-ink/30" />
        <p aria-hidden="true" className="mt-6 text-sm">
          {epitafio}
        </p>
      </div>
      <div aria-hidden="true" className="mx-auto mt-0 h-3 w-72 max-w-full -translate-x-4 rounded-full bg-subtle" />
    </figure>
  );
}
