import type { MetadataRoute } from "next";
import { gallery } from "@/data/data";
import { baseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!baseUrl) return [];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      images: gallery.filter((photo) => photo.src).map((photo) => `${baseUrl}${photo.src}`),
    },
  ];
}
