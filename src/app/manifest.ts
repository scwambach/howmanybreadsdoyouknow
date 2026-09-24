import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "How Many Breads Do You Know?",
    short_name: "Bread Count",
    description:
      "A chaotic, colorful bread-counting web app with a giant number input and an aggressively boring answer.",
    start_url: "/",
    display: "standalone",
    background_color: "#ff5ea8",
    theme_color: "#ff5ea8",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
