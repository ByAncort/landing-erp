import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import { datosEstructuradosSitio } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

// Solo para datos, registros y etiquetas: no hace falta precargarla.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.titulo,
    template: `%s | ${site.nombre}`,
  },
  description: site.seo.descripcion,
  applicationName: site.nombre,
  authors: [{ name: site.empresa, url: site.url }],
  creator: site.empresa,
  publisher: site.empresa,
  category: "business",
  alternates: {
    canonical: "/",
    languages: { "es-CL": "/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.nombre,
    title: site.seo.ogTitulo,
    description: site.seo.ogDescripcion,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.ogTitulo,
    description: site.seo.ogDescripcion,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.idioma} className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        {/* Sin JavaScript no hay IntersectionObserver: todo se muestra de entrada */}
        <noscript>
          <style>{`[data-reveal],.registro-linea,.tachado-despues{opacity:1!important;transform:none!important;filter:none!important}.odo-columna{transform:translateY(calc(var(--d)*-1lh))!important}.tachado-antes{text-decoration-color:var(--color-accent)!important}.lema-palabra{color:var(--color-ink)!important}`}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Saltar al contenido
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datosEstructuradosSitio())} />
      </body>
    </html>
  );
}
