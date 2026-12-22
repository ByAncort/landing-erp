import { CtaLink } from "@/components/ui/cta-link";
import { LapidaViva } from "@/components/ui/lapida-viva";
import { Screenshot } from "@/components/ui/screenshot";
import { hero } from "@/content/site";
import { reveal } from "@/lib/reveal";

/**
 * Hero con el tema Necro (copiado de landing-necro): tinta, resplandor de brasa y grano,
 * titular en Cormorant con el remate en cursiva, y la lápida viva como visual.
 *
 * Primeros segundos, pensados para captar a cualquiera y llevarlo a seguir bajando:
 * 1. El titular entra línea por línea y hace una pausa antes del remate ("cuadra solo.").
 * 2. La lápida entierra una planilla distinta cada pocos segundos (y al tocarla), con un brillo
 *    de brasa que respira detrás: movimiento lento y archivos que el visitante reconoce.
 * 3. El hero ocupa la pantalla completa y abajo siempre se ve "Desliza" con su línea animada,
 *    como en landing-necro. Justo al bajar aparece la captura del producto.
 */
export function Hero() {
  const ultima = hero.titulo.length - 1;
  // Retraso de entrada de cada línea del titular: la última espera un poco más, es el remate.
  const retrasoLinea = (i: number) => (i === ultima ? 750 : 150 + i * 200);

  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative overflow-x-clip">
      <div data-fondo-oscuro className="relative isolate flex min-h-svh flex-col bg-night pt-24">
        <Resplandor />
        {/* Marcador para el navbar: mientras se ve, la barra queda transparente */}
        <span data-tope aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 h-px" />

        <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-16 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="flex animate-rise items-center gap-3 text-xs font-medium tracking-[0.28em] text-night-soft uppercase">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-ember opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-ember" />
              </span>
              {hero.etiqueta}
            </p>

            <h1
              id="inicio-titulo"
              className="mt-8 max-w-[680px] font-display text-6xl leading-none font-medium tracking-[-0.02em] text-night-ink sm:text-7xl lg:text-8xl"
            >
              {hero.titulo.map((linea, i) =>
                i === ultima ? (
                  <em
                    key={i}
                    style={{ animationDelay: `${retrasoLinea(i)}ms` }}
                    className="block animate-rise font-normal text-night-ink/85 italic"
                  >
                    {linea}
                  </em>
                ) : (
                  <span key={i} style={{ animationDelay: `${retrasoLinea(i)}ms` }} className="block animate-rise">
                    {linea}
                  </span>
                ),
              )}
            </h1>

            <p className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-night-soft [animation-delay:1000ms]">
              {hero.subtitulo}
            </p>

            <div className="mt-10 flex animate-rise flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:1150ms]">
              <CtaLink variante="brillante" />
              <a
                href="#conectado"
                className="text-sm text-night-ink/70 underline-offset-4 transition-colors duration-700 ease-fluid hover:text-night-ink hover:underline"
              >
                Ver cómo funciona
              </a>
            </div>
            <p className="mt-6 animate-rise text-sm text-night-soft [animation-delay:1250ms]">{hero.microcopy}</p>
          </div>

          <LapidaViva lapidas={hero.lapidas} className="animate-rise [animation-delay:500ms]" />
        </div>

        <div className="mx-auto flex w-full max-w-6xl animate-rise items-center gap-10 border-t border-night-ink/10 px-4 py-6 text-xs tracking-[0.2em] text-night-soft uppercase [animation-delay:1400ms] sm:px-6">
          <ul aria-label="Incluido" className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {hero.prueba.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <span aria-hidden="true" className="ml-auto hidden shrink-0 items-center gap-3 sm:flex">
            {hero.desliza}
            <span className="relative block h-px w-10 overflow-hidden bg-night-ink/20">
              <span className="absolute inset-0 animate-desliza bg-night-ink" />
            </span>
          </span>
        </div>
      </div>

      <div className="relative pt-16">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div {...reveal()}>
            <Screenshot
              captura="tablero"
              className="inclinado origin-top border-night-line shadow-[0_40px_120px_rgb(179_32_44/0.22)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Resplandor de brasa abajo, luz fría arriba a la derecha y grano. Solo decorativo (del tema Necro). */
function Resplandor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_110%,rgba(179,32,44,0.32),transparent_70%)] claro:opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_85%_0%,rgba(236,231,220,0.07),transparent_70%)] claro:hidden" />
      <div className="grain absolute inset-0 opacity-[0.07] claro:hidden" />
    </div>
  );
}
