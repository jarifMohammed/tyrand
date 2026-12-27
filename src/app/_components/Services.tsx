"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Bot,
  Check,
  Database,
  Layers,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";

interface FlagshipPillar {
  index: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  flowNodes: [string, string, string];
  links: { label: string; href: string }[];
  icon: typeof Bot;
}

const flagshipPillars: FlagshipPillar[] = [
  {
    index: "01",
    id: "ai-automation",
    title: "AI Agents & Workflow Automation",
    summary:
      "Tool-using assistants that read internal documents, call private APIs, run schema-enforced reasoning, and automate multi-step operations under strict zero-retention data boundaries.",
    deliverables: [
      "Private RAG & document intelligence pipelines",
      "Zero-retention LLM APIs (UAE PDPL & GDPR ready)",
      "Multi-step tool calling & CRM/ERP synchronization",
      "Async worker queues & automated PDF generation",
    ],
    flowNodes: ["Docs & APIs", "Agent Router", "Verified Output"],
    links: [
      { label: "AI Agent Development", href: "/services/ai-agents" },
      { label: "Workflow Automation", href: "/services/ai-automation" },
    ],
    icon: Bot,
  },
  {
    index: "02",
    id: "crm-pos",
    title: "Custom CRM & POS Systems",
    summary:
      "Operations-first revenue and checkout platforms engineered around your exact sales workflow, inventory locks, and pricing matrix without paying per-seat SaaS bloat.",
    deliverables: [
      "Lead pipelines, quote builders & automated follow-ups",
      "Touch-ready counter POS checkout & order routing",
      "Real-time multi-location stock & interval locking",
      "Stripe Connect split settlements & role permissions",
    ],
    flowNodes: ["Lead / Order", "State Engine", "Split Settlement"],
    links: [
      { label: "Custom CRM", href: "/services/crm-development" },
      { label: "Custom POS", href: "/services/pos-development" },
    ],
    icon: Database,
  },
  {
    index: "03",
    id: "brand-web-saas",
    title: "Brand Design, Websites & SaaS Platforms",
    summary:
      "Distinctive visual systems, sub-second Next.js storefronts, peer-to-peer marketplaces, and multi-tenant SaaS products engineered for conversion and search crawlers.",
    deliverables: [
      "Brand identity, Figma design systems & interactive UX",
      "Edge-rendered Next.js storefronts & booking portals",
      "Multi-tenant B2B dashboards & technical RFQ flows",
      "Core Web Vitals, technical SEO & JSON-LD schema",
    ],
    flowNodes: ["Figma System", "Full-Stack App", "Global Edge CDN"],
    links: [
      { label: "UI/UX & Brand", href: "/services#design" },
      { label: "Web & SaaS Engineering", href: "/services#engineering" },
    ],
    icon: Layers,
  },
];

