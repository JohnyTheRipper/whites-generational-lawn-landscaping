import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteRoot = business.seo.siteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about/",
    "/services/",
    "/lawn-maintenance/",
    "/landscaping/",
    "/seasonal-cleanup/",
    "/service-area/",
    "/gallery/",
    "/faq/",
    "/contact/",
    "/privacy/",
    "/accessibility/"
  ];
  const areaRoutes = business.serviceAreas.map((area) => `/areas/${area.slug}/`);
  const routes = [...staticRoutes, ...areaRoutes];

  return routes.map((route) => ({
    url: `${siteRoot}${route}`,
    lastModified: new Date(),
    changeFrequency: route ? "yearly" : "monthly",
    priority: route ? 0.5 : 1
  }));
}
