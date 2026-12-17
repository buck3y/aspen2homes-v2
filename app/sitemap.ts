import type { MetadataRoute } from "next";
import { plans, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const statics = [
    "",
    "/floor-plans",
    "/floor-plans/sunset-retreat",
    "/financing",
    "/about",
    "/our-process",
    "/contact",
    "/areas",
    "/areas/tehachapi",
    "/semi-custom-homes",
    "/guides",
    "/guides/first-time-buyer-programs-kern-county",
    "/guides/new-home-costs-tehachapi",
    "/guides/tehachapi-weather-new-home",
    "/gallery",
    "/accessibility",
    "/privacy",
    "/terms",
    "/sms-terms",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const planPages = plans.map((p) => ({
    url: `${site.url}/floor-plans/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...statics, ...planPages];
}
