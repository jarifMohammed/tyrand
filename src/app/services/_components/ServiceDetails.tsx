"use client";

import Link from "next/link";
import {
  Users,
  LayoutTemplate,
  MousePointerClick,
  Palette,
  Code2,
  Server,
  Globe,
  Database,
  ShieldCheck,
  TestTube2,
  Gauge,
  Bug,
  Rocket,
  Cloud,
  GitBranch,
  RefreshCcw,
  Wrench,
  LineChart,
  Headphones,
  Smartphone,
  Bot,
  Cpu,
  Network,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import FadeIn from "../../_components/motion/FadeIn";
import StaggerContainer from "../../_components/motion/StaggerContainer";
import StaggerItem from "../../_components/motion/StaggerItem";

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
}

interface ServiceCategory {
  id: string;
  heading: string;
  subheading: string;
  description: string;
  label: string;
  detailPageHref?: string;
  detailPageLabel?: string;
  services: Service[];
}

const categories: ServiceCategory[] = [
  {
    id: "design",
    heading: "Design",
    subheading: "User Experience (UX) Design",
    label: "Our design services include:",
    description:
      "We map workflows, information architecture and interface systems before writing application code so complex products stay clear on desktop and mobile.",
    services: [
      {
        title: "User Research and Persona Development",
        description:
          "Interview stakeholders and map real user tasks to identify friction points before designing screens.",
        icon: Users,
      },
      {
        title: "Information Architecture and Wireframing",
        description:
          "Structure navigation trees, page hierarchies and low-fidelity wireframes around core user goals.",
        icon: LayoutTemplate,
      },
      {
        title: "Interactive Prototyping and User Testing",
        description:
          "Build clickable Figma prototypes to validate checkout, booking and onboarding flows early.",
        icon: MousePointerClick,
      },
      {
        title: "UI Design and Visual Branding",
        description:
          "Translate brand guidelines into accessible typography, colour contrast and high-clarity screen layouts.",
        icon: Palette,
      },
      {
        title: "Design Systems & Components",
        description:
          "Document reusable tokens, form controls and layout patterns shared directly between Figma and React.",
        icon: Palette,
      },
      {
        title: "Responsive Web Design",
        description:
          "Adapt grids, tables and multi-step forms cleanly across phones, tablets and wide desktop monitors.",
        icon: LayoutTemplate,
      },
      {
        title: "Mobile App Interface Design",
        description:
          "Design thumb-friendly navigation, native gesture patterns and offline states for iOS and Android apps.",
        icon: MousePointerClick,
      },
      {
        title: "Brand Identity & Guidelines",
        description:
          "Assemble concise visual standards for logos, spacing, icons and digital asset templates.",
        icon: Users,
      },
    ],
  },
  {
    id: "mobile-app",
    heading: "Mobile App",
    subheading: "iOS & Android Development",
    label: "Our mobile app services include:",
    description:
      "We build native and cross-platform mobile applications with offline resilience, hardware integrations and fast API synchronization.",
    services: [
      {
        title: "iOS Native Development",
        description:
          "Build Swift applications tailored to Apple hardware capabilities, notifications and platform guidelines.",
        icon: Smartphone,
      },
      {
        title: "Android Native Development",
        description:
          "Engineer Kotlin apps verified across diverse Android screen sizes, permissions and background services.",
        icon: Smartphone,
      },
      {
        title: "Cross-Platform (React Native)",
        description:
          "Ship shared TypeScript codebases to iOS and Android while keeping native navigation and smooth frame rates.",
        icon: Globe,
      },
      {
        title: "Mobile UI/UX Design",
        description:
          "Craft focused mobile task flows that minimize typing and handle small viewports cleanly.",
        icon: Palette,
      },
      {
        title: "App Store Optimization",
        description:
          "Prepare store metadata, screenshots, privacy declarations and release builds for App Store and Play reviews.",
        icon: LineChart,
      },
      {
        title: "Backend API Integration",
        description:
          "Connect mobile clients to typed REST or GraphQL APIs with token refresh and pagination.",
        icon: Server,
      },
      {
        title: "Offline Support & Sync",
        description:
          "Persist local actions during signal drops and reconcile queued updates safely when connectivity returns.",
        icon: Database,
      },
      {
        title: "Push Notifications & Messaging",
        description:
          "Deliver real-time order alerts, booking reminders and status updates through APNs and FCM.",
        icon: Users,
      },
    ],
  },
  {
    id: "ai-agents",
    heading: "AI & Agents",
    subheading: "Artificial Intelligence Solutions",
    label: "Our AI services include:",
    description:
      "We build tool-using AI agents, retrieval pipelines and zero-retention workflow automation connected directly to your databases and operational software.",
    detailPageHref: "/services/ai-agents",
    detailPageLabel: "Explore AI Agent Development",
    services: [
      {
        title: "Autonomous AI Agents",
        description:
          "Multi-step reasoning agents that call scoped APIs, validate JSON schemas and escalate exceptions.",
        href: "/services/ai-agents",
        icon: Bot,
      },
      {
        title: "LLM Fine-Tuning & Integration",
        description:
          "Configure zero-retention enterprise model gateways and domain-tuned prompts with automated regression tests.",
        href: "/services/ai-agents",
        icon: Cpu,
      },
      {
        title: "Predictive Analytics",
        description:
          "Turn historical operational records into demand forecasts, anomaly alerts and structured risk scoring.",
        icon: LineChart,
      },
      {
        title: "NLP & Chatbots",
        description:
          "Build grounded conversational assistants wired to help centres, product catalogues and booking APIs.",
        icon: Users,
      },
      {
        title: "AI-Powered Search",
        description:
          "Combine vector embeddings with keyword filters so teams and shoppers locate exact records quickly.",
        icon: Globe,
      },
      {
        title: "Workflow Automation",
        description:
          "Automate document extraction, lead routing and multi-step operational queues with audit trails.",
        href: "/services/ai-automation",
        icon: RefreshCcw,
      },
      {
        title: "Machine Learning Infrastructure",
        description:
          "Deploy GPU worker queues, batch inference pipelines and ephemeral media processing buckets.",
        icon: Server,
      },
      {
        title: "Custom Vision & Line-Art Pipelines",
        description:
          "Build specialized image conditioning and classification workflows connected to print or web outputs.",
        icon: Network,
      },
    ],
  },
  {
    id: "engineering",
    heading: "Engineering",
    subheading: "Full-Stack, CRM & POS Development",
    label: "Our engineering services include:",
    description:
      "We build type-safe web platforms, custom CRM and POS systems, booking engines and scalable APIs designed for long-term maintainability.",
    detailPageHref: "/services/crm-development",
    detailPageLabel: "Explore Custom CRM Development",
    services: [
      {
        title: "Frontend Development (React / Next.js)",
        description:
          "Server-rendered and statically generated Next.js applications optimized for speed and crawlability.",
        icon: Code2,
      },
      {
        title: "Backend APIs & Microservices",
        description:
          "Typed REST, webhook and worker services engineered with strict input validation and idempotency.",
        icon: Server,
      },
      {
        title: "Custom CRM Platforms",
        description:
          "Tailored pipelines, partner portals, quote builders and role-based permissions without per-seat bloat.",
        href: "/services/crm-development",
        icon: Database,
      },
      {
        title: "Custom POS Systems",
        description:
          "Unified counter checkout, dynamic menu config, inventory sync and delivery status tracking.",
        href: "/services/pos-development",
        icon: Server,
      },
      {
        title: "Progressive Web Apps (PWA)",
        description:
          "Installable web apps with local caching and fast mobile responsiveness across field teams.",
        icon: Globe,
      },
      {
        title: "Database Design & Optimization",
        description:
          "Relational schemas, interval locking, indexing and safe migrations in PostgreSQL.",
        icon: Database,
      },
      {
        title: "Third-Party Integrations & APIs",
        description:
          "Connect Stripe Connect, ERP tools, shipping labels, PDF compilers and identity providers cleanly.",
        icon: GitBranch,
      },
      {
        title: "Real-Time & WebSocket Systems",
        description:
          "Stream live booking availability, order queues and agent task progress directly to browser clients.",
        icon: RefreshCcw,
      },
      {
        title: "Technical Architecture & Planning",
        description:
          "Evaluate system boundaries, failure modes and data models before full engineering rollout begins.",
        icon: LayoutTemplate,
      },
    ],
  },
  {
    id: "quality-assurance",
    heading: "Quality Assurance",
    subheading: "Testing & QA Engineering",
    label: "Our QA services include:",
    description:
      "Quality gates run alongside engineering to verify functional flows, browser compatibility, load behaviour and accessibility before production release.",
    services: [
      {
        title: "Automated Testing (Unit / E2E)",
        description:
          "Verify business logic, booking locks and critical user journeys on every pull request.",
        icon: TestTube2,
      },
      {
        title: "Cross-Browser & Device Testing",
        description:
          "Validate layouts and interactive flows across Chrome, Safari, Firefox and mobile viewports.",
        icon: Globe,
      },
      {
        title: "Performance & Load Engineering",
        description:
          "Profile Core Web Vitals, run load simulations and eliminate slow queries or bundle bottlenecks.",
        icon: Gauge,
      },
      {
        title: "Security Audits & Code Review",
        description:
          "Review authentication flows, OWASP risks, dependency advisories and HTTP security headers.",
        icon: ShieldCheck,
      },
      {
        title: "Accessibility Compliance (WCAG)",
        description:
          "Audit keyboard navigation, focus states, colour contrast and semantic HTML landmarks.",
        icon: Users,
      },
      {
        title: "Regression & Smoke Testing",
        description:
          "Run structured pre-release checks to confirm new features do not break existing checkouts or forms.",
        icon: Bug,
      },
      {
        title: "API Testing & Contract Validation",
        description:
          "Validate payload schemas, error codes and webhook idempotency against strict contracts.",
        icon: Server,
      },
    ],
  },
  {
    id: "devops",
    heading: "Deployment & DevOps",
    subheading: "Infrastructure & Delivery Pipelines",
    label: "Our DevOps services include:",
    description:
      "We configure reproducible cloud infrastructure, CI/CD pipelines and automated monitoring so releases deploy smoothly without manual server steps.",
    services: [
      {
        title: "CI/CD Pipeline Configuration",
        description:
          "Automate linting, type checks, test suites and staged deployments on every merge.",
        icon: GitBranch,
      },
      {
        title: "Cloud Infrastructure (AWS / GCP / Azure)",
        description:
          "Provision VPC networking, managed databases, object storage and autoscaling compute.",
        icon: Cloud,
      },
      {
        title: "Docker & Container Orchestration",
        description:
          "Package services in consistent containers for predictable behaviour across staging and production.",
        icon: Server,
      },
      {
        title: "Zero-Downtime Deployments",
        description:
          "Roll out new releases behind health checks and instant rollback hooks so live traffic stays uninterrupted.",
        icon: Rocket,
      },
      {
        title: "Environment Management (Staging / Prod)",
        description:
          "Isolate secrets, databases and preview URLs across development, staging and production.",
        icon: Database,
      },
      {
        title: "Infrastructure as Code (Terraform)",
        description:
          "Version cloud resources in code so environments can be audited and reproduced cleanly.",
        icon: Code2,
      },
      {
        title: "SSL, DNS & Domain Configuration",
        description:
          "Configure TLS certificates, canonical redirects, apex DNS routing and CDN caching rules.",
        icon: Globe,
      },
    ],
  },
  {
    id: "maintenance",
    heading: "Maintenance & Support",
    subheading: "Ongoing Care & Optimization",
    label: "Our maintenance services include:",
    description:
      "After launch, our team handles monitoring, security patches, dependency upgrades and iterative product improvements so systems stay dependable.",
    services: [
      {
        title: "Monitoring, Alerting & Incident Response",
        description:
          "Track uptime, latency spikes and error logs with structured alerting and rapid root-cause triage.",
        icon: Headphones,
      },
      {
        title: "Bug Fixes & Patch Management",
        description:
          "Resolve production edge cases and apply framework security patches cleanly without disrupting users.",
        icon: Bug,
      },
      {
        title: "Security Updates & Compliance",
        description:
          "Audit third-party packages, rotate credentials and maintain data-retention policies over time.",
        icon: ShieldCheck,
      },
      {
        title: "Feature Iteration & Enhancements",
        description:
          "Ship prioritized backlog improvements, new API connectors and workflow refinements post-launch.",
        icon: Wrench,
      },
      {
        title: "Dependency & Framework Upgrades",
        description:
          "Keep Next.js, Node.js, database drivers and SDK integrations current to avoid technical debt.",
        icon: RefreshCcw,
      },
      {
        title: "Analytics & Reporting Dashboards",
        description:
          "Maintain event tracking, conversion funnels and operational health summaries for product owners.",
        icon: LineChart,
      },
      {
        title: "Structured Support Agreements",
        description:
          "Provide dedicated engineering retainer hours and documented handoff procedures for internal teams.",
        icon: Headphones,
      },
    ],
  },
];

