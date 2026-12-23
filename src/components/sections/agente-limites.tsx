import { SectionHeading } from "@/components/ui/section-heading";
import { agente } from "@/content/site";
import { reveal } from "@/lib/reveal";

/** Reparto de tareas entre la IA y la persona. Ocupa el lugar (y el número) de la sección de IA. */
export function AgenteLimites() {
  const { etiqueta, titulo, columnas } = agente.limites;

  return (
    <section id="limites" aria-labelledby="limites-titulo" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="limites-titulo" numero="05" etiqueta={etiqueta} titulo={titulo} />
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
          {columnas.map((c, i) => (
            <div key={c.titulo} {...reveal(i * 120)}>
              <h3 className="text-xl font-semibold tracking-tight text-ink">{c.titulo}</h3>
              <ul className="mt-6 border-t border-line-strong">
                {c.items.map((item) => (
                  <li key={item} className="border-b border-line py-4 text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
