import type { ServicePageData } from "./types";

export const aiAgentsService: ServicePageData = {
  slug: "ai-agents",
  h1: "AI Agent Development",
  metaTitle: "AI Agent Development Company",
  metaDescription:
    "Custom tool-using AI agents, retrieval pipelines and zero-retention LLM systems built in TypeScript and Python for enterprise workflows.",
  serviceType: "AI agent development",
  opening:
    "Tyrand designs and engineers custom AI agents that connect large language models to your databases, internal APIs and approval workflows. Teams use our agents to research data, validate edge cases and prepare structured outputs without exposing private records.",
  overviewParagraphs: [
    "Off-the-shelf chatbots answer open-ended prompts but break down when tasks require database lookups, schema validation or multi-step reasoning. A production AI agent needs typed tool definitions, deterministic guardrails, clear citation trails and human review gates.",
    "We build agent backends using structured output validation, isolated tenant boundaries and zero-retention model endpoints. Every tool call is logged so your engineering and compliance teams can inspect inputs, intermediate steps and final results.",
    "Whether an agent evaluates strategic scenarios for executives or converts user photos into print-ready line art, we separate prompt logic from deterministic business rules. That keeps model upgrades straightforward and prevents silent failures in production.",
  ],
  whatWeBuild: [
    {
      title: "Multi-Step Reasoning Agents",
      description:
        "We build orchestrators that break complex tasks into discrete planning, lookup and verification steps. Each step validates inputs and outputs against strict TypeScript or Pydantic schemas before calling the next tool.",
    },
    {
      title: "Zero-Retention LLM Gateways",
      description:
        "We route requests through enterprise inference endpoints configured with zero data retention. Sensitive briefs, customer records and financial plans stay isolated and never train third-party models.",
    },
    {
      title: "Retrieval-Augmented Search Systems",
      description:
        "We index your technical manuals, policy documents and databases into hybrid vector and keyword stores. Agents return grounded answers with source references instead of unverified guesses.",
    },
    {
      title: "Tool-Calling API Integrations",
      description:
        "We connect agents to CRMs, ERPs, ticketing systems and webhooks through permission-scoped tool adapters. Write actions pass through idempotency checks and optional human confirmation.",
    },
    {
      title: "Evaluation & Regression Suites",
      description:
        "We assemble golden datasets and automated scoring checks to test prompt changes before release. Your team can compare latency, token cost and output accuracy across model versions.",
    },
    {
      title: "Structured Document Compilers",
      description:
        "We pair agent workflows with server-side PDF, CSV and JSON generators. Raw analysis becomes boardroom reports, spec sheets or structured database records ready for downstream teams.",
    },
  ],
  howProjectRuns: [
    {
      step: "01",
      title: "Discovery & Risk Mapping",
      detail:
        "We audit your workflows, data sensitivity rules, latency targets and failure tolerances to define exact tool permissions and schema boundaries.",
    },
    {
      step: "02",
      title: "UX Architecture & Review Flows",
      detail:
        "We design interfaces where operators inspect citations, stream progress, adjust assumptions and approve high-impact actions before execution.",
    },
    {
      step: "03",
      title: "Agent & Guardrail Engineering",
      detail:
        "We implement tool adapters, retrieval indexes, structured output parsers and zero-retention LLM connectors inside a typed codebase.",
    },
    {
      step: "04",
      title: "Evaluation & QA Testing",
      detail:
        "We run prompt regression suites, adversarial input checks, load tests and schema validation across every supported workflow.",
    },
    {
      step: "05",
      title: "Deployment & Telemetry",
      detail:
        "We deploy behind observability dashboards tracking token usage, tool latency, error rates and human override frequency.",
    },
  ],
  techStack: [
    "TypeScript",
    "Next.js",
    "Python",
    "PostgreSQL & pgvector",
    "Redis Queues",
    "Zero-Retention LLM APIs",
    "Zod / Pydantic Validation",
    "Docker",
  ],
  relatedCaseStudySlugs: ["secondsight", "sktchlabs"],
  faqs: [
    {
      question: "How do you stop AI agents from hallucinating or taking wrong actions?",
      answer:
        "We enforce strict JSON schemas on every model response, ground answers in retrieved records and restrict write actions behind permission checks. High-stakes actions pause for explicit user approval before modifying databases or sending external messages.",
    },
    {
      question: "Can our company data stay out of third-party model training?",
      answer:
        "Yes. We configure zero-data-retention enterprise inference endpoints and isolate tenant storage. Your prompts, uploaded files and outputs are never retained for model training by external providers.",
    },
    {
      question: "How do you handle long-running agent tasks in the browser?",
      answer:
        "We run multi-step agent jobs on asynchronous worker queues and stream intermediate milestones back to the client over server-sent events or WebSockets. Users see clear progress without request timeouts.",
    },
    {
      question: "Can an AI agent connect to our existing CRM or internal APIs?",
      answer:
        "Yes. We wrap your existing REST, GraphQL or database endpoints in typed tool adapters with rate limits and scoped authentication tokens so agents only access approved records.",
    },
    {
      question: "How do we test updates when models or prompts change?",
      answer:
        "Every project ships with an evaluation test suite built from representative inputs and expected schemas. Before any prompt or model update deploys, automated checks verify format compliance, accuracy and latency.",
    },
  ],
};
