import { fintechIndustry } from "./fintech";
import { healthtechIndustry } from "./healthtech";
import { saasIndustry } from "./saas";
import { ecommerceIndustry } from "./ecommerce";
import { aiIndustry } from "./ai";
import { logisticsIndustry } from "./logistics";
import type { IndustryData } from "./types";

export const industries: IndustryData[] = [
  fintechIndustry,
  healthtechIndustry,
  saasIndustry,
  ecommerceIndustry,
  aiIndustry,
  logisticsIndustry,
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return industries.find((i) => i.slug === slug);
}
