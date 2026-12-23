import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://howmanybreadsdoyouknow.com/", lastModified: new Date() },
    {
      url: "https://howmanybreadsdoyouknow.com/wrapped",
      lastModified: new Date(),
    },
  ];
}
