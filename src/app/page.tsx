import { ModulosProvider } from "@/components/modulos-context";
import { AiAgents } from "@/components/sections/ai-agents";
import { Chile } from "@/components/sections/chile";
import { Cifras } from "@/components/sections/cifras";
import { Comparison } from "@/components/sections/comparison";
import { Connected } from "@/components/sections/connected";
import { Demo } from "@/components/sections/demo";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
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
import { ia, lema, visibles } from "@/content/site";
import { datosEstructuradosFaq } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export default function Home() {
  const nav: NavItem[] = [
    { href: "#modulos", texto: "Módulos" },
    { href: "#inventario", texto: "Inventario" },
    { href: "#impuestos", texto: "Impuestos" },
    ...(visibles(ia.items).length > 0 ? [{ href: "#ia", texto: "IA" }] : []),
    { href: "#precios", texto: "Precios" },
    { href: "#preguntas", texto: "Preguntas" },
  ];

  return (
    <ModulosProvider>
      <SiteHeader nav={nav} />
      <main id="contenido">
        <Hero />
        <ObituaryTicker />
        <Cifras />
        <Problem />
        <TaglineReveal texto={lema} />
        <Modules />
        <Inventory />
        <Connected />
        <AiAgents />
        <Chile />
        {/* Después de mostrar todo el producto: el contraste, y luego las objeciones (seguridad, esfuerzo) antes del precio */}
        <Comparison />
        <Trust />
        <Implementation />
        <Pricing />
        <Faq />
        <Demo />
      </main>
      <SiteFooter nav={nav} />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datosEstructuradosFaq())} />
    </ModulosProvider>
  );
}
