import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** Etiqueta del tema Necro: mayúsculas muy espaciadas en ceniza, con el número de sección en brasa. */
export function Etiqueta({ numero, children, className }: { numero?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-medium tracking-[0.28em] text-ink-mute uppercase", className)}>
      {numero && <span className="font-mono tracking-normal text-accent">{numero}</span>}
      <span aria-hidden="true" className="h-px w-6 bg-ember/60" />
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
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)} {...reveal()}>
      {etiqueta && <Etiqueta numero={numero}>{etiqueta}</Etiqueta>}
      <h2 id={id} className="mt-6 font-display text-5xl leading-none font-medium tracking-[-0.01em] text-ink sm:text-6xl">
        {titulo}
      </h2>
      {texto && <p className="mt-6 text-lg text-ink-soft">{texto}</p>}
    </div>
  );
}
