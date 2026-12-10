"use client";

import {
  ArrowRight,
  Bot,
  Workflow,
  Database,
  CreditCard,
  Code2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import FadeIn from "./motion/FadeIn";
import StaggerContainer from "./motion/StaggerContainer";
import StaggerItem from "./motion/StaggerItem";
import SectionBackground from "./SectionBackground";

const services = [
  {
    title: "AI Agents & LLM Systems",
    description:
      "Custom tool-using AI agents, retrieval pipelines and zero-retention LLM workflows built for real business decisions.",
    href: "/services/ai-agents",
    icon: Bot,
  },
  {
    title: "AI Workflow Automation",
    description:
      "Automated document parsing, intake routing and multi-step operational pipelines that connect directly to your tools.",
    href: "/services/ai-automation",
    icon: Workflow,
  },
  {
    title: "Custom CRM Development",
    description:
      "Tailored sales pipelines, client portals, role permissions and automated reporting built around how your team actually sells.",
    href: "/services/crm-development",
    icon: Database,
  },
  {
    title: "Custom POS Systems",
    description:
      "Resilient point-of-sale, menu and catalog management, inventory sync and dispatch tracking for retail and food operators.",
    href: "/services/pos-development",
    icon: CreditCard,
  },
  {
    title: "SaaS & Web Platforms",
    description:
      "Multi-tenant Next.js applications, booking engines, marketplaces and APIs engineered for speed, reliability and clear SEO.",
    href: "/services#engineering",
    icon: Code2,
  },
  {
    title: "Mobile, DevOps & Support",
    description:
      "iOS and Android apps, automated CI/CD, cloud infrastructure and long-term maintenance from one engineering team.",
    href: "/services#devops",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="services" aria-label="Our software development services">
      <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800">
          {/* Section Header */}
          <div className="relative overflow-hidden border-b border-neutral-800 px-4 py-12 text-center sm:px-6 sm:py-16 md:px-20 md:py-20 xl:px-72">
            <SectionBackground src="/image/Service-bg.webp" />

            <div className="relative z-10">
              <FadeIn>
                <h2
                  className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl"
                  style={{ lineHeight: "var(--lh-h1)" }}
                >
                  Our Services
                </h2>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
                  AI agents, automation, CRM and POS systems, SaaS platforms and mobile apps engineered from discovery to launch.
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Cards */}
          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-1 divide-y divide-neutral-800 md:grid-cols-2 lg:grid-cols-3 lg:divide-x"
          >
            {services.map(({ title, description, href, icon: Icon }) => (
              <StaggerItem key={title} className="h-full">
                <div className="group flex h-full flex-col justify-between border-b border-neutral-800 p-6 transition-all duration-500 sm:p-8 xl:p-10">
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="mb-8 flex h-14 w-14 items-center justify-center border border-neutral-800 bg-gradient-to-br from-lime-400/20 to-transparent group-hover:border-lime-400/50 group-hover:shadow-[0_0_25px_rgba(163,230,53,0.25)]"
                    >
                      <Icon className="h-7 w-7 text-lime-400 transition-all duration-500 group-hover:scale-110" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-normal tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-neutral-300">
                      {description}
                    </p>
                  </div>
                  <Link
                    href={href}
                    className="mt-8 flex items-center justify-center gap-2 border border-neutral-800 bg-neutral-800 px-5 py-3.5 text-sm font-medium text-white transition hover:border-lime-400 hover:bg-neutral-700 sm:text-base"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
