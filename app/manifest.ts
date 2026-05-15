import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WC 2026 Sticker Tracker",
    short_name: "WC Stickers",
    description: "Administra tu colección de estampas Panini del FIFA World Cup 2026",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    background_color: "#09090b",
    theme_color: "#09090b",
    orientation: "portrait-primary",
    lang: "es",
    dir: "ltr",
    categories: ["sports", "utilities", "games"],
    prefer_related_applications: false,
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        form_factor: "narrow",
        label: "WC 2026 Sticker Tracker - Captura rápida",
      },
    ],
    shortcuts: [
      {
        name: "Modo Sobres",
        short_name: "Sobres",
        description: "Captura rápida de estampas",
        url: "/scan",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Ver Álbum",
        short_name: "Álbum",
        description: "Ver tu colección",
        url: "/album",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
