import { Logo } from "@/components/logo";
import { AnioActual } from "@/components/ui/anio-actual";
import { HalftoneWordmark } from "@/components/ui/halftone-wordmark";
import type { NavItem } from "@/components/site-header";
import { site } from "@/content/site";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  const legal = [site.legal.razonSocial, site.legal.rut && `RUT ${site.legal.rut}`, site.legal.direccion].filter(Boolean);
  const contacto = [
    site.contacto.email && { texto: site.contacto.email, href: `mailto:${site.contacto.email}` },
    site.contacto.telefono && { texto: site.contacto.telefono, href: `tel:${site.contacto.telefono.replace(/\s/g, "")}` },
  ].filter(Boolean) as { texto: string; href: string }[];

  return (
    <footer className="overflow-hidden border-t border-line bg-sunken text-ink-soft">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pt-16 pb-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm">
            {site.nombre} es un producto de {site.empresa}, empresa chilena de servicios tecnológicos: transformación digital,
            integraciones, analítica e IA agéntica.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="font-mono text-xs tracking-wide text-ink uppercase">Producto</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-sm transition-colors duration-700 ease-fluid hover:text-ink">
                  {item.texto}
                </a>
              </li>
            ))}
            <li>
              <a href={site.manualUrl} target="_blank" rel="noopener" className="rounded-sm transition-colors duration-700 ease-fluid hover:text-ink">
                Manual
              </a>
            </li>
            <li>
              <a href={site.ctaUrl} className="rounded-sm transition-colors duration-700 ease-fluid hover:text-ink">
                {site.ctaTexto}
              </a>
            </li>
          </ul>
        </nav>

        {(contacto.length > 0 || site.redes.length > 0) && (
          <div>
            <p className="font-mono text-xs tracking-wide text-ink uppercase">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm">
              {contacto.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="rounded-sm hover:text-ink">
                    {c.texto}
                  </a>
                </li>
              ))}
              {site.redes.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener" className="rounded-sm hover:text-ink">
                    {r.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Firma gigante en semitono, cortada por el borde: la marca como remate de la página */}
      <HalftoneWordmark texto="necronet" className="block w-full" />

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:justify-between sm:px-6">
          <p>
            © <AnioActual /> {site.empresa}. Hecho en Chile. Ninguna planilla fue maltratada en la construcción de este sitio.
          </p>
          {legal.length > 0 && <p>{legal.join(" · ")}</p>}
        </div>
      </div>
    </footer>
  );
}
