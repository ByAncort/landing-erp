import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.nombre,
    short_name: site.nombre,
    description: site.seo.descripcion,
    lang: site.idioma,
    start_url: "/",
    display: "browser",
    background_color: "#08080a",
    theme_color: "#08080a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
