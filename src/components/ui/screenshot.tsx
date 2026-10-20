import Image from "next/image";
import { capturas } from "@/content/site";
import { cn } from "@/lib/utils";

type Clave = Exclude<keyof typeof capturas, "ancho" | "alto">;

/**
 * Captura real del ERP dentro de un marco de ventana.
 * Marco rounded-2xl con 8px de holgura: la imagen va en rounded-lg (16 − 8).
 */
export function Screenshot({
  captura,
  prioridad,
  sizes = "(min-width: 1152px) 1152px, 100vw",
  className,
}: {
  captura: Clave;
  prioridad?: boolean;
  sizes?: string;
  className?: string;
}) {
  const { src, alt } = capturas[captura];
  return (
    <figure className={cn("rounded-2xl border border-line-strong bg-frame p-2", className)}>
      <div aria-hidden="true" className="flex items-center gap-2 px-2 pt-1 pb-3">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={capturas.ancho}
        height={capturas.alto}
        sizes={sizes}
        priority={prioridad}
        className="h-auto w-full rounded-lg"
      />
    </figure>
  );
}
