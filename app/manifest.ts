import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Richard Rodas",
    short_name: "Rodas Ridar",
    description:
      "Portfolio of Richard Rodas, Senior Full-Stack Engineer building AI/LLM applications.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#17171c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
