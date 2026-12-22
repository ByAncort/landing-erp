import { Certificate, ClockCounterClockwise, Eye, LockKey, ShieldCheck, UsersThree } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { PendingBadge } from "@/components/ui/pending-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { confianza, visibles } from "@/content/site";
import { reveal } from "@/lib/reveal";

const iconos: Icon[] = [LockKey, UsersThree, ClockCounterClockwise, Eye, Certificate, ShieldCheck];

export function Trust() {
  return (
    <section id="seguridad" aria-labelledby="seguridad-titulo" className="border-y border-line bg-sunken py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="seguridad-titulo" numero="08" etiqueta={confianza.etiqueta} titulo={confianza.titulo} />

        <ul className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles(confianza.items).map((item, i) => {
            const Icono = iconos[confianza.items.indexOf(item)] ?? ShieldCheck;
            return (
              <li key={item.titulo} {...reveal((i % 3) * 100)} className="rounded-2xl border border-line bg-card p-6">
                <Icono aria-hidden="true" className="size-6 text-accent" />
                <h3 className="mt-6 font-semibold text-ink">{item.titulo}</h3>
                <p className="mt-2 text-sm text-ink-soft">{item.texto}</p>
                <PendingBadge motivo={item.pendiente} className="mt-4" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
