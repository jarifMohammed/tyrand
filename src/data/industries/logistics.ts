import type { IndustryData } from "./types";

export const logisticsIndustry: IndustryData = {
  slug: "logistics",
  shortName: "Logistics & Supply Chain",
  h1: "Logistics Software Development",
  metaTitle: "Logistics Software Development",
  metaDescription:
    "Reverse-logistics orchestration, prepaid return pipelines, cross-border B2B RFQ workflows and fulfillment portals engineered for operational clarity.",
  opening:
    "Tyrand engineers fulfillment pipelines, reverse-logistics automation and technical B2B procurement portals for distribution, rental and industrial manufacturing teams. We replace manual shipping coordination and static PDF spec sheets with structured digital workflows.",
  overview: [
    "Operational bottlenecks often happen between order confirmation and final handoff: generating return labels, adjusting turnaround lead times for courier transit or capturing accurate technical parameters for cross-border industrial equipment.",
    "By modeling transit buffers, fulfillment states and structured specification inputs directly inside the application database, operations teams cut back-and-forth email delays and maintain end-to-end shipment visibility.",
  ],
  problemsSolved: [
    {
      title: "Reverse-Logistics & Turnaround Buffers",
      description:
        "Rental and circular-commerce items must ship out, return on time and clear inspection before the next customer books. We automate prepaid return-label generation, return reminders and dynamic transit lead-time buffers.",
    },
    {
      title: "Cross-Border Technical RFQ Delays",
      description:
        "Industrial equipment buyers across regions struggle when vessel capacities, materials and utility requirements sit inside static PDFs. We build structured HTML spec matrices paired with parameter-aware RFQ forms.",
    },
    {
      title: "Disconnected Fulfillment Statuses",
      description:
        "When warehouse prep, carrier handoff and customer alerts live in separate tools, support teams cannot trace delays quickly. We centralize fulfillment state machines with clear audit histories.",
    },
    {
      title: "Manual Spec Qualification",
      description:
        "Sales engineers waste days clarifying missing volume, compliance or facility details before quoting turnkey projects. Guided intake forms capture exact requirements at submission.",
    },
  ],
  whatWeBuild: [
    {
      title: "Reverse-Logistics & Return Workflows",
      description:
        "Automated courier label generation, transit buffer calculation, return tracking and overdue escalation hooks.",
    },
    {
      title: "B2B Technical Catalogues & RFQ Portals",
      description:
        "Crawlable multi-scale equipment comparison tables and spec-driven quote capture for global procurement.",
    },
    {
      title: "Fulfillment & Inventory State Machines",
      description:
        "Order lifecycle tracking linking stock holds, packing milestones, carrier webhooks and delivery confirmation.",
    },
    {
      title: "Supplier & Partner Portals",
      description:
        "Role-scoped dashboards allowing distributed suppliers and logistics coordinators to update statuses cleanly.",
    },
  ],
  relatedCaseStudySlugs: ["muse-gala", "bailun-bio"],
  relatedCaseStudyNotes: {
    "muse-gala": "Reverse-logistics prepaid return labels and transit buffer scheduling",
    "bailun-bio": "Cross-border bioprocess equipment specs and technical RFQ workflow",
  },
  securityAndCompliance: {
    summary:
      "Supply chain and B2B procurement portals carry sensitive pricing, supplier lists and customer delivery addresses that must remain strictly protected.",
    practices: [
      "Role-based access controls isolating supplier, warehouse, sales engineer and admin views.",
      "Validated webhook signatures and idempotent state updates for carrier and ERP integrations.",
      "Fast edge-cached delivery for international procurement teams across regions.",
      "Mutual NDAs covering proprietary equipment specs, vendor networks and pricing logic.",
    ],
  },
  faqs: [
    {
      question: "How do you automate reverse logistics for rental or return-heavy businesses?",
      answer:
        "We integrate carrier APIs to generate prepaid outbound and return labels automatically, calculate transit and inspection buffer days in the booking calendar and trigger reminder alerts before return deadlines.",
    },
    {
      question: "How does a structured B2B catalogue speed up cross-border equipment sales?",
      answer:
        "Putting working volumes, materials and turnkey system links into searchable HTML spec tables lets international buyers qualify themselves before submitting a guided, parameter-complete RFQ.",
    },
    {
      question: "Can Tyrand integrate custom logistics portals with existing ERPs or shipping APIs?",
      answer:
        "Yes. We build typed API connectors and reliable background sync queues linking your portal to ERP records, carrier label services and warehouse tracking tools.",
    },
  ],
};
