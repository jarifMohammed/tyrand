import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { servicePages, getServiceBySlug, getRelatedServices } from "@/data/services";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { JsonLd } from "@/components/JsonLd";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import CTA from "@/app/_components/CTA";

export async function generateStaticParams() {
  return servicePages.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: "website",
      url: `https://tyrand.dev/services/${service.slug}`,
      title: `${service.metaTitle} | Tyrand`,
      description: service.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} | Tyrand`,
      description: service.metaDescription,
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  const relatedStudies = service.relatedCaseStudySlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const otherServices = getRelatedServices(service.slug);
  const pageUrl = `https://tyrand.dev/services/${service.slug}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.h1,
        serviceType: service.serviceType,
        description: service.metaDescription,
        url: pageUrl,
        provider: { "@id": "https://tyrand.dev/#organization" },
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
            name: "Services",
            item: "https://tyrand.dev/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.h1,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D]">
      <JsonLd data={schemaGraph} />
      <FaqJsonLd faqs={service.faqs} />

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
              <Link href="/services" className="transition hover:text-lime-400">
                Services
              </Link>
              <span>/</span>
              <span className="text-lime-400">{service.h1}</span>
            </nav>

            <h1 className="max-w-4xl font-heading text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-200 sm:text-xl">
              {service.opening}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-lime-400 px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
              >
                Request a Project Estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border border-neutral-800 bg-neutral-900 px-6 py-3.5 text-sm font-medium text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
              >
                All Services
              </Link>
            </div>
          </div>
        </header>

        {/* Overview */}
        <section
          aria-label="Overview"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <div className="max-w-4xl space-y-5 text-base leading-8 text-neutral-300 sm:text-lg">
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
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
            <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
              What we build
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.whatWeBuild.map((item) => (
                <div
                  key={item.title}
                  className="border border-neutral-800 bg-[#111111] p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-lime-400" />
                  <h3 className="mt-4 font-heading text-xl font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How a project runs */}
        <section
          aria-label="How a project runs"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
              How a project runs
            </h2>

            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5">
              {service.howProjectRuns.map((phase) => (
                <li
                  key={phase.step}
                  className="border border-neutral-800 bg-[#111111] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-lime-400">
                    Phase {phase.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-400">
                    {phase.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Tech stack */}
        <section
          aria-label="Tech stack"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              <Cpu className="h-4 w-4" />
              Engineering Stack
            </div>
            <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white">
              Tech stack
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {service.techStack.map((tech) => (
                <li
                  key={tech}
                  className="border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related work — hidden when there are no confirmed case studies */}
        {relatedStudies.length > 0 && (
          <section
            aria-label="Related work"
            className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
          >
            <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
              <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
                Related work
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedStudies.map((study) => (
                  <Link
                    key={study.slug}
                    href={`/case-studies/${study.slug}`}
                    className="group border border-neutral-800 bg-[#111111] p-6 transition hover:border-lime-400/60"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                        {study.clientName}
                      </span>
                      <ArrowRight className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-lime-400" />
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-normal text-white group-hover:text-lime-400">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-neutral-400">
                      {study.problemSolved}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Cost and timeline — hidden until owner supplies confirmed ranges */}
        {service.costAndTimeline && (
          <section
            aria-label="Cost and timeline"
            className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
          >
            <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
              <h2 className="font-heading text-3xl font-normal tracking-tight text-white">
                Cost and timeline
              </h2>
              <p className="mt-4 max-w-3xl text-base text-neutral-300">
                {service.costAndTimeline.summary}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.costAndTimeline.ranges.map((r) => (
                  <div key={r.label} className="border border-neutral-800 bg-[#111111] p-5">
                    <dt className="text-xs uppercase tracking-[0.12em] text-neutral-400">
                      {r.label}
                    </dt>
                    <dd className="mt-2 text-lg font-semibold text-lime-400">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section
          aria-label="Frequently asked questions"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
              FAQ
            </h2>
            <dl className="mt-8 space-y-6">
              {service.faqs.map((faq) => (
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

        {/* Other Services */}
        <section
          aria-label="Explore other services"
          className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
        >
          <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
            <h2 className="font-heading text-2xl font-normal text-white sm:text-3xl">
              Explore other services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="border border-neutral-800 bg-[#111111] p-5 transition hover:border-lime-400/60"
                >
                  <p className="font-heading text-xl text-white">{other.h1}</p>
                  <p className="mt-2 text-xs text-neutral-400">
                    {other.metaDescription}
                  </p>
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
