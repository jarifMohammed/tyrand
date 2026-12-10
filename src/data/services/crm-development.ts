import type { ServicePageData } from "./types";

export const crmDevelopmentService: ServicePageData = {
  slug: "crm-development",
  h1: "Custom CRM Development",
  metaTitle: "Custom CRM Development Services",
  metaDescription:
    "Custom CRM systems built around your sales stages, account hierarchies, role permissions and internal APIs without per-seat SaaS bloat.",
  serviceType: "CRM development",
  opening:
    "Tyrand builds custom CRM platforms tailored to companies whose account hierarchies, quoting rules or compliance boundaries do not fit generic sales software. Revenue and operations teams get one system of record connected directly to billing, onboarding and fulfillment.",
  overviewParagraphs: [
    "Commercial CRM suites force teams to bend complex sales, partner or multi-stage quoting processes into rigid lead-and-deal templates. Companies end up paying steep per-seat fees while still managing core workflows in external spreadsheets.",
    "A custom CRM models your exact entities—accounts, locations, multi-tier contacts, technical RFQ parameters, contract approvals and renewal triggers—in a clean relational database. Every view displays only the fields your team actually uses.",
    "Because we own the API layer end to end, your CRM syncs natively with product telemetry, billing gateways, support desks and internal tools. Role-based permissions and audit logs keep sensitive customer records segregated across departments and regions.",
  ],
  whatWeBuild: [
    {
      title: "Custom Pipeline & Deal Models",
      description:
        "We design pipeline stages, validation gates and approval workflows matching your real sales cycle, whether B2B technical RFQs or multi-location enterprise rollouts.",
    },
    {
      title: "Guided RFQ & Quote Builders",
      description:
        "We build parameter-aware quote forms and pricing calculators that capture technical specs upfront, generate PDF proposals and log every revision automatically.",
    },
    {
      title: "Multi-Tenant Client & Partner Portals",
      description:
        "We give customers and channel partners scoped portals to view order progress, upload documents, sign approvals and manage account contacts securely.",
    },
    {
      title: "Role-Based Access & Audit Trails",
      description:
        "We enforce field-level permissions and immutable activity logs across sales reps, account managers, finance staff and regional teams.",
    },
    {
      title: "Two-Way ERP & Billing Sync",
      description:
        "We connect customer records directly to invoicing, subscription status, support tickets and warehouse systems so account data never drifts across tools.",
    },
    {
      title: "Executive Pipeline Reporting",
      description:
        "We build fast SQL-backed dashboards tracking stage conversion, cycle bottlenecks, renewal cohorts and team workload without exporting CSVs.",
    },
  ],
  howProjectRuns: [
    {
      step: "01",
      title: "Sales & Data Model Discovery",
      detail:
        "We interview sales leads, operations managers and finance staff to map every entity, permission boundary and external integration.",
    },
    {
      step: "02",
      title: "Interface & Portal Prototyping",
      detail:
        "We prototype pipeline boards, quote builders and customer detail screens so reps complete daily updates with minimal clicks.",
    },
    {
      step: "03",
      title: "Full-Stack Engineering & Migrations",
      detail:
        "We build the database schema, RBAC auth, API connectors and data import scripts to migrate existing records cleanly.",
    },
    {
      step: "04",
      title: "Validation & Security QA",
      detail:
        "We test permission rules, edge-case quote math, webhook syncs and migration accuracy on staging data before launch.",
    },
    {
      step: "05",
      title: "Rollout & Team Onboarding",
      detail:
        "We deploy with structured monitoring, support team rollout and iterate on reporting views as usage grows.",
    },
  ],
  techStack: [
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma / Drizzle ORM",
    "RBAC Auth",
    "REST & Webhook APIs",
    "PDF Proposal Engine",
    "Cloud Hosting",
  ],
  relatedCaseStudySlugs: [],
  faqs: [
    {
      question: "When should a business build a custom CRM instead of buying Salesforce or HubSpot?",
      answer:
        "Custom CRM development makes sense when your workflow depends on specialized quoting rules, multi-party partner portals, strict data residency or deep sync with proprietary software that off-the-shelf CRMs handle poorly.",
    },
    {
      question: "Can you migrate our existing contacts and deal history from spreadsheets or another CRM?",
      answer:
        "Yes. We write repeatable, validated migration scripts that deduplicate contacts, preserve historical notes and verify record counts before switching teams over.",
    },
    {
      question: "How do you control which staff members see sensitive customer or pricing data?",
      answer:
        "We implement role-based access control at the API and database query layers. Permissions restrict records by region, team, account ownership and field sensitivity.",
    },
    {
      question: "Can a custom CRM integrate with email, calendars and accounting software?",
      answer:
        "Yes. We connect CRM events to email providers, calendar scheduling, Stripe or invoicing APIs and internal webhooks using reliable background sync jobs.",
    },
    {
      question: "Do we avoid per-user licensing fees with a custom CRM?",
      answer:
        "Yes. You own the codebase and pay only standard cloud hosting and third-party API costs, so adding internal staff or partner portal users does not multiply seat fees.",
    },
  ],
};
