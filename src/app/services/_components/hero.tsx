"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "../../_components/motion/FadeIn";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden border border-neutral-800 py-16 sm:py-20 md:py-28">
      {/* Optimized background */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/image/Service-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
          quality={45}
          loading="lazy"
        />
        <div
          className="absolute inset-0 animate-bg-glow-slow"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(163, 230, 53, 0.1), transparent 70%)",
            opacity: 0.2,
          }}
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      <div className="animate-border-glow absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-400/30 to-transparent" />

      <FadeIn className="relative z-10 mx-4 flex flex-col items-center gap-6 px-4 text-center sm:mx-6 sm:px-6 md:mx-10 lg:mx-20 xl:mx-36">
        <h1 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-5xl">
          Software Development Services
        </h1>
        <p className="max-w-3xl text-base leading-7 text-neutral-200 sm:text-lg sm:leading-8 lg:text-xl">
          AI agents, workflow automation, custom CRM and POS systems, full-stack web and mobile apps, QA, DevOps, and ongoing support.
        </p>

        {/* Dedicated Service Pages */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          {[
            { label: "AI Agent Development", href: "/services/ai-agents" },
            { label: "AI Workflow Automation", href: "/services/ai-automation" },
            { label: "Custom CRM Development", href: "/services/crm-development" },
            { label: "Custom POS Development", href: "/services/pos-development" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border border-lime-400/30 bg-neutral-950/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400 transition hover:bg-lime-400 hover:text-neutral-950"
            >
              {item.label} &rarr;
            </Link>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
