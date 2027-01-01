import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mushola Al-Ikhlas",
    short_name: "Al-Ikhlas",
    description:
      "Website Resmi Mushola Al-Ikhlas. Jadwal sholat live, agenda kajian, program keagamaan, transparansi keuangan, dan portal infaq online.",
    start_url: "/",
    display: "standalone",
    background_color: "#064e3b",
    theme_color: "#059669",
    icons: [
      {
        src: "/image/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/image/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/image/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
