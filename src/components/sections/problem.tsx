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
              className="flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-700 ease-fluid hover:border-line-strong"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-line-strong pb-4 font-mono text-xs uppercase">
                <span className="text-ink-mute">Certificado N° 0{i + 1}</span>
                <span className="text-accent">{d.causa}</span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-ink">{d.titulo}</h3>
              <p className="mt-4 text-ink-soft">{d.texto}</p>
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
