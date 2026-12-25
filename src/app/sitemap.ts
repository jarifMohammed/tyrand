import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { industries } from "@/data/industries";
import { servicePages } from "@/data/services";
import { pricingTiers } from "@/data/pricing";
import { getPublishedGuides } from "@/lib/guides";

const base = "https://tyrand.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/portfolio",
    "/case-studies",
    "/process",
    "/about",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
    "/jarif",
  ];

  if (pricingTiers.length > 0) {
    pages.push("/pricing");
  }

  const publishedGuides = getPublishedGuides();
  if (publishedGuides.length > 0) {
    pages.push("/guides");
  }

  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...servicePages.map((s) => ({ url: `${base}/services/${s.slug}` })),
    ...industries.map((i) => ({ url: `${base}/industries/${i.slug}` })),
    ...caseStudies.map((c) => ({
      url: `${base}/case-studies/${c.slug}`,
      lastModified: c.updatedAt ?? c.publishedAt,
    })),
    ...publishedGuides.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: g.updatedAt ?? g.publishedAt,
    })),
  ];
}