export default function ServiceDetails() {
  return (
    <>
      {categories.map((cat) => (
        <section
          key={cat.id}
          id={cat.id}
          className="mx-4 border border-t-0 border-neutral-800 pt-16 first:border-t sm:mx-6 sm:pt-20 md:mx-10 md:pt-28 lg:mx-20 xl:mx-36"
        >
          {/* Heading */}
          <div className="space-y-8 px-4 sm:space-y-10 sm:px-6 md:px-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-4xl space-y-4">
                <FadeIn>
                  <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl">
                    {cat.heading}
                  </h2>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <p className="text-lg leading-7 text-neutral-200">{cat.description}</p>
                </FadeIn>
              </div>

              {cat.detailPageHref && cat.detailPageLabel && (
                <Link
                  href={cat.detailPageHref}
                  className="inline-flex items-center gap-2 bg-lime-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
                >
                  {cat.detailPageLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <FadeIn delay={0.15}>
              <div className="inline-flex bg-neutral-800 px-4 py-3">
                <p className="text-xl text-white">{cat.label}</p>
              </div>
            </FadeIn>
          </div>

          {/* Services Grid */}
          <div className="mt-12 border-t border-neutral-800">
            <div className="space-y-10 pt-12">
              <h3 className="px-4 text-2xl font-medium text-neutral-400 sm:px-6 sm:text-3xl md:px-12">
                {cat.subheading}
              </h3>

              <StaggerContainer
                staggerDelay={0.04}
                className="grid grid-cols-1 border-y border-neutral-800 lg:grid-cols-2 xl:grid-cols-4"
              >
                {cat.services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <StaggerItem key={service.title}>
                      <div className="group relative flex h-full flex-col justify-between overflow-hidden border-b border-neutral-800 p-6 transition-all duration-500 last:border-r-0 sm:p-8 md:p-10 xl:border-r">
                        <div>
                          <div className="relative mb-6 inline-flex border border-neutral-800 bg-gradient-to-br from-lime-400/20 to-transparent p-3 transition-all duration-500 group-hover:scale-110 group-hover:border-lime-400/50">
                            <Icon className="h-8 w-8 text-lime-400 transition-transform duration-500 group-hover:scale-110" />
                          </div>

                          <h4 className="relative text-xl font-medium leading-7 text-neutral-100 transition-colors duration-300 group-hover:text-white">
                            {service.title}
                          </h4>

                          <p className="relative mt-3 text-sm leading-6 text-neutral-400">
                            {service.description}
                          </p>
                        </div>

                        {service.href && (
                          <Link
                            href={service.href}
                            className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400 hover:underline"
                          >
                            View Dedicated Page
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
