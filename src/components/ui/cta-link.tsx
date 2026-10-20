import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Variante = "primario" | "secundario";

export const botonPrimario =
  "press group inline-flex items-center justify-center gap-2 rounded-full bg-violet px-3 py-2 text-base font-semibold whitespace-nowrap text-white shadow-[0_1px_2px_rgb(23_21_15/0.12)] hover:bg-violet-hi hover:shadow-[0_0_0_4px_rgb(124_58_237/0.25)]";

export const botonSecundario =
  "press group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-3 py-2 text-base font-semibold whitespace-nowrap text-ink hover:border-ink-soft hover:bg-card";

export function CtaLink({
  href = site.ctaUrl,
  children = site.ctaTexto,
  variante = "primario",
  className,
}: {
  href?: string;
  children?: React.ReactNode;
  variante?: Variante;
  className?: string;
}) {
  const externo = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener" } : {})}
      className={cn(variante === "primario" ? botonPrimario : botonSecundario, "pl-4", className)}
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
