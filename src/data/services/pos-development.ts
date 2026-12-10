import type { ServicePageData } from "./types";

export const posDevelopmentService: ServicePageData = {
  slug: "pos-development",
  h1: "Custom POS System Development",
  metaTitle: "Custom POS System Development",
  metaDescription:
    "Custom point-of-sale software uniting counter checkout, catalog configuration, inventory state and fulfillment tracking without terminal lock-in.",
  serviceType: "POS system development",
  opening:
    "Tyrand designs and engineers custom POS systems for retail, food-service and multi-location operators who need reliable checkout, live catalog sync and integrated fulfillment tracking. Every terminal stays synchronized with online ordering, inventory rules and back-office reporting.",
  overviewParagraphs: [
    "Off-the-shelf POS tools struggle when businesses run custom modifier trees, multi-warehouse stock rules, split vendor payouts or bespoke kitchen and dispatch workflows. Operators end up reconciling disconnected counter tablets, online storefronts and delivery spreadsheets at the end of every shift.",
    "We architect event-driven POS platforms where menus, pricing tiers, tax rules and stock counts update from a single back-office control plane. Order ingestion pipelines use idempotent keys so intermittent Wi-Fi never drops or duplicates active tickets.",
    "With role-based interfaces for cashiers, store managers, kitchen displays and delivery drivers, custom POS software gives every team member the exact controls they need on desktop, tablet or browser.",
  ],
  whatWeBuild: [
    {
      title: "Fast Counter & Tablet Checkout UI",
      description:
        "We design high-contrast touch interfaces for rapid item selection, nested modifiers, split payments and receipt printing with minimal training required.",
    },
    {
      title: "Idempotent Order Ingestion",
      description:
        "We build order queues that handle unstable store connectivity gracefully, syncing offline actions cleanly without losing or duplicating tickets.",
    },
    {
      title: "Centralized Catalog & Menu Control",
      description:
        "We implement structured category, variant, modifier and location-pricing engines that propagate stock and price updates across active terminals within seconds.",
    },
    {
      title: "Inventory & Supplier Sync",
      description:
        "We tie every completed sale, refund and stock adjustment directly to live inventory ledgers with low-stock alerts and purchase-order triggers.",
    },
    {
      title: "Fulfillment & Dispatch Tracking",
      description:
        "We connect counter and online orders to prep displays, packing stations and driver delivery updates inside one operational timeline.",
    },
    {
      title: "Multi-Store RBAC & Shift Reconciliation",
      description:
        "We provide scoped staff logins, cash-drawer shift summaries, audit logs and unified daily sales reports across every branch.",
    },
  ],
  howProjectRuns: [
    {
      step: "01",
      title: "Store & Fulfillment Discovery",
      detail:
        "We observe counter checkout steps, catalog complexity, hardware peripherals and tax or receipt rules across your locations.",
    },
    {
      step: "02",
      title: "Terminal & Back-Office UX",
      detail:
        "We prototype touch-friendly checkout grids, modifier modals and manager dashboards tested for speed during peak hours.",
    },
    {
      step: "03",
      title: "POS Core & Hardware Integration",
      detail:
        "We engineer the order state machine, catalog API, payment terminal adapters, receipt printing and real-time sync workers.",
    },
    {
      step: "04",
      title: "Offline & Rush-Load Testing",
      detail:
        "We simulate dropped connections, concurrent multi-register checkouts and refund edge cases to verify ledger accuracy.",
    },
    {
      step: "05",
      title: "Store Rollout & Support",
      detail:
        "We deploy with real-time error monitoring, staged store onboarding and ongoing feature iterations.",
    },
  ],
  techStack: [
    "React / Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis Pub/Sub",
    "WebSockets",
    "Payment Terminal SDKs",
    "RBAC Auth",
  ],
  relatedCaseStudySlugs: [],
  faqs: [
    {
      question: "What happens if store internet drops during peak checkout hours?",
      answer:
        "We design local state persistence and idempotent sync queues. Terminals continue capturing orders locally and reconcile transactions cleanly in sequence once connectivity returns, without duplicating tickets.",
    },
    {
      question: "Can custom POS software connect to our existing payment terminals and printers?",
      answer:
        "Yes. We integrate directly with payment terminal SDKs, thermal receipt printers, barcode scanners and kitchen display screens over local bridges or supported cloud APIs.",
    },
    {
      question: "Can we manage multiple store menus and regional pricing from one dashboard?",
      answer:
        "Yes. A centralized back-office portal lets managers configure shared catalogs while overriding availability, taxes or prices per location.",
    },
    {
      question: "How do you prevent unauthorized discounts or refunds at the register?",
      answer:
        "Staff operate under role-based permissions requiring manager PIN or credential approval for voids, refunds, price overrides and end-of-shift drawer adjustments, with every action logged.",
    },
    {
      question: "Can online storefront orders flow into the same POS kitchen or packing queue?",
      answer:
        "Yes. Counter and web orders feed into one unified order queue and inventory ledger so stock counts stay accurate across all sales channels.",
    },
  ],
};
