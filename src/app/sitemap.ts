import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/about", "/contact", "/privacy"];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p.startsWith("/services") ? 0.8 : p === "/privacy" ? 0.3 : 0.7,
  }));
}
