"use client";

import { Check } from "@phosphor-icons/react";
import { useModulos } from "@/components/modulos-context";
import { CtaLink } from "@/components/ui/cta-link";
import type { ModuloId } from "@/content/site";
import { cn } from "@/lib/utils";

export function ModulePicker({
  modulos,
  cta,
}: {
  modulos: { id: ModuloId; nombre: string; beneficio: string }[];
  cta: string;
}) {
  const { seleccion, alternar } = useModulos();
  const cantidad = seleccion.size;

  return (
    <div>
      <fieldset>
        <legend className="font-mono text-xs tracking-wide text-ink-soft uppercase">¿Qué módulos te interesan?</legend>
        <div className="mt-4 space-y-2">
          {modulos.map((m) => {
            const marcado = seleccion.has(m.id);
            return (
              <label
                key={m.id}
                className={cn(
                  "press flex cursor-pointer items-start gap-4 rounded-2xl border p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                  marcado ? "border-violet bg-violet/10" : "border-line bg-card hover:border-line-strong",
                )}
              >
                <input type="checkbox" checked={marcado} onChange={() => alternar(m.id)} className="sr-only" />
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-700 ease-fluid",
                    marcado ? "border-violet bg-violet text-white" : "border-line-strong",
                  )}
                >
                  {marcado && <Check weight="bold" className="size-3" />}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{m.nombre}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{m.beneficio}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft" aria-live="polite">
          {cantidad === 0
            ? "Marca al menos un módulo."
            : `${cantidad} ${cantidad === 1 ? "módulo marcado" : "módulos marcados"}. Quedan seleccionados en el formulario.`}
        </p>
        <CtaLink href="#demo" className="shrink-0">
          {cta}
        </CtaLink>
      </div>
    </div>
  );
}
