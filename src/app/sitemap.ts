import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/skaiciuokle`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/kainos`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
