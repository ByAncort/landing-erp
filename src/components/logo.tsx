import { cn } from "@/lib/utils";

/** Marca provisoria: cuatro módulos, uno encendido. [pendiente] logo definitivo. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)}>
      <rect x="2" y="2" width="9" height="9" rx="2" fill="#17150f" />
      <rect x="13" y="2" width="9" height="9" rx="2" fill="#7c3aed" />
      <rect x="2" y="13" width="9" height="9" rx="2" fill="#17150f" />
      <rect x="13" y="13" width="9" height="9" rx="2" fill="#17150f" opacity="0.25" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="text-base font-semibold tracking-tight text-ink">
        necronet <span className="font-mono text-xs font-normal text-ink-soft">ERP</span>
      </span>
    </span>
  );
}
