import type { Faq } from "@/data/faqs/home";

export interface IndustryProblem {
  title: string;
  description: string;
}

export interface IndustryBuildItem {
  title: string;
  description: string;
}

export interface IndustryData {
  slug: string;
  shortName: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  opening: string;
  overview: string[];
  problemsSolved: IndustryProblem[];
  whatWeBuild: IndustryBuildItem[];
  relatedCaseStudySlugs: string[];
  relatedCaseStudyNotes?: Record<string, string>;
  securityAndCompliance: {
    summary: string;
    practices: string[];
  };
  faqs: Faq[];
}
