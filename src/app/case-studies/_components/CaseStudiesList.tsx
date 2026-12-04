"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Layers, CheckCircle2 } from "lucide-react";
import { caseStudies, caseStudyCategories, type CaseStudy } from "@/data/caseStudies";
import FadeIn from "@/app/_components/motion/FadeIn";

function matchesCategory(study: CaseStudy, category: string): boolean {
  if (category === "All") return true;
  if (category === "AI & Strategy") {
    return study.industrySlug === "ai";
  }
  if (category === "SaaS & Platforms") {
    return study.industrySlug === "saas";
  }
  if (category === "E-Commerce & Marketplaces") {
    return study.industrySlug === "ecommerce" || study.slug === "muse-gala" || study.slug === "instrufix";
  }
  if (category === "Biotech & Industrial") {
    return study.industrySlug === "healthtech" || study.industrySlug === "logistics";
  }
  return true;
}

export default function CaseStudiesList() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const filtered = caseStudies.filter((study) => matchesCategory(study, activeCategory));

  return (
    <section aria-label="Client Case Studies Directory" className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
      <div className="border-x border-b border-neutral-800 bg-[#0D0D0D]">
        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 px-4 py-6 sm:px-8 md:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              Verified Client Architectures ({filtered.length})
            </p>
            <h2 className="mt-1 font-heading text-2xl font-normal tracking-tight text-white sm:text-3xl">
              Real Problems Solved Across 8 Industries
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies by category">
            {caseStudyCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`border px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition sm:text-sm ${
                    active
                      ? "border-lime-400 bg-lime-400 text-neutral-950"
                      : "border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-neutral-600 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 divide-y divide-neutral-800 lg:grid-cols-2 lg:divide-x">
          {filtered.map((study, index) => (
            <FadeIn key={study.slug} delay={Math.min(index * 0.05, 0.3)}>
              <article className="flex h-full flex-col justify-between p-6 transition-colors duration-300 hover:bg-neutral-900/30 sm:p-8 md:p-10">
                <div>
                  {/* Top Bar: Logo + Category + Region */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800/80 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-24 items-center justify-center border border-neutral-800 bg-neutral-950 px-3 py-2">
                        <Image
                          src={study.logo}
                          alt={`${study.clientName} logo`}
                          width={96}
                          height={40}
                          unoptimized={study.logo.endsWith(".svg")}
                          className="max-h-8 w-auto object-contain"
                        />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                          {study.industryLabel}
                        </span>
                        <span className="text-xs text-neutral-400">{study.region}</span>
                      </div>
                    </div>

                    <a
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${study.clientName} live website`}
                      className="inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-300 transition hover:border-lime-400 hover:text-lime-400"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mt-6">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                      0{study.order} — {study.clientName}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl">
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="transition hover:text-lime-400"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-neutral-300">
                      {study.tagline}
                    </p>
                  </div>

                  {/* Core Problem Solved (AEO Callout) */}
                  <div className="mt-6 border border-neutral-800 bg-[#121212] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Problem Solved
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      {study.problemSolved}
                    </p>
                  </div>

                  {/* Outcomes Strip */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {study.outcomes.map((outcome) => (
                      <div
                        key={outcome.label}
                        className="border border-neutral-800/80 bg-neutral-950/60 p-3"
                      >
                        <p className="text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                          {outcome.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {outcome.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <Layers className="mr-1 h-4 w-4 text-neutral-500" />
                    {study.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="border border-neutral-800 bg-neutral-900/50 px-2.5 py-1 text-xs text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800/80 pt-6">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-2 bg-lime-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
                  >
                    Read Full Case Study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/industries/${study.industrySlug}`}
                    className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-400 transition hover:text-lime-400"
                  >
                    {study.industryLabel} Practice →
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
