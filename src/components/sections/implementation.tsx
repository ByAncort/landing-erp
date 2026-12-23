import { CtaLink } from "@/components/ui/cta-link";
import { Screenshot } from "@/components/ui/screenshot";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tachado } from "@/components/ui/tachado";
import { implementacion, site } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Implementation() {
  return (
    <section id="implementacion" aria-labelledby="implementacion-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="implementacion-titulo"
          numero="09"
          etiqueta={implementacion.etiqueta}
          titulo={implementacion.titulo}
          texto={
            <>
              {implementacion.texto}
              {implementacion.plazoEstimado && <> Plazo estimado: {implementacion.plazoEstimado}.</>}
            </>
          }
        />

        <ol className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {implementacion.pasos.map((p, i) => (
            <li key={p.titulo} {...reveal(i * 120)} className="rounded-2xl border border-line bg-card p-6">
              <span className="font-mono text-5xl text-accent/40">{i + 1}</span>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">{p.titulo}</h3>
              <p className="mt-2 text-ink-soft">{p.texto}</p>
            </li>
          ))}
        </ol>

        <div {...reveal()} className="mt-4 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">{implementacion.manual.titulo}</h3>
            <p className="mt-2 text-ink-soft">{implementacion.manual.texto}</p>
          </div>
          <CtaLink href={site.manualUrl} variante="secundario" className="shrink-0">
            {implementacion.manual.enlace}
          </CtaLink>
        </div>

        {/* Lo primero que ve el equipo cuando ya no hay planilla: la caja de las próximas semanas */}
        <div {...reveal()} className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs tracking-wide text-accent uppercase">Después del funeral</p>
            <Tachado
              className="mt-4 text-2xl font-semibold tracking-tight text-ink"
              antes="Cruzar siete planillas para adivinar la caja."
              despues="Ver cuánta caja tendrás en las próximas 13 semanas."
            />
            <p className="mt-4 text-ink-soft">
              La proyección suma lo que tienes por cobrar y resta lo que tienes que pagar, con lo que ya registraste.
            </p>
          </div>
          <Screenshot captura="caja" sizes="(min-width: 1024px) 760px, 100vw" />
        </div>
      </div>
    </section>
  );
}
