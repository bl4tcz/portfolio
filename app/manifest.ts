import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bryant Caballero | Senior Full Stack Developer",
    short_name: "Bryant Caballero",
    description:
      "Portfolio and CV of Bryant Caballero, Senior Full Stack Developer (React, Node.js, TypeScript).",
    start_url: "/en",
    display: "browser",
    background_color: "#faf9f6",
    theme_color: "#111111",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
