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
        <figure
          {...reveal()}
          className="mt-16 rounded-3xl border border-night-line bg-night p-2 shadow-[0_32px_96px_rgb(0_0_0/0.5)]"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p className="flex items-center gap-2 font-mono text-xs text-night-soft">
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-ember motion-reduce:animate-none" />
              registro de actividad · factura N° 1042
            </p>
            <p className="font-mono text-xs text-night-soft">ejemplo</p>
          </div>
          {/* rounded-3xl (24) con 8 de holgura: el panel interior va en rounded-2xl (16) */}
          <ol className="space-y-1 rounded-2xl border border-night-line p-4 font-mono text-sm sm:p-6">
            {conectado.registro.map((r, i) => (
              <li
                key={r.texto}
                className="registro-linea grid grid-cols-1 gap-1 py-2 sm:grid-cols-[3rem_8rem_1fr] sm:gap-4"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span aria-hidden="true" className="hidden text-night-soft/60 sm:block">
                  {`09:41:${String(12 + i * 3).padStart(2, "0")}`}
                </span>
                <span className="text-brand-soft">{r.modulo}</span>
                <span className="text-night-ink">{r.texto}</span>
              </li>
            ))}
            <li
              className="registro-linea flex items-center gap-2 pt-4 text-night-ink"
              style={{ "--i": conectado.registro.length } as React.CSSProperties}
            >
              Digitado a mano: 0 veces
              <span aria-hidden="true" className="h-4 w-2 animate-pulse bg-ember motion-reduce:animate-none" />
            </li>
          </ol>
          <figcaption className="sr-only">
            Ejemplo de lo que registra el sistema al emitir una factura: despacho de stock, asiento contable, envío al SII con folio, libro de ventas y tablero.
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
