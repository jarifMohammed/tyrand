import type { IndustryData } from "./types";

export const fintechIndustry: IndustryData = {
  slug: "fintech",
  shortName: "FinTech & Banking",
  h1: "FinTech Software Development",
  metaTitle: "FinTech Software Development",
  metaDescription:
    "Custom financial portals, multi-party escrow payment flows, ledger reconciliation and API integrations built with strict type safety and audit logs.",
  opening:
    "Tyrand builds custom payment workflows, multi-party payout engines and financial reporting systems for startups and marketplaces. We focus on ledger accuracy, idempotent transaction handling and clean audit trails across every money movement.",
  overview: [
    "Financial software cannot tolerate duplicate charges, race conditions during checkout or ambiguous balance states between buyer payment and seller settlement. Every transaction path needs deterministic state transitions and clear reconciliation logs.",
    "Whether a platform routes split payouts across independent marketplace suppliers or automates invoice generation for B2B clients, engineering teams must keep payment processor webhooks, internal ledger tables and user-facing statuses synchronized.",
  ],
  problemsSolved: [
    {
      title: "Split-Settlement & Escrow Complexity",
      description:
        "Two-sided marketplaces must collect funds upfront, hold balances during fulfillment windows and release net payouts after commission deductions. We engineer Stripe Connect escrow and automated split-payout state machines so finance teams stop reconciling payouts by hand.",
    },
    {
      title: "Duplicate Webhooks & Race Conditions",
      description:
        "Network retries and simultaneous checkout clicks can trigger double charges or inconsistent ledger balances. We enforce database transaction constraints and idempotency keys on every payment and refund endpoint.",
    },
    {
      title: "Disconnected Billing & Operations",
      description:
        "When invoicing, disputes and order fulfillment live in separate dashboards, support teams waste hours tracing missing payouts. We unify payment lifecycle events inside your core admin portal with exportable accounting summaries.",
    },
    {
      title: "Manual Financial Reporting",
      description:
        "Growing platforms outgrow CSV exports when tracking tax splits, platform fees and pending settlements across regions. We build real-time SQL ledger views structured for monthly close and external audits.",
    },
  ],
  whatWeBuild: [
    {
      title: "Marketplace Escrow & Split Payout Portals",
      description:
        "Stripe Connect onboarding, KYC status tracking, delayed release triggers and automated vendor payout dashboards.",
    },
    {
      title: "Subscription & Usage Billing Systems",
      description:
        "Custom seat-based, tiered and metered billing portals connected cleanly to invoicing and customer account permissions.",
    },
    {
      title: "Internal Ledger & Reconciliation Tools",
      description:
        "Double-entry transaction tables, webhook audit logs, dispute workflows and automated mismatch alerts.",
    },
    {
      title: "Executive Financial & Risk Dashboards",
      description:
        "High-clarity reporting views tracking cash flow, payout cohorts and scenario stress tests.",
    },
  ],
  relatedCaseStudySlugs: ["muse-gala"],
  relatedCaseStudyNotes: {
    "muse-gala": "Stripe Connect escrow, commission calculation and automated lender payouts",
  },
  securityAndCompliance: {
    summary:
      "We design financial applications so sensitive card data stays inside regulated payment processors rather than touching application servers directly, while protecting internal ledgers with strict access controls.",
    practices: [
      "Hosted payment elements and tokenization so raw card numbers never hit your backend.",
      "Role-based access control separating customer support views from payout and refund permissions.",
      "Immutable audit logs recording every state transition, refund trigger and permission change.",
      "Mutual NDAs from discovery onward and private code repositories under strict access policies.",
    ],
  },
  faqs: [
    {
      question: "How do you prevent double charges or mismatched balances in payment workflows?",
      answer:
        "We enforce idempotency keys on every payment API request, wrap ledger updates in atomic database transactions and validate incoming processor webhooks cryptographically before updating order states.",
    },
    {
      question: "Does Tyrand store credit card numbers on application servers?",
      answer:
        "No. Card entry and sensitive financial credentials are handled directly by established payment gateways through tokenized elements and hosted checkouts, minimizing your compliance footprint.",
    },
    {
      question: "Can you integrate custom split payouts for multi-vendor marketplaces?",
      answer:
        "Yes. We build multi-party payout flows using Stripe Connect or equivalent settlement APIs, handling onboarding verification, escrow holds during delivery and automated net disbursements.",
    },
  ],
};
