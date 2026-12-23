import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Variante = "primario" | "secundario" | "brillante";

/*
 * Botones del tema Necro: cápsula hueso con texto de tinta (el principal) y cápsula de borde
 * fino (el secundario), como en landing-necro.
 */
const base =
  "press group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap";

/** Hueso sobre tinta: el elemento más visible de la pantalla. */
export const botonPrimario = cn(
  base,
  "bg-ink text-canvas hover:bg-ink/85 hover:ring-4 hover:ring-ink/10 focus-visible:outline-ink",
);

/** En el tema oscuro el botón brillante es el mismo principal; se mantiene el nombre para el hero y la barra. */
export const botonBrillante = botonPrimario;

export const botonSecundario = cn(base, "border border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/5");

const variantes: Record<Variante, string> = {
  primario: botonPrimario,
  secundario: botonSecundario,
  brillante: botonBrillante,
};

export function CtaLink({
  href = site.ctaUrl,
  children = site.ctaTexto,
  variante = "primario",
  className,
  onClick,
}: {
  href?: string;
  children?: React.ReactNode;
  variante?: Variante;
  className?: string;
  onClick?: () => void;
}) {
  const externo = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      onClick={onClick}
      {...(externo ? { target: "_blank", rel: "noopener" } : {})}
      className={cn(variantes[variante], "pl-4", className)}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        weight="bold"
        className="size-4 transition-transform duration-700 ease-fluid group-hover:translate-x-1"
      />
    </a>
  );
}
