import { Plus } from "@phosphor-icons/react/dist/ssr";
import { Etiqueta } from "@/components/ui/section-heading";
import { PendingBadge } from "@/components/ui/pending-badge";
import { faq, visibles } from "@/content/site";
import { reveal } from "@/lib/reveal";

/** <details> nativo: accesible sin JS y con las respuestas en el HTML para los buscadores. */
export function Faq() {
  const preguntas = visibles(faq.preguntas);

  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div {...reveal()}>
          <Etiqueta numero="11">{faq.etiqueta}</Etiqueta>
          <h2 id="preguntas-titulo" className="mt-6 font-display text-5xl leading-none font-medium tracking-[-0.01em] text-ink">
            {faq.titulo}
          </h2>
          <p className="mt-6 text-ink-soft">
            ¿No está tu pregunta?{" "}
            <a
              href="#demo"
              className="rounded-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Escríbenos
            </a>
            .
          </p>
        </div>

        <div {...reveal(120)} className="divide-y divide-line border-y border-line">
          {preguntas.map((p) => (
            <details key={p.pregunta} className="faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-6 text-left">
                <h3 className="text-lg font-semibold text-ink transition-colors duration-700 ease-fluid group-hover:text-accent">
                  {p.pregunta}
                </h3>
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-ink-soft transition-transform duration-700 ease-fluid group-open:rotate-45"
                />
              </summary>
              <div className="pr-12 pb-6">
                <p className="text-ink-soft">{p.respuesta}</p>
                <PendingBadge motivo={p.pendiente} className="mt-2" />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
