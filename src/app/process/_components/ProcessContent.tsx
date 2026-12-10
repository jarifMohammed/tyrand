"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, GitBranch, Gauge, ShieldCheck, TestTube2, LineChart } from "lucide-react";
import { motion, useInView } from "motion/react";
import FadeIn from "../../_components/motion/FadeIn";
import TextReveal from "../../_components/motion/TextReveal";
import StaggerContainer from "../../_components/motion/StaggerContainer";
import StaggerItem from "../../_components/motion/StaggerItem";
import CountUp from "../../_components/motion/CountUp";
import { siteStats } from "@/data/site-stats";

const steps = [
  {
    number: "01",
    title: "Discovery & Requirements",
    subtitle: "Understand scope and constraints",
    description:
      "We conduct stakeholder interviews, workflow audits, and technical feasibility analyses. Every build starts with understanding your users, business objectives, and existing systems so we scope the right architecture first.",
    deliverables: [
      "Project brief & scope document",
      "User personas & journey maps",
      "Technical feasibility report",
      "Workflow & integration audit",
    ],
  },
  {
    number: "02",
    title: "UX Architecture & UI Design",
    subtitle: "Design usable systems before coding",
    description:
      "Our design team maps information architecture, user flows, and interactive prototypes. We focus on clear hierarchy, accessible contrast, and predictable navigation so users complete tasks without friction.",
    deliverables: [
      "Wireframes & user flows",
      "Figma prototypes",
      "Design system & component library",
      "Usability review notes",
    ],
  },
  {
    number: "03",
    title: "Engineering & Development",
    subtitle: "Type-safe production code",
    description:
      "Engineers translate approved designs into maintainable code using React, Next.js, TypeScript, and PostgreSQL. We ship with CI/CD pipelines, automated testing, and infrastructure-as-code so changes stay predictable.",
    deliverables: [
      "Production codebase",
      "CI/CD pipeline & deployment scripts",
      "API documentation",
      "Unit & integration test suites",
    ],
  },
  {
    number: "04",
    title: "QA & Performance Tuning",
    subtitle: "Verify behaviour across devices",
    description:
      "Cross-browser testing, Lighthouse audits, accessibility checks, and load testing verify that your product behaves reliably under real usage before release.",
    deliverables: [
      "QA test plan & coverage report",
      "Lighthouse & Core Web Vitals audit",
      "WCAG accessibility checks",
      "Security & dependency scan",
    ],
  },
  {
    number: "05",
    title: "Delivery & Continuous Support",
    subtitle: "Operate and iterate post-launch",
    description:
      "We deploy with rollback-ready pipelines, set up structured logging and error tracking, and support ongoing feature iterations and dependency upgrades after launch.",
    deliverables: [
      "Zero-downtime production deploy",
      "Monitoring & alerting setup",
      "Performance & uptime reports",
      "Post-launch iteration sprints",
    ],
  },
];

const principles = [
  {
    title: "Type-Safe Everything",
    description:
      "End-to-end TypeScript from database schemas to UI components catches data mismatches at compile time rather than in production.",
    icon: Code2,
  },
  {
    title: "Infrastructure as Code",
    description:
      "Servers, pipelines, and environment configs live in version control so deployments are reproducible and rollback-ready.",
    icon: GitBranch,
  },
  {
    title: "Performance by Default",
    description:
      "Server-side rendering, edge caching, image optimisation, and lazy loading are built into every release.",
    icon: Gauge,
  },
  {
    title: "Security-First Mindset",
    description:
      "OWASP checks, dependency audits, CSP headers, and encrypted secret storage are included from the first commit.",
    icon: ShieldCheck,
  },
  {
    title: "Automated Quality Gates",
    description:
      "Every pull request runs lint checks, type verification, and automated tests before merging.",
    icon: TestTube2,
  },
  {
    title: "Observable Systems",
    description:
      "Structured logging and error reporting give teams clear visibility into application health.",
    icon: LineChart,
  },
];

