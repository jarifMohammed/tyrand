import type { Faq } from "@/data/faqs/home";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePageData {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  opening: string;
  overviewParagraphs: string[];
  whatWeBuild: ServiceDeliverable[];
  howProjectRuns: ServiceProcessStep[];
  techStack: string[];
  relatedCaseStudySlugs: string[];
  costAndTimeline?: {
    summary: string;
    ranges: { label: string; value: string }[];
  };
  faqs: Faq[];
}
