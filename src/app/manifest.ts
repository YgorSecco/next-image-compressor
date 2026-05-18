import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Compress",
    short_name: "Compress",
    description:
      "Private browser-based image compressor for JPEG, PNG, WebP, and AVIF.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0b1a",
    theme_color: "#7B3FE4",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
