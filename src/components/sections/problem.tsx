import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { problema } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Problem() {
  return (
    <section id="problema" aria-labelledby="problema-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="problema-titulo"
          numero="01"
          etiqueta={problema.etiqueta}
          titulo={problema.titulo}
          texto={problema.texto}
        />

        <ol className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {problema.dolores.map((d, i) => (
            <li
              key={d.titulo}
              {...reveal(i * 120)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card p-6"
            >

              <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-line-strong pb-4 font-mono text-xs uppercase">
                <span className="text-ink-mute">Certificado de defunción</span>
                <span className="text-ink-mute">N° 0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-ink">{d.titulo}</h3>
              <p className="mt-4 text-ink-soft">{d.texto}</p>
              <p className="mt-8 flex items-center justify-between gap-4 pt-4 text-xs text-ink-mute">
                <span className="font-mono uppercase">Causa</span>
                <span
                  className={cn(
                    "rounded-md border-2 border-accent/70 px-2 py-1 font-mono font-medium tracking-wide text-accent uppercase",
                    "transition-transform duration-700 ease-fluid group-hover:scale-105",
                    i % 2 === 0 ? "-rotate-3 group-hover:-rotate-6" : "rotate-2 group-hover:rotate-6",
                  )}
                >
                  {d.causa}
                </span>
              </p>
            </li>
          ))}
        </ol>

        <p {...reveal()} className="mt-12 max-w-2xl text-lg text-ink-soft">
          {problema.cierre}
        </p>
      </div>
    </section>
  );
}
