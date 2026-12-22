import { cn } from "@/lib/utils";

type Tono = "oscuro" | "claro";

/** Marca provisoria: cuatro módulos, uno encendido en brasa. [pendiente] logo definitivo. */
export function LogoMark({ className }: { className?: string; tono?: Tono }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)}>
      <rect x="2" y="2" width="9" height="9" rx="2" className="fill-ink" />
      <rect x="13" y="2" width="9" height="9" rx="2" className="fill-ember" />
      <rect x="2" y="13" width="9" height="9" rx="2" className="fill-ink" />
      <rect x="13" y="13" width="9" height="9" rx="2" className="fill-ink" opacity="0.25" />
    </svg>
  );
}

/**
 * Marca con el estilo de landing-necro: NECRONET en mayúsculas muy espaciadas, más "ERP" en
 * ceniza. Los colores salen del tema (claro u oscuro); el tono ya no cambia nada y se acepta por
 * compatibilidad.
 */
export function Logo({ className }: { className?: string; tono?: Tono }) {
  return (
    <span className={cn("inline-flex items-baseline gap-3", className)}>
      <span className="text-sm font-semibold tracking-[0.35em] text-ink uppercase">Necronet</span>
      <span className="font-mono text-xs text-ink-mute">ERP</span>
    </span>
  );
}
