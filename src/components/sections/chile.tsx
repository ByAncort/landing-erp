import { PendingBadge } from "@/components/ui/pending-badge";
import { Screenshot } from "@/components/ui/screenshot";
import { SectionHeading } from "@/components/ui/section-heading";
import { chile, visibles } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Chile() {
  return (
    <section id="impuestos" aria-labelledby="impuestos-titulo" className="border-y border-line bg-sunken py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="impuestos-titulo" numero="06" etiqueta={chile.etiqueta} titulo={chile.titulo} texto={chile.texto} />

        <div {...reveal()} className="mt-16">
          <Screenshot captura="f29" />
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {visibles(chile.items).map((item, i) => (
            <div key={item.titulo} {...reveal((i % 4) * 80)} className="border-t border-line-strong pt-6">
              <dt className="font-semibold text-ink">{item.titulo}</dt>
              <dd className="mt-2 text-sm text-ink-soft">
                {item.texto}
                <PendingBadge motivo={item.pendiente} className="mt-2 block w-max" />
              </dd>
            </div>
          ))}
        </dl>

        <div {...reveal()} className="mt-16 flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <ul aria-label="Indicadores económicos" className="flex flex-wrap gap-2">
            {chile.indicadores.map((ind) => (
              <li key={ind} className="rounded-full border border-line-strong px-3 py-1 font-mono text-sm text-ink">
                {ind}
              </li>
            ))}
          </ul>
          <p className="text-sm text-ink-soft">{chile.indicadoresTexto}</p>
        </div>
      </div>
    </section>
  );
}
