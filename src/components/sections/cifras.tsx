import { NumeroRodante } from "@/components/ui/numero-rodante";
import { cifras } from "@/content/site";
import { reveal } from "@/lib/reveal";

/** Cifras del producto con odómetro: prueba concreta antes de entrar al argumento. */
export function Cifras() {
  return (
    <section aria-label="El producto en cifras" className="pt-24">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 px-4 sm:px-6 lg:grid-cols-4">
        {cifras.map((c, i) => (
          <div key={c.unidad} {...reveal(i * 100)} className="rounded-2xl border border-line bg-card p-6">
            <dt className="sr-only">
              {c.valor} {c.unidad}
            </dt>
            <dd aria-hidden="true" className="flex items-baseline gap-2">
              <NumeroRodante valor={c.valor} className="font-mono text-5xl font-medium tracking-tight text-ink" />
              <span className="text-sm font-semibold text-accent">{c.unidad}</span>
            </dd>
            <dd className="mt-4 text-sm text-ink-soft">{c.texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
