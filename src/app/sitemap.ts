import type { MetadataRoute } from "next";
import { SITE_ROUTES, pageUrl } from "@/components/sites/brautasesores/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return SITE_ROUTES.map((route) => ({
    url: pageUrl(route.path),
    lastModified,
    changeFrequency: route.priority >= 0.7 ? "monthly" : "yearly",
    priority: route.priority,
  }));
}
