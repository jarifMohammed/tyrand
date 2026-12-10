import type { IndustryData } from "./types";

export const aiIndustry: IndustryData = {
  slug: "ai",
  shortName: "AI & Machine Learning",
  h1: "AI Software Development",
  metaTitle: "AI Software Development",
  metaDescription:
    "Production AI applications, zero-retention LLM scenario pipelines and privacy-first generative media tools engineered with deterministic guardrails.",
  opening:
    "Tyrand builds production AI products that turn large language models and computer vision pipelines into dependable software. We focus on structured outputs, zero-retention data boundaries, asynchronous GPU queues and verifiable privacy lifecycles.",
  overview: [
    "Demo chatbots fail in commercial settings when outputs vary unpredictably, latency spikes stall browsers or data-privacy gaps block enterprise adoption. Shipping real AI software requires wrapping model inference in deterministic validation, job queues and clear user review screens.",
    "Whether stress-testing boardroom strategies across competing economic futures or transforming personal family photos into print-ready coloring books, Tyrand treats AI models as one component inside a rock-solid application architecture.",
  ],
  problemsSolved: [
    {
      title: "Enterprise Confidentiality & Data Leakage",
      description:
        "Boards and regulated teams reject AI tools that retain prompts for model training. We architect zero-data-retention API boundaries and isolated tenant workspaces aligned with regional privacy laws such as UAE PDPL.",
    },
    {
      title: "Unstructured or Hallucinated Outputs",
      description:
        "Free-form text blobs cannot drive dashboards or PDF tables reliably. We enforce schema validation on model responses so outputs conform to strict typed objects before rendering.",
    },
    {
      title: "Noisy Generative Image Outputs",
      description:
        "Naive photo filters leave cluttered shading instead of clean, bold coloring contours. We tune vision conditioning pipelines and interactive page studios so users inspect and refine pages before printing.",
    },
    {
      title: "Long-Term Storage of Sensitive Uploads",
      description:
        "Parents and caregivers hesitate to upload family photos to permanent cloud buckets. We implement ephemeral project profiles and automated post-completion purge jobs.",
    },
  ],
  whatWeBuild: [
    {
      title: "Zero-Retention Decision Intelligence Apps",
      description:
        "Multi-scenario LLM simulation engines paired with risk matrices and automated boardroom PDF compilers.",
    },
    {
      title: "Generative Media & Print Studios",
      description:
        "GPU-backed image transformation queues, interactive browser variation editors and high-DPI print file pipelines.",
    },
    {
      title: "Tool-Calling Workflow Agents",
      description:
        "Scoped AI assistants that query internal databases, classify documents and prepare structured actions for review.",
    },
    {
      title: "Evaluation & Cost-Control Harnesses",
      description:
        "Regression test suites, token telemetry and prompt versioning tools that keep model upgrades safe.",
    },
  ],
  relatedCaseStudySlugs: ["secondsight", "sktchlabs"],
  securityAndCompliance: {
    summary:
      "AI systems succeed when privacy and governance are designed into the data pipeline from the start rather than added as a policy disclaimer.",
    practices: [
      "Zero-data-retention inference endpoints so client inputs never train third-party foundation models.",
      "Ephemeral object storage and automated deletion routines for sensitive user-uploaded media.",
      "Schema validation, prompt injection checks and scoped tool permissions for every agent action.",
      "Strict mutual NDAs protecting proprietary prompts, datasets and model workflows.",
    ],
  },
  faqs: [
    {
      question: "How do you guarantee user inputs are not used to train third-party AI models?",
      answer:
        "We connect strictly to enterprise zero-retention inference endpoints where training retention is disabled contractually and technically, and isolate client records inside encrypted tenant boundaries.",
    },
    {
      question: "How do you manage slow GPU or multi-step LLM jobs without browser timeouts?",
      answer:
        "We run heavy inference and media generation tasks on asynchronous worker queues, streaming progress milestones to the UI and notifying users immediately when deliverables are ready.",
    },
    {
      question: "Can Tyrand connect AI pipelines to PDF export or physical print fulfillment?",
      answer:
        "Yes. We build automated server-side PDF compilers for both executive board packets and bleed-safe, print-ready book layouts ready for fulfillment partners.",
    },
  ],
};
