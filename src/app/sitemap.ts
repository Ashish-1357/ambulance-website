import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/book-ambulance", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ambulance-service-kolkata", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ambulance-service-bhowanipore", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ambulance-near-sskm-hospital", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: route.path ? `${SITE_URL}${route.path}` : SITE_URL,
    lastModified: new Date("2026-12-22"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
