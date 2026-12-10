import type { IndustryData } from "./types";

export const healthtechIndustry: IndustryData = {
  slug: "healthtech",
  shortName: "HealthTech & Biotech",
  h1: "HealthTech Software Development",
  metaTitle: "HealthTech Software Development",
  metaDescription:
    "Digital platforms, technical product catalogues and partner portals engineered for biotech, medtech and life sciences organizations under strict NDAs.",
  opening:
    "Tyrand designs and engineers web platforms, partner portals and structured technical catalogues for biotech, medtech and life sciences companies. We translate complex scientific IP and bioprocess hardware specifications into fast, clear digital systems.",
  overview: [
    "Life sciences companies face two distinct software challenges: communicating deep scientific mechanisms clearly to pharmaceutical business development teams, and organizing complex laboratory or manufacturing specifications so international buyers can evaluate equipment quickly.",
    "Slow legacy sites or static PDF brochures delay partner diligence and force sales engineers to answer basic specification questions over email. Well-structured digital portals make proprietary platforms legible while capturing qualified partner and RFQ inquiries.",
  ],
  problemsSolved: [
    {
      title: "Dense Scientific IP Hard to Evaluate",
      description:
        "Pharmaceutical BD teams and institutional investors review dozens of biotech platforms quickly. We structure clear editorial hierarchies explaining mechanisms, experimental workflows and partner pipelines without diluting scientific accuracy.",
    },
    {
      title: "Equipment Specifications Trapped in PDFs",
      description:
        "Bioprocess engineers comparing benchtop bioreactors against industrial GMP fermenters cannot filter static brochures. We build crawlable HTML spec matrices connecting vessel scales, CIP stations and turnkey automation options.",
    },
    {
      title: "Unqualified Inbound Technical Leads",
      description:
        "Generic contact forms omit working volume, culture type and facility constraints. We engineer parameter-driven RFQ workflows so sales engineers enter discovery calls ready to scope.",
    },
    {
      title: "Slow Cross-Border Asset Delivery",
      description:
        "Global pharmaceutical teams access portals across North America, Europe and Asia. We optimize imagery, edge caching and static delivery so technical pages load fast everywhere.",
    },
  ],
  whatWeBuild: [
    {
      title: "Institutional Biotech Partner Platforms",
      description:
        "High-authority web architectures presenting drug-delivery platforms, therapeutic pipelines, leadership and scientific news clearly.",
    },
    {
      title: "Bioprocess & Lab Equipment Catalogues",
      description:
        "Multi-scale product databases with structured comparison tables, GMP configuration notes and cross-linked turnkey skids.",
    },
    {
      title: "Guided B2B Technical RFQ Portals",
      description:
        "Multi-step specification capture routing qualified biopharma and synthetic biology inquiries directly to engineering teams.",
    },
    {
      title: "Privacy-First Data & AI Dashboards",
      description:
        "Internal tools with scoped tenant access, encrypted storage and clean experimental metadata workflows.",
    },
  ],
  relatedCaseStudySlugs: ["vivtex", "bailun-bio"],
  securityAndCompliance: {
    summary:
      "We treat biotech IP, clinical concepts and partner data as strictly confidential, building hardened static-edge sites and access-controlled web applications under mutual NDAs.",
    practices: [
      "Hardened HTTP security headers, minimal third-party scripts and small attack surfaces.",
      "Strict mutual Non-Disclosure Agreements signed before reviewing proprietary R&D materials.",
      "Role-based access controls and encrypted transport across all internal portals and forms.",
      "Architecture designed to integrate cleanly into client-managed compliant cloud environments.",
    ],
  },
  faqs: [
    {
      question: "How does Tyrand help biotech companies communicate complex R&D platforms?",
      answer:
        "We work with leadership and scientific teams to turn dense mechanism descriptions into structured visual narratives, clear pipeline pages and entity-rich metadata that pharma BD analysts and search engines parse effortlessly.",
    },
    {
      question: "Why replace PDF equipment brochures with structured web catalogues?",
      answer:
        "HTML specification tables let buyers compare volumes, materials and automation options directly in-browser on any device, rank far better in search engines and link straight into guided RFQ forms.",
    },
    {
      question: "Do you sign NDAs before reviewing proprietary biotech or medtech projects?",
      answer:
        "Yes. We execute mutual NDAs prior to technical discovery and keep all project repositories and staging environments strictly access-controlled.",
    },
  ],
};
