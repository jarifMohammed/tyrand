import { aiAgentsService } from "./ai-agents";
import { aiAutomationService } from "./ai-automation";
import { crmDevelopmentService } from "./crm-development";
import { posDevelopmentService } from "./pos-development";
import type { ServicePageData } from "./types";

export const servicePages: ServicePageData[] = [
  aiAgentsService,
  aiAutomationService,
  crmDevelopmentService,
  posDevelopmentService,
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((s) => s.slug === slug);
}

export function getRelatedServices(currentSlug: string): ServicePageData[] {
  return servicePages.filter((s) => s.slug !== currentSlug);
}
