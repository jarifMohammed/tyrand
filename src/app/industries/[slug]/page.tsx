import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import FadeIn from "@/app/_components/motion/FadeIn";
import { industries, getIndustryBySlug } from "@/data/industries";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { JsonLd } from "@/components/JsonLd";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import CTA from "@/app/_components/CTA";

export async function generateStaticParams() {
  return industries.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = getIndustryBySlug(params.slug);
  if (!data) {
    return { title: "Industry Not Found" };
  }

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: `/industries/${data.slug}`,
    },
    openGraph: {
      title: `${data.metaTitle} | Tyrand`,
      description: data.metaDescription,
      url: `https://tyrand.dev/industries/${data.slug}`,
      type: "website",
    },
    twitter: {
      title: `${data.metaTitle} | Tyrand`,
      description: data.metaDescription,
    },
  };
}

export default function IndustryPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = getIndustryBySlug(params.slug);

  if (!data) {
    notFound();
  }

  const relatedStudies = data.relatedCaseStudySlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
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
        name: "Industries",
        item: "https://tyrand.dev/industries/fintech",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.shortName,
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] text-neutral-300">
      <JsonLd data={breadcrumbJsonLd} />
      <FaqJsonLd faqs={data.faqs} />

      <article>
        {/* Hero */}
        <header className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
          <div className="border border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 sm:py-16 md:px-14 md:py-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400"
            >
              <Link href="/" className="transition hover:text-lime-400">
                Home
              </Link>
              <span>/</span>
              <span>Industries</span>
              <span>/</span>
              <span className="text-lime-400">{data.shortName}</span>
            </nav>

            <FadeIn>
              <h1 className="max-w-4xl font-heading text-3xl font-normal tracking-tight text-white sm:text-5xl">
                {data.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-200 sm:text-xl">
                {data.opening}
              </p>
              <div className="mt-8 space-y-4 max-w-3xl text-base leading-7 text-neutral-400">
                {data.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </FadeIn>
          </div>
        </header>

        {/* Problems we solve */}
        <section
          aria-label={`Problems we solve in ${data.shortName}`}
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-2xl font-normal text-white sm:text-3xl">
              Problems we solve in {data.shortName}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.problemsSolved.map((problem) => (
                <div
                  key={problem.title}
                  className="border border-neutral-800 bg-[#111111] p-6"
                >
                  <h3 className="font-heading text-xl font-normal text-white">
                    {problem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-300 sm:text-base">
                    {problem.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What we build */}
        <section
          aria-label="What we build"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-2xl font-normal text-white sm:text-3xl">
              What we build
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.whatWeBuild.map((item) => (
                <div
                  key={item.title}
                  className="border border-neutral-800 bg-[#111111] p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-lime-400" />
                  <h3 className="mt-4 font-heading text-xl font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-neutral-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related case studies */}
        {relatedStudies.length > 0 && (
          <section
            aria-label="Related case studies"
            className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
          >
            <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
              <h2 className="font-heading text-2xl font-normal text-white sm:text-3xl">
                Related case studies
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedStudies.map((study) => (
                  <Link
                    key={study.slug}
                    href={`/case-studies/${study.slug}`}
                    className="group flex flex-col justify-between border border-neutral-800 bg-[#111111] p-6 transition hover:border-lime-400/60"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                          {study.clientName}
                        </span>
                        <ArrowRight className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-lime-400" />
                      </div>
                      <h3 className="mt-3 font-heading text-xl font-normal text-white group-hover:text-lime-400">
                        {study.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-neutral-400">
                        {data.relatedCaseStudyNotes?.[study.slug] ?? study.problemSolved}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Security and compliance */}
        <section
          aria-label="Security and compliance"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              <ShieldCheck className="h-4 w-4" />
              Engineering Controls
            </div>
            <h2 className="mt-2 font-heading text-2xl font-normal text-white sm:text-3xl">
              Security and compliance
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-300">
              {data.securityAndCompliance.summary}
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              {data.securityAndCompliance.practices.map((practice) => (
                <li
                  key={practice}
                  className="flex items-start gap-3 border border-neutral-800 bg-[#111111] p-4 text-sm leading-6 text-neutral-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-label="Industry FAQ"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-2xl font-normal text-white sm:text-3xl">
              FAQ
            </h2>
            <dl className="mt-6 space-y-5">
              {data.faqs.map((faq) => (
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

            <div className="mt-12 border border-neutral-800 bg-neutral-900/30 p-8 text-center">
              <h2 className="font-heading text-2xl font-normal tracking-tight text-white">
                Ready to Innovate in {data.shortName}?
              </h2>
              <p className="mt-3 text-neutral-400">
                We sign mutual NDAs before reviewing technical requirements.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block bg-lime-400 px-8 py-3 text-base font-semibold text-zinc-900 transition hover:bg-lime-300"
              >
                Start a Confidential Conversation
              </Link>
            </div>
          </div>
        </section>
      </article>

      <CTA />
    </main>
  );
}
