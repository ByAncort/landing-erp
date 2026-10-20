import { Calculator, ChartLineUp, Receipt, ShoppingCart, Warehouse } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Screenshot } from "@/components/ui/screenshot";
import { SectionHeading } from "@/components/ui/section-heading";
import { modulos, modulosSeccion, type Modulo } from "@/content/site";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

const iconos: Record<Modulo["id"], Icon> = {
  inventario: Warehouse,
  ventas: Receipt,
  compras: ShoppingCart,
  contabilidad: Calculator,
  tablero: ChartLineUp,
};

export function Modules() {
  const contabilidad = modulos.find((m) => m.id === "contabilidad")!;
  const resto = modulos.filter((m) => m.id !== "contabilidad");

  return (
    <section id="modulos" aria-labelledby="modulos-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="modulos-titulo"
          numero="02"
          etiqueta={modulosSeccion.etiqueta}
          titulo={modulosSeccion.titulo}
          texto={modulosSeccion.texto}
        />

        {/* Contabilidad lleva la captura real: es el módulo con más profundidad visible */}
        <article
          {...reveal()}
          aria-labelledby="modulo-contabilidad"
          className="mt-16 grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-line bg-card p-6 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:p-8"
        >
          <Cuerpo m={contabilidad} />
          <Screenshot captura="contabilidad" sizes="(min-width: 1024px) 640px, 100vw" className="self-center" />
        </article>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {resto.map((m, i) => (
            <article
              key={m.id}
              {...reveal((i % 2) * 120)}
              aria-labelledby={`modulo-${m.id}`}
              className="flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-700 ease-fluid hover:border-line-strong lg:p-8"
            >
              <Cuerpo m={m} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cuerpo({ m }: { m: Modulo }) {
  const Icono = iconos[m.id];
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-4">
        <span className="grid size-10 place-items-center rounded-xl bg-violet/15 text-accent">
          <Icono aria-hidden="true" className="size-6" />
        </span>
        {m.incluido && (
          <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-ink-soft">En todos los planes</span>
        )}
      </div>
      <h3 id={`modulo-${m.id}`} className="mt-8 font-mono text-xs tracking-wide text-ink-soft uppercase">
        {m.nombre}
      </h3>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{m.beneficio}</p>
      <p className="mt-4 text-ink-soft">{m.detalle}</p>
      <ul aria-label={`Qué incluye ${m.nombre}`} className={cn("mt-6 flex flex-wrap gap-2")}>
        {m.alcance.map((a) => (
          <li key={a} className="rounded-full border border-line px-3 py-1 text-sm text-ink-soft">
            {a}
          </li>
        ))}
      </ul>
      {m.id === "inventario" && (
        <a
          href="#inventario"
          className="press mt-6 w-max rounded-sm text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          Ver el módulo de inventario
        </a>
      )}
    </div>
  );
}