const lifecycleCapabilities = [
  {
    index: "04",
    title: "Mobile Apps (iOS & Android)",
    description:
      "React Native and native mobile applications with offline-first local storage, push notifications, barcode/QR workflows, and biometric authentication.",
    stack: ["React Native", "Offline Sync", "App Store & Play"],
    href: "/services#mobile-app",
    icon: Smartphone,
  },
  {
    index: "05",
    title: "QA, Load Testing & Security",
    description:
      "Automated end-to-end Playwright suites, API load stress-testing, strict CSP/security header hardening, and WCAG AA accessibility reviews.",
    stack: ["Playwright E2E", "CSP Hardening", "WCAG AA"],
    href: "/services#quality-assurance",
    icon: ShieldCheck,
  },
  {
    index: "06",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Containerized Docker deployments on AWS, Hetzner, or Vercel with zero-downtime releases, automated CI/CD checks, and runtime telemetry.",
    stack: ["Docker & PM2", "AWS / Edge", "CI/CD Pipelines"],
    href: "/services#devops",
    icon: Terminal,
  },
  {
    index: "07",
    title: "Dedicated Support & Iteration",
    description:
      "Post-launch SLA coverage, dependency upgrades, performance profiling, and embedded feature sprints with the same engineers who built v1.",
    stack: ["SLA Retainers", "24/7 Monitoring", "Weekly Sprints"],
    href: "/services#maintenance",
    icon: Wrench,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  // Bounded scroll-linked parallax drift across columns as the user scrolls past Hero
  const colParallaxLeft = useTransform(smoothProgress, [0, 1], [10, -10]);
  const colParallaxMid = useTransform(smoothProgress, [0, 1], [20, -20]);
  const colParallaxRight = useTransform(smoothProgress, [0, 1], [10, -10]);
  const progressBarScale = useTransform(smoothProgress, [0.05, 0.72], [0, 1]);

  const parallaxValues = [colParallaxLeft, colParallaxMid, colParallaxRight];

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="What Tyrand builds"
      className="relative overflow-x-clip border-b border-neutral-800/80 bg-[#080808]"
    >
      {/* Scroll-linked top architectural tracer line */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressBarScale, transformOrigin: "left" }}
          className="pointer-events-none sticky top-16 z-20 h-[2px] w-full bg-gradient-to-r from-lime-400 via-lime-300 to-transparent sm:top-20"
        />
      )}

      <div className="mx-auto max-w-[1760px] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        {/* Scroll-Reveal Full-Width Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-neutral-800/90 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <h2 className="text-balance font-heading text-3xl font-normal tracking-tight text-[#F5F4EF] sm:text-5xl lg:text-[3.5rem]">
              What we build
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#A3A3A0] sm:text-lg sm:leading-8">
              Brand systems, production web and mobile apps, private AI agents,
              and custom internal CRM and POS software — scoped, engineered, and
              shipped by one senior team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 border border-neutral-800 bg-[#101010] px-5 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-neutral-600 hover:text-[#F5F4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              How we ship
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-neutral-800 bg-[#121212] px-6 py-3 text-sm font-medium text-lime-400 transition-colors hover:border-lime-400 hover:bg-[#171715] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              Explore all capabilities
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Tier 1: Extended 3-Pillar Architecture Bento with Scroll Parallax & Animated Flows */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-7">
          {flagshipPillars.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === item.id;

            return (
              <motion.article
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={
                  prefersReducedMotion ? undefined : { y: parallaxValues[idx] }
                }
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden border border-neutral-800/90 bg-[#10100F] p-7 transition-colors duration-200 hover:border-neutral-600 sm:p-8 xl:p-9"
              >
                {/* Animated active top border highlight on hover */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-lime-400"
                />

                <div>
                  {/* Index & Discipline Icon */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-lime-400">
                      {item.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center border border-neutral-800 bg-[#080808] text-neutral-400 transition-colors duration-200 group-hover:border-lime-400/60 group-hover:text-lime-400">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-normal tracking-tight text-[#F5F4EF] xl:text-[1.75rem]">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-6 text-[#A3A3A0] sm:text-base sm:leading-7">
                    {item.summary}
                  </p>

                  {/* Kinetic 3-Node Pipeline Diagram animated on scroll entry */}
                  <div className="mt-6 border border-neutral-800/90 bg-[#0A0A09] p-3.5">
                    <div className="flex items-center justify-between gap-1.5">
                      {item.flowNodes.map((node, nodeIdx) => (
                        <div key={node} className="flex min-w-0 items-center gap-1.5">
                          <motion.span
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, scale: 0.92 }
                            }
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: 0.35,
                              delay: prefersReducedMotion
                                ? 0
                                : 0.15 + nodeIdx * 0.1,
                            }}
                            className={`truncate border px-2 py-1 text-[11px] font-medium ${
                              nodeIdx === 2
                                ? "border-lime-400/40 bg-lime-400/10 text-lime-300"
                                : "border-neutral-800 bg-[#141413] text-neutral-300"
                            }`}
                          >
                            {node}
                          </motion.span>
                          {nodeIdx < 2 && (
                            <motion.span
                              aria-hidden="true"
                              initial={
                                prefersReducedMotion ? false : { scaleX: 0 }
                              }
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{
                                duration: 0.35,
                                delay: prefersReducedMotion
                                  ? 0
                                  : 0.25 + nodeIdx * 0.1,
                              }}
                              style={{ transformOrigin: "left" }}
                              className="hidden h-px w-4 shrink-0 bg-lime-400/60 sm:block"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Concrete Deliverables List */}
                  <ul className="mt-6 space-y-2.5 border-t border-neutral-800/80 pt-5">
                    {item.deliverables.map((deliv, dIdx) => (
                      <motion.li
                        key={deliv}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -8 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.32,
                          delay: prefersReducedMotion
                            ? 0
                            : 0.1 + dIdx * 0.05,
                        }}
                        className="flex items-start gap-2.5 text-sm text-neutral-300"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-lime-400"
                        />
                        <span>{deliv}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Pillar Deep Links */}
                <div className="mt-7 flex flex-wrap gap-2.5 pt-2">
                  {item.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 border border-neutral-800 bg-[#080808] px-4 py-2.5 text-xs font-medium text-neutral-200 transition-[border-color,color] hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:text-sm"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Tier 2: Full-Lifecycle Engineering & Delivery Strip (Scroll Stagger) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 border border-neutral-800/90 bg-neutral-800/80"
        >
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {lifecycleCapabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-[#0B0B0A]"
                >
                  <Link
                    href={cap.href}
                    className="group flex h-full flex-col justify-between p-6 transition-colors hover:bg-[#131311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-400 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs tabular-nums text-lime-400">
                          {cap.index}
                        </span>
                        <div className="flex items-center gap-2 text-neutral-500 transition-colors group-hover:text-lime-400">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </div>

                      <h3 className="mt-4 font-heading text-xl font-normal text-[#F5F4EF] transition-colors group-hover:text-lime-400">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#A3A3A0]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neutral-800/70 pt-4">
                      {cap.stack.map((item) => (
                        <span
                          key={item}
                          className="border border-neutral-800 bg-[#080808] px-2 py-0.5 text-[11px] text-neutral-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
