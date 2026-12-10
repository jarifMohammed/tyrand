import type { ServicePageData } from "./types";

export const aiAutomationService: ServicePageData = {
  slug: "ai-automation",
  h1: "AI Automation for Business Workflows",
  metaTitle: "AI Automation Agency for Business Workflows",
  metaDescription:
    "AI workflow automation connecting forms, documents, queues and internal tools to cut manual coordination and keep operations auditable.",
  serviceType: "AI automation",
  opening:
    "Tyrand builds AI workflow automation that connects incoming requests, unstructured documents and operational databases into dependable pipelines. Operations teams use these systems to eliminate manual data entry, speed up routing and maintain full audit logs.",
  overviewParagraphs: [
    "Many companies copy data by hand between email inboxes, PDFs, booking forms and back-office spreadsheets. Generic no-code connectors handle simple triggers, yet break when inputs vary, APIs rate-limit or business rules demand atomic locking.",
    "We engineer custom automation pipelines combining deterministic state machines with focused AI extraction and classification steps. Each step writes structured records, retries transient API errors safely and alerts operators only when an exception requires judgment.",
    "For consumer and enterprise products alike, privacy and lifecycle rules matter as much as speed. Our pipelines support temporary workspaces, automated file purging and regional data compliance built straight into the queue architecture.",
  ],
  whatWeBuild: [
    {
      title: "Document & Intake Extraction",
      description:
        "We build pipelines that parse uploaded forms, technical spec sheets and customer inquiries into normalized database records. Validation rules flag missing parameters before requests reach your staff.",
    },
    {
      title: "Automated Scheduling & Access Flows",
      description:
        "We replace manual calendar coordination with conflict-free booking engines, buffer enforcement and automated guest instructions. Customers confirm slots online around the clock without staff intervention.",
    },
    {
      title: "Event-Driven Background Workers",
      description:
        "We deploy idempotent job queues that handle heavy media conversion, PDF compilation, webhook retries and third-party syncs reliably under burst traffic.",
    },
    {
      title: "Ephemeral Media & Privacy Pipelines",
      description:
        "We construct isolated processing buckets that transform user uploads and permanently purge source files after fulfillment. Sensitive family or corporate files never linger in storage.",
    },
    {
      title: "Triage & Routing Automation",
      description:
        "We classify inbound support tickets, RFQs and leads by urgency, product line and region. Requests route directly to the right team queue with structured context attached.",
    },
    {
      title: "Exception Dashboards & Audit Logs",
      description:
        "We build operator consoles displaying queue health, retry counts, manual override controls and full execution histories for every automated run.",
    },
  ],
  howProjectRuns: [
    {
      step: "01",
      title: "Workflow Mapping & Bottleneck Audit",
      detail:
        "We trace existing manual handoffs, document formats and system APIs to find which steps need deterministic rules versus AI parsing.",
    },
    {
      step: "02",
      title: "Exception & Human-Review Design",
      detail:
        "We design fallback states and operator review screens so uncertain inputs pause cleanly instead of corrupting downstream systems.",
    },
    {
      step: "03",
      title: "Pipeline & Queue Engineering",
      detail:
        "We implement idempotent workers, schema validation, AI extraction steps and webhook connectors in TypeScript and PostgreSQL.",
    },
    {
      step: "04",
      title: "Failure & Load Testing",
      detail:
        "We test duplicate webhooks, malformed inputs, API outages and retry backoffs to verify pipelines recover without data loss.",
    },
    {
      step: "05",
      title: "Deployment & Monitoring",
      detail:
        "We ship pipelines with dead-letter queues, latency metrics and alerting so teams stay informed as volume scales.",
    },
  ],
  techStack: [
    "Next.js",
    "TypeScript",
    "Node.js Workers",
    "PostgreSQL",
    "Redis / BullMQ",
    "Zero-Retention LLM APIs",
    "Webhook Gateways",
    "Cloud Storage Lifecycles",
  ],
  relatedCaseStudySlugs: ["secondsight", "the-social-chamber"],
  faqs: [
    {
      question: "When should we build custom AI automation instead of using Zapier or Make?",
      answer:
        "Custom engineering is worth it when workflows require atomic database locks, strict data privacy, complex branching logic, high throughput or reliable error recovery across internal APIs.",
    },
    {
      question: "How do you prevent duplicate actions if a webhook or job retries?",
      answer:
        "Every workflow step uses idempotency keys and database state constraints. Even if an upstream webhook fires twice or a worker restarts mid-job, the action executes once.",
    },
    {
      question: "Can automated pipelines delete uploaded customer files after completion?",
      answer:
        "Yes. We implement ephemeral object storage with deterministic post-completion purge jobs and time-to-live rules so personal uploads are cleared automatically once deliverables are generated.",
    },
    {
      question: "How do staff handle edge cases the automation cannot resolve?",
      answer:
        "Low-confidence items route to an exception queue inside your admin portal with extracted fields pre-filled. Staff review, edit and approve in seconds without re-keying the whole request.",
    },
    {
      question: "Does workflow automation replace our existing ERP or booking software?",
      answer:
        "Not unless you want it to. We connect directly to existing databases, payment processors and third-party APIs so automation upgrades your current stack incrementally.",
    },
  ],
};
