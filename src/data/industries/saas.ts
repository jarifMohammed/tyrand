import type { IndustryData } from "./types";

export const saasIndustry: IndustryData = {
  slug: "saas",
  shortName: "SaaS Platforms",
  h1: "SaaS Software Development",
  metaTitle: "SaaS Software Development",
  metaDescription:
    "Multi-tenant SaaS platforms, hourly booking systems, role-based dashboards and automated billing architectures built in TypeScript and Next.js.",
  opening:
    "Tyrand builds multi-tenant SaaS applications, self-serve booking engines and B2B intelligence workspaces from initial architecture to production rollout. We engineer clean data isolation, predictable state machines and fast interfaces built to scale with recurring subscribers.",
  overview: [
    "Successful SaaS products share three engineering demands: tenant isolation so customer data never leaks, reliable background processing for heavy exports or AI tasks, and responsive user flows that let customers self-serve without hand-holding.",
    "Whether a product manages hourly room reservations for physical spaces or orchestrates executive scenario simulations under strict data-residency laws, Tyrand pairs pragmatic relational modeling with crisp React and Next.js frontends.",
  ],
  problemsSolved: [
    {
      title: "Conflict-Prone Scheduling & Resource Locking",
      description:
        "Shared rooms, suites and appointments collide when concurrent users check out the same time window. We engineer atomic slot ledgers with automatic turnover buffers and dynamic peak pricing.",
    },
    {
      title: "Multi-Tenant Data Isolation",
      description:
        "Enterprise buyers inspect how tenant workspaces separate records, prompts and permissions. We enforce tenant boundaries at the database and API layers so organizations never cross-read private data.",
    },
    {
      title: "Slow Document & Report Generation",
      description:
        "Blocking HTTP requests while generating board-ready PDFs or running multi-step AI analyses causes timeouts. We offload heavy jobs to async worker queues with live status updates.",
    },
    {
      title: "High-Friction Manual Onboarding",
      description:
        "Requiring staff emails for routine bookings, extensions or access codes caps revenue growth. We automate confirmations, timed access instructions and self-serve account management.",
    },
  ],
  whatWeBuild: [
    {
      title: "Multi-Tenant B2B SaaS Workspaces",
      description:
        "Organization accounts, role permissions, audit trails, subscription billing and team invitation flows.",
    },
    {
      title: "Hourly & Cohort Reservation Engines",
      description:
        "Real-time availability grids, dynamic time-of-day pricing matrices, buffer enforcement and automated guest access.",
    },
    {
      title: "Zero-Retention AI Decision Portals",
      description:
        "Structured scenario workspaces, edge-case simulation runners and server-side PDF report compilers.",
    },
    {
      title: "Admin & Telemetry Control Planes",
      description:
        "Operational dashboards tracking utilization, queue health, failed webhooks and tenant usage metrics.",
    },
  ],
  relatedCaseStudySlugs: ["secondsight", "the-social-chamber"],
  securityAndCompliance: {
    summary:
      "SaaS architectures require clear tenant separation, predictable authentication and verifiable data-retention rules tailored to the regions your customers operate in.",
    practices: [
      "Scoped tenant queries and role-based access control across every API route.",
      "Zero-data-retention AI inference configuration and regional data-handling controls (such as UAE PDPL).",
      "Encrypted transport, secure session management and automated dependency vulnerability checks.",
      "Mutual NDAs covering proprietary business logic and customer datasets.",
    ],
  },
  faqs: [
    {
      question: "How do you prevent double-bookings in SaaS reservation platforms?",
      answer:
        "We lock time slots inside PostgreSQL transactions with buffer intervals included, ensuring concurrent checkouts cannot reserve overlapping windows for the same room or resource.",
    },
    {
      question: "Can you build SaaS apps with strict regional data-residency or zero-retention AI?",
      answer:
        "Yes. We configure isolated cloud regions, tenant-scoped encryption and zero-retention model APIs so sensitive enterprise inputs are never stored by third-party AI providers.",
    },
    {
      question: "Do you handle subscription billing and self-serve upgrades?",
      answer:
        "Yes. We integrate Stripe Billing or custom invoicing workflows with webhook-driven plan entitlements, trial rules and seat management.",
    },
  ],
};
