import { DemoForm } from "@/components/sections/demo-form";
import { Etiqueta } from "@/components/ui/section-heading";
import { demo, modulosContratables, site } from "@/content/site";
import { obtenerPlanes } from "@/lib/planes";
import { reveal } from "@/lib/reveal";

export async function Demo() {
  const planes = await obtenerPlanes();
  const agendaExterna = /^https?:\/\//.test(site.ctaUrl);

  return (
    <section id="demo" aria-labelledby="demo-titulo" className="px-4 pb-24 sm:px-6">
      <div
        {...reveal()}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-12 rounded-3xl border border-line-strong bg-card p-6 sm:p-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16"
      >
        <div>
          <Etiqueta numero="12">{demo.etiqueta}</Etiqueta>
          <h2 id="demo-titulo" className="mt-6 font-display text-5xl leading-none font-medium tracking-[-0.01em] text-ink sm:text-6xl">
            {demo.titulo}
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">{demo.texto}</p>
          {agendaExterna && (
            <p className="mt-6 text-ink-soft">
              ¿Prefieres elegir el horario?{" "}
              <a
                href={site.ctaUrl}
                target="_blank"
                rel="noopener"
                className="rounded-sm font-semibold text-accent underline underline-offset-4"
              >
                Agenda directamente
              </a>
              .
            </p>
          )}
        </div>

        <DemoForm
          planes={planes.map(({ codigo, nombre }) => ({ codigo, nombre }))}
          modulos={modulosContratables.map(({ id, nombre }) => ({ id, nombre }))}
          rangos={demo.rangosEmpleados}
          aviso={demo.aviso}
        />
      </div>
    </section>
  );
}
