import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://howmanybreadsdoyouknow.com/sitemap.xml",
    host: "https://howmanybreadsdoyouknow.com",
  };
}
