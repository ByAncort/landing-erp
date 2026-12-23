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
- **Versión con el agente de IA:** `/agente` es una alternativa de la portada con la figura de partículas (`src/components/ui/particle-agent.tsx`). Sus textos están en `agente`, dentro de `src/content/site.ts`. Va con `noindex` y fuera del sitemap mientras no reemplace a la portada.
- **Capturas del ERP:** PNG de 2880 × 1800 en `public/capturas/`, con el mes en el nombre (`tablero-2026-12.png`). La ruta y el texto alternativo van en `capturas` de `src/content/site.ts`. Al reemplazar una captura, cámbiale el nombre: así ni el caché de imágenes de Next ni el del navegador siguen mostrando la anterior.
- **Modo claro y oscuro:** los colores de cada modo están en `src/app/globals.css`; la elección se guarda en el navegador (`src/lib/tema.ts`) y, si no hay ninguna, se sigue la del sistema.
- **Variables de entorno:** ver `.env.example` (dominio, URL de agenda y API del ERP).
- **Planes y solicitudes de demo:** los planes se publican desde el ERP, en Plataforma > Planes, con la opción "Mostrar en la landing"; los cambios se ven en unos cinco minutos. Las solicitudes llegan a Plataforma > Solicitudes de demo. En local hay que tener el backend del ERP en el puerto 9000 o definir `ERP_API_URL`, y la misma `LANDING_API_KEY` en los dos proyectos.

## Fuentes del contenido

- `erp_modular/spec/modulos/`: estado real del producto. Toda capacidad publicada sale de ahí.

## SEO incluido

Metadatos y Open Graph (`src/app/layout.tsx`), imagen OG generada (`opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, JSON-LD de Organization, WebSite, WebPage, SoftwareApplication y FAQPage (`src/lib/seo.ts`), con `lang="es-CL"` y canonical.

## Despliegue

Docker en el servidor, publicado en https://necronet.cl por el nginx del host (igual que el ERP). Desde la carpeta del repo en el servidor:

```bash
bash deploy/deploy.sh
```

El script crea `.env` si falta, levanta la landing en `127.0.0.1:3100`, activa el sitio en nginx y pide el certificado con Certbot. Para actualizar: `git pull` y el mismo comando. También hay que ejecutarlo tras cambiar `.env`.
