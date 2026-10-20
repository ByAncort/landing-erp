import { ArrowRight, Warning } from "@phosphor-icons/react/dist/ssr";
import { NumeroRodante } from "@/components/ui/numero-rodante";
import { SectionHeading } from "@/components/ui/section-heading";
import { inventario } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Inventory() {
  return (
    <section id="inventario" aria-labelledby="inventario-titulo" className="border-y border-line bg-sunken py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="inventario-titulo"
          numero="03"
          etiqueta={inventario.etiqueta}
          titulo={inventario.titulo}
          texto={inventario.texto}
          className="max-w-3xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <ul className="divide-y divide-line border-y border-line">
            {inventario.capacidades.map((c, i) => (
              <li key={c.titulo} {...reveal(i * 80)} className="grid grid-cols-[2rem_1fr] py-6">
                <span className="font-mono text-xs text-ink-mute">0{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-ink">{c.titulo}</h3>
                  <p className="mt-2 text-ink-soft">{c.texto}</p>
                </div>
              </li>
            ))}
          </ul>

          <VistaBodega />
        </div>
      </div>
    </section>
  );
}

/** Vista ilustrativa del módulo, hecha en HTML: stock por subinventario, una transferencia y una alerta. */
function VistaBodega() {
  const { bodega, producto, zonas, transferencia: t, alerta } = inventario.ejemplo;
  const total = zonas.reduce((s, z) => s + z.unidades, 0);

  return (
    <figure {...reveal(150)} className="self-start rounded-2xl border border-line-strong bg-frame p-2 lg:sticky lg:top-32">
      <div className="rounded-lg bg-card p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-xs tracking-wide text-ink-soft uppercase">{bodega}</p>
          <p className="font-mono text-xs text-ink-mute">Datos de ejemplo</p>
        </div>
        <p className="mt-2 text-lg font-semibold text-ink">{producto}</p>

        <dl className="mt-8 space-y-4">
          {zonas.map((z) => (
            <div key={z.nombre}>
              <div className="flex items-baseline justify-between text-sm">
                <dt className="text-ink-soft">{z.nombre}</dt>
                <dd className="font-mono text-ink">
                  <NumeroRodante valor={z.unidades} /> un.
                </dd>
              </div>
              <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-subtle">
                <div className="h-full rounded-full bg-violet" style={{ width: `${(z.unidades / total) * 100}%` }} />
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-8 rounded-lg border border-line-strong p-4">
          <p className="font-mono text-xs tracking-wide text-ink-soft uppercase">Transferencia registrada</p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-ink">
            {t.desde}
            <ArrowRight aria-label="hacia" className="size-4 text-accent" />
            {t.hacia}
            <span className="font-mono text-sm text-accent">{t.unidades} un.</span>
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            {t.motivo} · {t.usuario} · {t.hora}
          </p>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-500/40 bg-amber-50 p-4">
          <Warning aria-hidden="true" weight="fill" className="mt-0.5 size-5 shrink-0 text-amber-600" />
          <p className="text-sm text-amber-900">
            <span className="font-semibold">Stock bajo:</span> {alerta.producto} quedó en{" "}
            <NumeroRodante valor={alerta.stock} className="font-mono" /> un., bajo su mínimo de{" "}
            <span className="font-mono">{alerta.minimo}</span>.
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        Ejemplo del módulo de inventario: stock por subinventario, una transferencia y una alerta de stock bajo.
      </figcaption>
    </figure>
  );
}
