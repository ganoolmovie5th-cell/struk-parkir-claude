import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.struk-parkir.web.id";
  return [`${base}/login`, `${base}/privacy`].map((url) => ({ url }));
}
