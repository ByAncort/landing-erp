import { ChatsCircle, Lightbulb, Scan } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { PendingBadge } from "@/components/ui/pending-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { ia, visibles } from "@/content/site";
import { reveal } from "@/lib/reveal";

const iconos: Icon[] = [Scan, Lightbulb, ChatsCircle];

export function AiAgents() {
  const items = visibles(ia.items);
  if (items.length === 0) return null;

  return (
    <section id="ia" aria-labelledby="ia-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="ia-titulo" numero="05" etiqueta={ia.etiqueta} titulo={ia.titulo} texto={ia.texto} />

        <ul className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icono = iconos[ia.items.indexOf(item)] ?? Scan;
            return (
              <li
                key={item.titulo}
                {...reveal(i * 120)}
                className="flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-700 ease-fluid hover:border-line-strong"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand/15 text-accent">
                  <Icono aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">{item.titulo}</h3>
                <p className="mt-4 text-ink-soft">{item.texto}</p>
                {"campos" in item && item.campos && (
                  <>
                    {item.etiquetaCampos && (
                      <p className="mt-6 text-xs tracking-[0.2em] text-ink-mute uppercase">{item.etiquetaCampos}</p>
                    )}
                    <ul aria-label={item.etiquetaCampos ?? "Campos que lee"} className={item.etiquetaCampos ? "mt-3 flex flex-wrap gap-2" : "mt-6 flex flex-wrap gap-2"}>
                    {item.campos.map((c) => (
                      <li key={c} className="rounded-full bg-subtle px-3 py-1 font-mono text-xs text-ink-soft">
                        {c}
                      </li>
                    ))}
                    </ul>
                  </>
                )}
                <PendingBadge motivo={item.pendiente} className="mt-6 self-start" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
