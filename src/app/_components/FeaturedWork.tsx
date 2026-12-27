"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

const featuredSlugs = [
  "muse-gala",
  "secondsight",
  "sktchlabs",
  "the-social-chamber",
  "vivtex",
  "bailun-bio",
];

const featuredStudies = featuredSlugs
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

const engineeringPromises = [
  {
    index: "01",
    title: "Design & code in one team",
    detail: "Designers and engineers ship in the same weekly sprint.",
  },
  {
    index: "02",
    title: "Mutual NDA from day one",
    detail: "Signed before reviewing specs, data, or product plans.",
  },
  {
    index: "03",
    title: "Code you own",
    detail: "Typed TypeScript, Next.js, and PostgreSQL with clear docs.",
  },
  {
    index: "04",
    title: "Post-launch support",
    detail: "Bug fixes, dependency upgrades, and new features after launch.",
  },
];

export default function FeaturedWork() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);

  const count = featuredStudies.length;

  const stepDrawer = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  const handleRackKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      stepDrawer(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      stepDrawer(-1);
    }
  };

  return (
    <section
      id="featured-work"
      aria-label="Shipped client work and engineering standards"
      className="relative overflow-x-clip border-b border-neutral-800/80 bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-[1760px] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        {/* Scroll-Reveal Full-Width Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-neutral-800/90 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <h2 className="text-balance font-heading text-3xl font-normal tracking-tight text-[#F5F4EF] sm:text-5xl lg:text-[3.5rem]">
              Shipped work, not slides
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#A3A3A0] sm:text-lg sm:leading-8">
              Hover or select any tucked drawer below to slide it open and inspect
              how we solved booking collisions, zero-retention AI, and global
              B2B quoting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div className="flex items-center gap-2">
              <span className="mr-1 text-xs tabular-nums text-neutral-400">
                0{activeIndex + 1} / 0{count}
              </span>
              <button
                type="button"
                aria-label="Open previous project drawer"
                onClick={() => stepDrawer(-1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-neutral-800 bg-[#121212] text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Open next project drawer"
                onClick={() => stepDrawer(1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-neutral-800 bg-[#121212] text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-neutral-800 bg-[#141412] px-6 py-3 text-sm font-medium text-[#F5F4EF] transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              View full portfolio
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Widescreen Side-by-Side Blurred Sliding Drawer Rack */}
        <motion.div
          onKeyDown={handleRackKeyDown}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 lg:h-[540px] lg:flex-row lg:gap-3 xl:h-[580px]"
        >
          {featuredStudies.map((study, idx) => {
            const isActive = idx === activeIndex;
            const drawerNum = `0${idx + 1}`;

            return (
              <motion.article
                key={study.slug}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: 24 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden border bg-[#111110] transition-[flex-grow,height,border-color] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  isActive
                    ? "h-[430px] border-neutral-600 lg:h-full lg:flex-[5.4]"
                    : "h-[80px] border-neutral-800/90 hover:border-neutral-600 lg:h-full lg:flex-[0.58]"
                }`}
              >
                {/* Sharp Base Site Preview (moves purely via compositor opacity/transform) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden bg-[#080808]"
                >
                  <Image
                    src={study.heroImage}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className={`object-cover object-top transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isActive
                        ? "scale-100 opacity-80"
                        : "scale-[1.06] opacity-40"
                    }`}
                  />

                  {/* Bottom contrast scrim for open text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 via-50% to-[#080808]/25" />

                  {/* Static Frosted Blur Veil: only opacity animates, avoiding 60fps blur kernel repaints */}
                  <div
                    className={`absolute inset-0 bg-[#090908]/65 backdrop-blur-md transition-opacity duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isActive
                        ? "opacity-0"
                        : "opacity-100 group-hover:opacity-75"
                    }`}
                  />
                </div>

                {/* Top Active Lime Hairline */}
                <div
                  aria-hidden="true"
                  className={`relative z-20 h-[2px] w-full origin-left transition-[transform,opacity,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? "scale-x-100 bg-lime-400 opacity-100"
                      : "scale-x-0 bg-neutral-500 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                  }`}
                />

                {/* Tucked Drawer Spine Tab (smoothly crossfades out when open) */}
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-label={`Slide open ${study.clientName} project drawer`}
                  tabIndex={isActive ? -1 : 0}
                  onClick={() => setActiveIndex(idx)}
                  className={`absolute inset-0 z-10 flex h-full w-full items-center justify-between gap-4 p-5 text-left transition-opacity duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-400 lg:flex-col lg:items-center lg:justify-between lg:px-3 lg:py-6 ${
                    isActive
                      ? "pointer-events-none opacity-0"
                      : "opacity-100 delay-150"
                  }`}
                >
                  <div className="flex items-center gap-3 lg:flex-col lg:gap-2">
                    <span className="font-mono text-xs tabular-nums text-neutral-500 transition-colors group-hover:text-lime-400">
                      {drawerNum}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-700 transition-colors group-hover:bg-lime-400" />
                  </div>

                  <div className="flex min-w-0 flex-1 items-center lg:justify-center">
                    <span className="truncate font-heading text-lg font-normal text-neutral-300 transition-colors group-hover:text-[#F5F4EF] lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-xl">
                      {study.clientName}
                    </span>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-neutral-800 bg-[#121210]/90 text-neutral-400 transition-colors group-hover:border-lime-400/70 group-hover:text-lime-400">
                    <Plus aria-hidden="true" className="h-4 w-4" />
                  </span>
                </button>

                {/* Open Drawer Interior Tray */}
                <div
                  aria-hidden={!isActive}
                  className={`relative z-10 flex h-full w-full flex-col justify-between p-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8 lg:p-9 motion-reduce:transition-none ${
                    isActive
                      ? "pointer-events-auto translate-x-0 opacity-100 delay-[180ms]"
                      : "pointer-events-none translate-x-4 opacity-0"
                  }`}
                >
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="border border-lime-400/40 bg-lime-400/10 px-2.5 py-1 font-mono text-xs tabular-nums text-lime-300">
                        {drawerNum}
                      </span>
                      <span className="text-xs font-medium text-neutral-200">
                        {study.industryLabel} · {study.region}
                      </span>
                    </div>

                    {study.outcomes[0] && (
                      <span className="border border-neutral-700/80 bg-[#121210]/90 px-3 py-1 text-xs font-medium text-[#F5F4EF]">
                        {study.outcomes[0].value}
                      </span>
                    )}
                  </div>

                  {/* Case Study Core Details */}
                  <div className="mt-auto pb-5 pt-20 sm:pt-24">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-neutral-800 bg-[#121210] p-1.5">
                        <Image
                          src={study.logo}
                          alt={`${study.clientName} logo`}
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <h3 className="font-heading text-3xl font-normal tracking-tight text-[#F5F4EF] sm:text-4xl">
                        {study.clientName}
                      </h3>
                    </div>

                    <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-200 sm:text-base sm:leading-7">
                      {study.problemSolved}
                    </p>
                  </div>

                  {/* Bottom Stack & CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800/80 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {study.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-neutral-800 bg-[#0A0A09]/90 px-2.5 py-1 text-xs text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/case-studies/${study.slug}`}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                    >
                      Read case study
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Scroll-Staggered Engineering Promises Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-6 border border-neutral-800 bg-[#080808] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8"
        >
          {engineeringPromises.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
              }}
            >
              <span className="font-mono text-xs tabular-nums text-lime-400">
                {item.index}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-[#F5F4EF]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-[#A3A3A0]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
