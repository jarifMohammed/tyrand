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
    title: "AI Agents",
    description:
      "Assistants that read your docs, call internal APIs, and draft structured outputs for your team.",
    href: "/services/ai-agents",
    icon: Bot,
  },
  {
    title: "Workflow Automation",
    description:
      "Connect forms, PDFs, and back-office tools so routine handoffs run without manual copying.",
    href: "/services/ai-automation",
    icon: Workflow,
  },
  {
    title: "Custom CRM",
    description:
      "Track leads, quotes, client portals, and billing in one system built around how you sell.",
    href: "/services/crm-development",
    icon: Database,
  },
  {
    title: "POS Systems",
    description:
      "Counter checkout, menu updates, stock sync, and order tracking unified in one place.",
    href: "/services/pos-development",
    icon: CreditCard,
  },
  {
    title: "Websites & SaaS",
    description:
      "Fast web apps, marketplaces, and booking systems built with Next.js and PostgreSQL.",
    href: "/services#engineering",
    icon: Code2,
  },
  {
    title: "Mobile, Cloud & Support",
    description:
      "iOS and Android apps, cloud deployments, and ongoing updates after launch.",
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
                  What we build
                </h2>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
                  Brand design, websites, mobile apps, AI workflows, and internal business software.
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
