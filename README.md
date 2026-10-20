# Landing Necronet ERP

Next.js 16 (App Router) + Tailwind CSS 4. Una sola página estática, con un endpoint para el formulario de demo.

```bash
npm install
npm run dev      # http://localhost:3000, muestra lo pendiente con la etiqueta "Por confirmar"
npm run build    # producción: lo pendiente se oculta
```

## Dónde se edita

- **Textos y datos:** `src/content/site.ts`. Todo el contenido está ahí, sección por sección.
- **Contenido sin confirmar:** cada ítem con la propiedad `pendiente` se ve en desarrollo y se oculta en producción. Al confirmarlo, borra `pendiente`.
- **Capturas reales:** copia los PNG a `public/capturas/` y pon su ruta en `site.capturas` (tablero, movimientos, transferencias, alertas). Mientras sean `null` se muestra una vista esquemática sin cifras.
- **Variables de entorno:** ver `.env.example` (dominio, URL de agenda y webhook del formulario).

## Fuentes del contenido

- `../setup-landing-necronet-erp.md`: mensajes, estructura y restricciones de la landing.
- `erp_modular/spec/modulos/`: estado real del producto. Toda capacidad publicada sale de ahí.

## SEO incluido

Metadatos y Open Graph (`src/app/layout.tsx`), imagen OG generada (`opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, JSON-LD de Organization, WebSite, WebPage, SoftwareApplication y FAQPage (`src/lib/seo.ts`), con `lang="es-CL"` y canonical.

## Componentes de 21st.dev

- `src/components/ui/liquid-sculpture-hero.tsx`: hero de escultura de partículas (WebGL2) de guglielmogiannattasio.it. Adaptado:
  - la imagen se ubica con CSS desde el primer pintado (CLS 0);
  - el motor WebGL se crea con la primera interacción, porque en reposo dibuja lo mismo que la imagen;
  - el teléfono descarga solo su imagen;
  - el H1 se indexa con espacios entre líneas.
  - **Imágenes:** se configuran en `hero.escultura` (`src/content/site.ts`) y hoy se sirven desde el CDN de 21st.dev. Si cambias la imagen, actualiza `fondoImagen` con el color plano de su fondo. Si no coincide, en reposo se ve un recuadro.
- `src/components/ui/animated-beam.tsx`: Animated Beam de Magic UI, adaptado (SMIL en vez de framer-motion, sin colores llamativos, eje vertical en móvil).
