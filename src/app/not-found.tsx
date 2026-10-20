import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { CtaLink } from "@/components/ui/cta-link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="contenido" className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-12 sm:px-6">
      <Link href="/" className="w-max rounded-full">
        <Logo />
      </Link>

      <div className="my-auto max-w-[680px] py-24">
        <p className="animate-rise font-mono text-xs tracking-wide text-accent uppercase">Error 404</p>
        <h1 className="text-hero mt-6 animate-rise text-5xl font-semibold tracking-tight [animation-delay:100ms] sm:text-7xl">
          Esta página descansa en paz.
        </h1>
        <p className="mt-8 animate-rise text-lg text-ink-soft [animation-delay:250ms]">
          La dirección que buscas no existe o se movió. Lo demás sigue vivo en la página principal.
        </p>
        <div className="mt-10 animate-rise [animation-delay:400ms]">
          <CtaLink href="/">Volver al inicio</CtaLink>
        </div>
      </div>
    </main>
  );
}
