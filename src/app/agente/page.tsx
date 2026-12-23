import type { Metadata } from "next";
import { ModulosProvider } from "@/components/modulos-context";
import { AgenteEscena } from "@/components/sections/agente-escena";
import { AgenteLimites } from "@/components/sections/agente-limites";
import { Chile } from "@/components/sections/chile";
import { Cifras } from "@/components/sections/cifras";
import { Comparison } from "@/components/sections/comparison";
import { Connected } from "@/components/sections/connected";
import { Demo } from "@/components/sections/demo";
import { Faq } from "@/components/sections/faq";
import { Implementation } from "@/components/sections/implementation";
import { Inventory } from "@/components/sections/inventory";
import { Modules } from "@/components/sections/modules";
import { ObituaryTicker } from "@/components/sections/obituary-ticker";
import { Pricing } from "@/components/sections/pricing";
import { Problem } from "@/components/sections/problem";
import { TaglineReveal } from "@/components/sections/tagline-reveal";
import { Trust } from "@/components/sections/trust";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, type NavItem } from "@/components/site-header";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { Screenshot } from "@/components/ui/screenshot";
import { agente, lema } from "@/content/site";
import { reveal } from "@/lib/reveal";

// Alternativa de la portada con casi el mismo contenido: sin indexar, para no competir con ella.
export const metadata: Metadata = {
  title: { absolute: agente.seo.titulo },
  description: agente.seo.descripcion,
  alternates: { canonical: "/agente" },
  robots: { index: false, follow: true },
};

const nav: NavItem[] = [
  { href: "#ia", texto: "IA" },
  { href: "#modulos", texto: "Módulos" },
  { href: "#inventario", texto: "Inventario" },
  { href: "#impuestos", texto: "Impuestos" },
  { href: "#precios", texto: "Precios" },
  { href: "#preguntas", texto: "Preguntas" },
];

/** Versión de la landing donde el agente de IA abre la página; después sigue el producto completo. */
export default function LandingAgente() {
  return (
    <ModulosProvider>
      <SiteHeader nav={nav} />
      <main id="contenido">
        <AgenteEscena />
        <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
          <div {...reveal()}>
            <Screenshot captura="tablero" className="inclinado origin-top" />
          </div>
        </div>
        <ObituaryTicker />
        <Cifras />
        <Problem />
        <TaglineReveal texto={lema} />
        <Modules />
        <Inventory />
        <Connected />
        <AgenteLimites />
        <Chile />
        <Comparison />
        <Trust />
        <Implementation />
        <Pricing />
        <Faq />
        <Demo />
      </main>
      <SiteFooter nav={nav} />
      <RevealObserver />
    </ModulosProvider>
  );
}
