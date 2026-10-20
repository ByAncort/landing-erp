import { SectionHeading } from "@/components/ui/section-heading";
import { conectado } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Connected() {
  return (
    <section id="conectado" aria-labelledby="conectado-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="conectado-titulo"
          numero="04"
          etiqueta={conectado.etiqueta}
          titulo={conectado.titulo}
          texto={conectado.texto}
        />

        {/* Registro de eventos: las líneas aparecen en orden cuando el bloque entra en pantalla */}
        <figure {...reveal()} className="mt-16 rounded-2xl border border-line-strong bg-sunken p-2">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p className="font-mono text-xs text-ink-soft">registro de actividad</p>
            <p className="font-mono text-xs text-ink-mute">ejemplo</p>
          </div>
          <ol className="space-y-1 rounded-lg bg-card p-4 font-mono text-sm sm:p-6">
            {conectado.registro.map((r, i) => (
              <li
                key={r.texto}
                className="registro-linea grid grid-cols-1 gap-1 py-2 sm:grid-cols-[8rem_1fr] sm:gap-4"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="text-accent">{r.modulo}</span>
                <span className="text-ink">{r.texto}</span>
              </li>
            ))}
            <li className="registro-linea py-2 text-ink-mute" style={{ "--i": conectado.registro.length } as React.CSSProperties}>
              Digitado a mano: 0 veces
            </li>
          </ol>
          <figcaption className="sr-only">
            Ejemplo de lo que registra el sistema al emitir una factura: despacho de stock, asiento contable, libro de ventas y tablero.
          </figcaption>
        </figure>

        <dl className="mt-16 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {conectado.efectos.map((e, i) => (
            <div key={e.accion} {...reveal((i % 3) * 100)} className="border-t border-line-strong pt-6">
              <dt className="font-semibold text-ink">{e.accion}</dt>
              <dd className="mt-2 text-ink-soft">{e.resultado}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