function TimelineStep({ step }: { step: (typeof steps)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-start gap-6 sm:gap-8 md:flex-row md:gap-16"
    >
      <div className="relative z-10 mt-1 flex-shrink-0 md:mt-2">
        <motion.div
          animate={{
            borderColor: isInView ? "rgba(163,230,53,0.5)" : "rgba(38,38,38,1)",
            color: isInView ? "#a3e635" : "#737373",
            boxShadow: isInView
              ? "0 0 20px rgba(163,230,53,0.3)"
              : "0 0 0px rgba(163,230,53,0)",
          }}
          transition={{ duration: 0.5 }}
          className="flex h-10 w-10 items-center justify-center rounded-full border bg-[#0A0A0A] font-mono text-xs font-medium sm:h-12 sm:w-12 sm:text-sm"
        >
          {step.number}
        </motion.div>
      </div>

      <div className="max-w-3xl flex-1 pl-11 sm:pl-0">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-lime-400/80">
          {step.subtitle}
        </span>
        <h2 className="mb-6 font-heading text-2xl font-normal tracking-tight text-white sm:text-3xl md:text-4xl">
          {step.title}
        </h2>
        <p className="mb-10 text-sm leading-relaxed text-neutral-400 sm:text-base md:text-lg">
          {step.description}
        </p>

        <div className="border-l border-neutral-800 pl-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Key Deliverables
          </p>
          <StaggerContainer staggerDelay={0.06} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {step.deliverables.map((d) => (
              <StaggerItem key={d}>
                <li className="flex list-none items-center gap-3 text-sm text-neutral-300">
                  <span className="h-[1px] w-3 bg-lime-400/50" />
                  {d}
                </li>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProcessContent() {
  const [lineHeight, setLineHeight] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.min(Math.max((viewH - rect.top) / (rect.height + viewH * 0.3), 0), 1);
      setLineHeight(progress * 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main
      className="relative min-h-screen bg-[#0A0A0A]"
      style={{
        background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(163,230,53,0.06), transparent 40%)`,
        backgroundColor: "#0A0A0A",
      }}
    >
      <div className="mx-4 border-x border-neutral-800 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        {/* HERO */}
        <section
          aria-label="Our development process"
          className="relative overflow-hidden border-b border-neutral-800 bg-transparent"
        >
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="relative mx-auto max-w-5xl px-4 py-12 text-center sm:px-6 sm:py-16 md:py-20 lg:py-28">
            <FadeIn>
              <span className="mb-6 inline-block rounded-full border border-lime-400/20 bg-lime-400/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
                Our Process
              </span>
            </FadeIn>
            <TextReveal
              text="Our Software Development Process"
              as="h1"
              className="mb-6 font-heading text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            />
            <FadeIn delay={0.3}>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-neutral-400 md:text-xl">
                A structured, five-phase methodology from initial discovery and UX architecture through engineering, QA, and long-term support.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* STATS BAR — renders only when owner-supplied values exist in data/site-stats.ts */}
        {siteStats.length > 0 && (
          <section aria-label="Key statistics" className="border-b border-neutral-800 bg-transparent">
            <dl className="grid grid-cols-2 divide-x divide-neutral-800 md:grid-cols-4">
              {siteStats.map((stat) => (
                <div key={stat.label} className="px-6 py-10 text-center md:py-14">
                  <dd className="font-heading text-3xl font-normal text-lime-400 md:text-4xl">
                    <CountUp target={stat.value} />
                  </dd>
                  <dt className="mt-2 text-sm font-medium uppercase tracking-wider text-neutral-500">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* TIMELINE */}
        <section
          ref={sectionRef}
          aria-label="Development timeline"
          className="relative px-4 py-16 sm:px-8 sm:py-24 md:px-20 md:py-32"
        >
          <div className="absolute bottom-40 left-[103px] top-40 hidden w-px bg-neutral-800/40 md:block">
            <div
              className="w-full bg-gradient-to-b from-lime-400 via-lime-400/50 to-transparent"
              style={{ height: `${lineHeight}%`, transition: "height 0.12s ease-out" }}
            />
          </div>
          <div className="absolute bottom-40 left-[36px] top-40 w-px bg-neutral-800/40 md:hidden">
            <div
              className="w-full bg-gradient-to-b from-lime-400 via-lime-400/50 to-transparent"
              style={{ height: `${lineHeight}%`, transition: "height 0.12s ease-out" }}
            />
          </div>
          <div className="relative z-10 space-y-24 md:space-y-32">
            {steps.map((step, idx) => (
              <TimelineStep key={idx} step={step} />
            ))}
          </div>
        </section>

        {/* PRINCIPLES */}
        <section
          aria-label="Engineering principles"
          className="border-t border-neutral-800 pt-16 sm:pt-20 md:pt-28"
        >
          <div className="space-y-8 px-4 sm:space-y-12 sm:px-6 md:px-12">
            <div className="max-w-5xl space-y-4">
              <FadeIn>
                <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl">
                  Engineering Principles
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-lg leading-7 text-neutral-200">
                  Every codebase we ship follows these engineering practices to keep systems reliable, observable, and easy to extend.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div className="inline-flex bg-neutral-800 px-4 py-3">
                <p className="text-xl text-white">Engineering Standards</p>
              </div>
            </FadeIn>
          </div>
          <div className="mt-12 border-t border-neutral-800">
            <StaggerContainer
              staggerDelay={0.08}
              className="grid grid-cols-1 border-y border-neutral-800 lg:grid-cols-2 xl:grid-cols-3"
            >
              {principles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <StaggerItem key={i}>
                    <div className="group relative overflow-hidden border-b border-neutral-800 p-6 transition-colors duration-500 last:border-r-0 hover:bg-neutral-900/20 sm:p-8 md:p-12 xl:border-r">
                      <div className="mb-7">
                        <Icon className="h-8 w-8 text-neutral-500 transition-colors duration-500 group-hover:text-lime-400" />
                      </div>
                      <h3 className="relative mb-3 font-heading text-xl font-normal leading-8 tracking-tight text-neutral-200 transition-colors duration-300 group-hover:text-white">
                        {p.title}
                      </h3>
                      <p className="relative text-sm leading-relaxed text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                        {p.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section aria-label="Get in touch" className="relative border-t border-neutral-800 bg-transparent">
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
          <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20 md:py-28 lg:py-36">
            <TextReveal
              text="Ready to scope your next build?"
              as="h2"
              className="mb-5 font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl"
            />
            <FadeIn delay={0.2}>
              <p className="mb-10 text-lg text-neutral-400">
                Share your goals and technical constraints to start with discovery.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <a
                href="/contact"
                className="inline-block bg-lime-400 px-10 py-4 text-lg font-bold text-neutral-900 transition-all duration-300 hover:bg-lime-300 hover:shadow-[0_0_40px_rgba(163,230,53,0.25)]"
              >
                Get in Touch
              </a>
            </FadeIn>
          </div>
        </section>
      </div>
    </main>
  );
}
