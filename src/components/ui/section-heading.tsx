import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** Etiqueta en mono con número de sección, como el folio de un documento. */
export function Etiqueta({ numero, children, className }: { numero?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 font-mono text-xs tracking-wide text-accent uppercase", className)}>
      {numero && <span className="text-ink-mute">{numero}</span>}
      <span aria-hidden="true" className="h-px w-6 bg-accent/50" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  numero,
  etiqueta,
  titulo,
  texto,
  className,
}: {
  id: string;
  numero?: string;
  etiqueta?: string;
  titulo: string;
  texto?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)} {...reveal()}>
      {etiqueta && <Etiqueta numero={numero}>{etiqueta}</Etiqueta>}
      <h2 id={id} className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {titulo}
      </h2>
      {texto && <p className="mt-6 text-lg text-ink-soft">{texto}</p>}
    </div>
  );
}
