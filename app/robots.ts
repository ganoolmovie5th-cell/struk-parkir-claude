import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/login", "/privacy"], disallow: "/" },
    sitemap: "https://struk-parkir.web.id/sitemap.xml",
  };
}
