import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Quote,
} from "lucide-react";
import {
  caseStudies,
  getCaseStudyBySlug,
  getRelatedCaseStudies,
} from "@/data/caseStudies";
import CTA from "@/app/_components/CTA";
import FadeIn from "@/app/_components/motion/FadeIn";
import { JsonLd } from "@/components/JsonLd";
import { FaqJsonLd } from "@/components/FaqJsonLd";

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://tyrand.dev/case-studies/${study.slug}`,
      title: `${study.metaTitle} | Tyrand`,
      description: study.metaDescription,
      publishedTime: study.publishedAt,
      modifiedTime: study.updatedAt ?? study.publishedAt,
      authors: study.author ? [study.author.name] : ["Tyrand"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.metaTitle} | Tyrand`,
      description: study.metaDescription,
    },
  };
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const related = getRelatedCaseStudies(study.slug, 3);
  const canonicalUrl = `https://tyrand.dev/case-studies/${study.slug}`;
  const ogImageUrl = `https://tyrand.dev/case-studies/${study.slug}/opengraph-image`;

  const articleAndBreadcrumb = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline: `${study.clientName}: ${study.title}`,
        description: study.metaDescription,
        datePublished: study.publishedAt,
        dateModified: study.updatedAt ?? study.publishedAt,
        author: study.author
          ? {
              "@type": "Person",
              name: study.author.name,
              ...(study.author.linkedin ? { url: study.author.linkedin } : {}),
            }
          : { "@id": "https://tyrand.dev/#organization" },
        publisher: { "@id": "https://tyrand.dev/#organization" },
        mainEntityOfPage: canonicalUrl,
        image: ogImageUrl,
        about: {
          "@type": "Organization",
          name: study.clientName,
          url: study.website,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://tyrand.dev/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: "https://tyrand.dev/case-studies",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.clientName,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D]">
      <JsonLd data={articleAndBreadcrumb} />
      <FaqJsonLd faqs={study.faqs} />

      <article>
        {/* Hero Header */}
        <header className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
          <div className="relative overflow-hidden border border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 sm:py-16 md:px-14 md:py-20">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                background:
                  "radial-gradient(ellipse at 20% 20%, rgba(163, 230, 53, 0.14), transparent 60%)",
              }}
            />

            <div className="relative z-10">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400"
              >
                <Link href="/" className="transition hover:text-lime-400">
                  Home
                </Link>
                <span>/</span>
                <Link href="/case-studies" className="transition hover:text-lime-400">
                  Case Studies
                </Link>
                <span>/</span>
                <span className="text-lime-400">{study.clientName}</span>
              </nav>

              {/* Client Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-6 border-b border-neutral-800 pb-8">
                <div className="flex flex-wrap items-center gap-5">
                  <div className="flex h-16 w-32 items-center justify-center border border-neutral-800 bg-neutral-950 px-4 py-2">
                    <Image
                      src={study.logo}
                      alt={`${study.clientName} logo`}
                      width={120}
                      height={48}
                      unoptimized={study.logo.endsWith(".svg")}
                      className="max-h-10 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                        {study.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                        <MapPin className="h-3.5 w-3.5 text-lime-400" />
                        {study.region}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-neutral-400">
                      Client Engagement #{study.order} —{" "}
                      <Link
                        href={`/industries/${study.industrySlug}`}
                        className="text-neutral-200 underline decoration-neutral-700 underline-offset-4 transition hover:text-lime-400"
                      >
                        {study.industryLabel}
                      </Link>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={study.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:border-lime-400 hover:text-lime-400"
                  >
                    <Globe className="h-4 w-4" />
                    Visit {study.clientName}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
                  >
                    Build Similar System
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Main H1 & Byline */}
              <FadeIn className="mt-8 max-w-4xl">
                <h1 className="font-heading text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {study.clientName}: {study.title}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.12em] text-neutral-400">
                  {study.author && (
                    <span>
                      By{" "}
                      {study.author.linkedin ? (
                        <a
                          href={study.author.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-200 underline hover:text-lime-400"
                        >
                          {study.author.name}
                        </a>
                      ) : (
                        <span className="text-neutral-200">{study.author.name}</span>
                      )}{" "}
                      ({study.author.role})
                    </span>
                  )}
                  <time dateTime={study.publishedAt}>Published {study.publishedAt}</time>
                  {study.updatedAt && (
                    <time dateTime={study.updatedAt}>Updated {study.updatedAt}</time>
                  )}
                </div>
                <p className="mt-5 text-lg leading-8 text-neutral-300 sm:text-xl">
                  {study.tagline}
                </p>
              </FadeIn>

              {/* Live Website First-Page Preview */}
              <div className="mt-8 overflow-hidden border border-neutral-800 bg-neutral-950">
                <Image
                  src={study.heroImage}
                  alt={`${study.clientName} website first-page preview`}
                  width={1280}
                  height={800}
                  className="h-auto w-full object-cover object-top"
                />
              </div>

              {/* AEO Executive Answer Box ("At a Glance / TL;DR") */}
              <div
                aria-label="Executive Summary"
                className="mt-10 border border-lime-400/30 bg-[#11150D] p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                  <Sparkles className="h-4 w-4" />
                  Executive Summary — Problem &amp; Solution at a Glance
                </div>
                <p className="mt-3 text-base leading-7 text-neutral-100 sm:text-lg">
                  {study.tldr}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Key Results / Outcomes Strip (owner-supplied measured results take precedence over labels) */}
        <section
          aria-label="Commercial and Technical Outcomes"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          {study.results && study.results.length > 0 ? (
            <div className="grid grid-cols-1 divide-y divide-neutral-800 border-x border-b border-neutral-800 bg-[#0F0F0F] md:grid-cols-3 md:divide-x md:divide-y-0">
              {study.results.map((result) => (
                <div key={result.metric} className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    {result.metric}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-normal text-lime-400 sm:text-3xl">
                    {result.value}
                  </p>
                  {result.context && (
                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {result.context}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 divide-y divide-neutral-800 border-x border-b border-neutral-800 bg-[#0F0F0F] md:grid-cols-3 md:divide-x md:divide-y-0">
              {study.outcomes.map((outcome) => (
                <div key={outcome.label} className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    {outcome.label}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-normal text-lime-400 sm:text-3xl">
                    {outcome.value}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {outcome.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Business Context + Challenge vs Solution */}
        <section
          aria-label="Business Context, Challenge and Engineering Solution"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D]">
            {/* Context */}
            <div className="border-b border-neutral-800 px-6 py-10 sm:px-10 md:px-14">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                01 / Business Context
              </p>
              <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
                Understanding {study.clientName}&apos;s Business Model
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-8 text-neutral-300 sm:text-lg">
                {study.businessContext}
              </p>
            </div>

            {/* 2-Column Challenge vs Solution */}
            <div className="grid grid-cols-1 divide-y divide-neutral-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Challenges */}
              <div className="p-6 sm:p-10 md:p-14">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
                  <AlertTriangle className="h-4 w-4" />
                  02 / The Engineering &amp; Revenue Bottleneck
                </div>
                <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
                  {study.challengeTitle}
                </h2>
                <ul className="mt-6 space-y-4">
                  {study.challenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-neutral-300 sm:text-base"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions */}
              <div className="p-6 sm:p-10 md:p-14">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                  <CheckCircle2 className="h-4 w-4" />
                  03 / How We Engineered the Solution
                </div>
                <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
                  {study.solutionTitle}
                </h2>
                <ul className="mt-6 space-y-4">
                  {study.solutions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-neutral-300 sm:text-base"
                    >
                      <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-lime-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* System Architecture Blueprint + Tech Stack */}
        <section
          aria-label="Technical Architecture Blueprint"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                  <Cpu className="h-4 w-4" />
                  04 / Production System Architecture
                </div>
                <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
                  Core Engineering Modules &amp; Stack
                </h2>
              </div>
              <Link
                href="/services"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400 transition hover:text-lime-400"
              >
                Explore Tyrand Engineering Services →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {study.architectureModules.map((mod, idx) => (
                <div
                  key={mod.layer}
                  className="border border-neutral-800 bg-[#111111] p-6"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                    Module 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {mod.layer}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="mt-8 border-t border-neutral-800 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Technologies &amp; Standards Applied
              </p>
              <div className="flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-neutral-800 bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-neutral-200 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Strategic Takeaway */}
            <div className="mt-10 border border-neutral-800 bg-gradient-to-r from-neutral-900/90 to-[#11150D] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-lime-400" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                    Engineering &amp; Commercial Takeaway
                  </p>
                  <p className="mt-2 text-base leading-7 text-neutral-200 sm:text-lg">
                    {study.salesTakeaway}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
                    >
                      Scope Your Project Under NDA
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/process"
                      className="inline-flex items-center gap-2 border border-neutral-700 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
                    >
                      See Our 5-Phase Process
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Optional Client Quote (renders only when owner supplies quote with permission) */}
        {study.quote && (
          <section
            aria-label="Client Quote"
            className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
          >
            <div className="border-x border-b border-neutral-800 bg-[#111111] px-6 py-12 sm:px-10 md:px-14">
              <Quote className="h-7 w-7 text-lime-400" />
              <blockquote className="mt-4 max-w-3xl font-heading text-xl leading-relaxed text-white sm:text-2xl">
                &ldquo;{study.quote.text}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm text-neutral-400">
                <strong className="text-neutral-200">{study.quote.name}</strong> —{" "}
                {study.quote.role}, {study.quote.company}
              </p>
            </div>
          </section>
        )}

        {/* Per-Case-Study FAQ */}
        <section
          aria-label="Case Study Questions and Answers"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              05 / Technical &amp; Business Q&amp;A
            </p>
            <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
              Frequently Asked Questions About This Solution
            </h2>

            <dl className="mt-8 space-y-6">
              {study.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border border-neutral-800 bg-[#111111] p-6"
                >
                  <dt className="text-base font-semibold text-white sm:text-lg">
                    {faq.question}
                  </dt>
                  <dd className="mt-3 text-sm leading-7 text-neutral-300 sm:text-base">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related Case Studies Internal Link Mesh */}
        <section
          aria-label="Related Case Studies"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-heading text-2xl font-normal text-white sm:text-3xl">
                  More Client Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 transition hover:text-lime-400"
              >
                <ArrowLeft className="h-4 w-4" />
                View All 8 Case Studies
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="group flex flex-col justify-between border border-neutral-800 bg-[#111111] p-6 transition hover:border-lime-400/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                        {item.clientName}
                      </span>
                      <ArrowRight className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-lime-400" />
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-normal leading-snug text-white group-hover:text-lime-400">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                      {item.problemSolved}
                    </p>
                  </div>
                  <span className="mt-5 text-xs uppercase tracking-[0.12em] text-neutral-500">
                    {item.region}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      <CTA />
    </main>
  );
}
