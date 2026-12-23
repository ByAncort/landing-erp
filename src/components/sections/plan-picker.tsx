"use client";

import { Check } from "@phosphor-icons/react";
import { useModulos } from "@/components/modulos-context";
import { CtaLink } from "@/components/ui/cta-link";
import type { Plan } from "@/lib/planes";
import { cn } from "@/lib/utils";

/** Planes publicados en el ERP. El elegido queda marcado en el formulario de demo. */
export function PlanPicker({ planes, nombresModulos }: { planes: Plan[]; nombresModulos: Record<string, string> }) {
  const { plan: elegido, elegirPlan } = useModulos();

  return (
    <ul className={cn("mt-16 grid grid-cols-1 gap-4", planes.length === 2 && "md:grid-cols-2", planes.length > 2 && "md:grid-cols-2 lg:grid-cols-3")}>
      {planes.map((p) => {
        const marcado = elegido === p.codigo;
        return (
          <li
            key={p.codigo}
            className={cn(
              "flex flex-col rounded-2xl border p-6 transition-colors duration-700 ease-fluid lg:p-8",
              marcado ? "border-brand bg-brand/10" : "border-line bg-card hover:border-line-strong",
            )}
          >
            <h3 className="font-mono text-xs tracking-wide text-ink-soft uppercase">{p.nombre}</h3>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">
              {p.mensual ?? p.anual ?? "A cotizar"}
              {(p.mensual || p.anual) && (
                <span className="text-base font-normal text-ink-soft"> {p.mensual ? "al mes" : "al año"}</span>
              )}
            </p>
            {(p.mensual || p.anual) && (
              <p className="mt-1 text-sm text-ink-soft">
                {p.mensual && p.anual ? `O ${p.anual} al año. ` : ""}IVA incluido.
              </p>
            )}
            {p.descripcion && <p className="mt-4 text-ink-soft">{p.descripcion}</p>}
            <ul aria-label={`Qué incluye el plan ${p.nombre}`} className="mt-6 mb-8 space-y-2 text-sm text-ink-soft">
              {[
                ...p.modulos.map((m) => nombresModulos[m]),
                ...p.limites,
                ...(p.diasPrueba > 0 ? [`${p.diasPrueba} días de prueba`] : []),
              ].map((texto) => (
                <li key={texto} className="flex items-start gap-2">
                  <Check aria-hidden="true" weight="bold" className="mt-1 size-3 shrink-0 text-accent" />
                  {texto}
                </li>
              ))}
            </ul>
            <CtaLink
              href="#demo"
              variante={marcado ? "primario" : "secundario"}
              className="mt-auto self-start"
              onClick={() => elegirPlan(p.codigo)}
            >
              Solicitar demo <span className="sr-only">del plan {p.nombre}</span>
            </CtaLink>
          </li>
        );
      })}
    </ul>
  );
}
