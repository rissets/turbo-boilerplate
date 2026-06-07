import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Turbo Boilerplate",
    short_name: "Turbo",
    description: "Django + Next.js turbo boilerplate",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0e7490",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}