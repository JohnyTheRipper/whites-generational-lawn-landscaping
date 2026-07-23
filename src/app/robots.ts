import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: `${siteRoot}/sitemap.xml`,
    host: siteRoot
  };
}
