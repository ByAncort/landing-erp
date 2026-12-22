import { CheckCircle, MinusCircle, XCircle } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { LogoMark } from "@/components/logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { comparacion, type Celda, type Marca } from "@/content/site";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

const marcas: Record<Marca, { Icono: Icon; etiqueta: string; clase: string }> = {
  si: { Icono: CheckCircle, etiqueta: "Sí", clase: "text-ok" },
  parcial: { Icono: MinusCircle, etiqueta: "En parte", clase: "text-ink-mute" },
  no: { Icono: XCircle, etiqueta: "No", clase: "text-ink-mute" },
};

function Valor({ celda, destacada = false }: { celda: Celda; destacada?: boolean }) {
  const { Icono, etiqueta, clase } = marcas[celda.marca];
  return (
    <span className="flex items-start gap-2">
      <Icono
        aria-hidden="true"
        weight={celda.marca === "si" ? "fill" : "regular"}
        className={cn("mt-0.5 size-5 shrink-0", clase)}
      />
      <span className={cn("text-sm", destacada ? "font-semibold text-ink" : "text-ink-soft")}>
        <span className="sr-only">{etiqueta}: </span>
        {celda.texto}
      </span>
    </span>
  );
}

/**
 * Necronet contra las dos alternativas reales. En escritorio es una tabla; en el teléfono,
 * una tarjeta por criterio con Necronet primero.
 */
export function Comparison() {
  const { columnas, filas } = comparacion;

  return (
    <section id="comparacion" aria-labelledby="comparacion-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="comparacion-titulo"
          numero="07"
          etiqueta={comparacion.etiqueta}
          titulo={comparacion.titulo.map((linea, i) => (
            <span key={i} className="lg:block">
              {linea}{" "}
            </span>
          ))}
          texto={comparacion.texto}
          className="max-w-4xl"
        />

        <div {...reveal()} className="mt-16 hidden overflow-hidden rounded-2xl border border-line bg-card md:block">
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">
              Comparación entre {columnas.planilla}, {columnas.corporativo} y {columnas.necronet}
            </caption>
            <thead>
              <tr className="border-b border-line">
                <td className="p-6" />
                <th scope="col" className="p-6 font-mono text-xs font-normal tracking-wide text-ink-mute uppercase">
                  {columnas.planilla}
                </th>
                <th scope="col" className="p-6 font-mono text-xs font-normal tracking-wide text-ink-mute uppercase">
                  {columnas.corporativo}
                </th>
                <th scope="col" className="bg-brand/5 p-6">
                  <span className="flex items-center gap-2 text-base font-semibold text-ink">
                    <LogoMark />
                    {columnas.necronet}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={f.criterio} className="border-b border-line last:border-0">
                  <th scope="row" className="p-6 align-top font-semibold text-ink">
                    {f.criterio}
                  </th>
                  <td className="p-6 align-top">
                    <Valor celda={f.planilla} />
                  </td>
                  <td className="p-6 align-top">
                    <Valor celda={f.corporativo} />
                  </td>
                  <td className="bg-brand/5 p-6 align-top">
                    <Valor celda={f.necronet} destacada />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:hidden">
          {filas.map((f, i) => (
            <li key={f.criterio} {...reveal((i % 2) * 100)} className="rounded-2xl border border-line bg-card p-6">
              <h3 className="font-semibold text-ink">{f.criterio}</h3>
              <dl className="mt-4 grid grid-cols-1 gap-4">
                {(
                  [
                    [columnas.necronet, f.necronet, true],
                    [columnas.planilla, f.planilla, false],
                    [columnas.corporativo, f.corporativo, false],
                  ] as const
                ).map(([nombre, celda, destacada]) => (
                  <div key={nombre}>
                    <dt
                      className={cn(
                        "font-mono text-xs tracking-wide uppercase",
                        destacada ? "text-accent" : "text-ink-mute",
                      )}
                    >
                      {nombre}
                    </dt>
                    <dd className="mt-1">
                      <Valor celda={celda} destacada={destacada} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
