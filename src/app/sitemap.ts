import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/services", "/case-studies", "/engineering-proof", "/about", "/contact", "/privacy"];
  return [
    ...base.map((p) => ({ url: `${site.url}${p}` })),
    ...caseStudies.map((c) => ({ url: `${site.url}/case-studies/${c.slug}` })),
  ];
}
