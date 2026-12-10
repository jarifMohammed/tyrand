import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Cpu, TrendingUp } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import CaseStudiesList from "./_components/CaseStudiesList";
import CTA from "@/app/_components/CTA";
import FadeIn from "@/app/_components/motion/FadeIn";
import { JsonLd } from "@/components/JsonLd";
import { FaqJsonLd } from "@/components/FaqJsonLd";

const pageTitle = "Case Studies: Shipped AI & Software";
const pageDescription =
  "Explore 8 software engineering case studies: Muse Gala, Scuba Life, The Social Chamber, SecondSight, sktchLABS, Instrufix, Vivtex, and Bailun Bio.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/case-studies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

const indexFaqs = [
  {
    question: "What types of software projects are covered in Tyrand's case studies?",
    answer:
      "The case studies cover peer-to-peer rental marketplaces (Muse Gala), multi-stage cohort and hourly booking platforms (Scuba Life, The Social Chamber), zero-retention AI strategy tools (SecondSight), generative AI photo-to-print pipelines (sktchLABS), local repair directories (Instrufix), and biotech or industrial portals (Vivtex, Bailun Bio).",
  },
  {
    question: "How does Tyrand connect architecture decisions to business outcomes?",
    answer:
      "Each engagement starts from the operational bottleneck—preventing double-bookings with atomic locks, replacing manual email scheduling with self-serve checkout, isolating sensitive AI inputs with zero data retention, or structuring technical catalogues for international RFQs.",
  },
  {
    question: "Does Tyrand sign NDAs for confidential product work?",
    answer:
      "Yes. Tyrand signs mutual Non-Disclosure Agreements from initial discovery and structures zero-retention AI boundaries, ephemeral media handling, and role-based access controls to protect client intellectual property.",
  },
];

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://tyrand.dev/case-studies#webpage",
      url: "https://tyrand.dev/case-studies",
      name: "Tyrand Client Case Studies",
      description: pageDescription,
      isPartOf: { "@id": "https://tyrand.dev/#website" },
      publisher: { "@id": "https://tyrand.dev/#organization" },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: caseStudies.length,
        itemListElement: caseStudies.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `https://tyrand.dev/case-studies/${study.slug}`,
          name: `${study.clientName}: ${study.title}`,
          description: study.tldr,
        })),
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
      ],
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D]">
      <JsonLd data={collectionJsonLd} />
      <FaqJsonLd faqs={indexFaqs} />

      {/* Hero Section */}
      <section className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="relative overflow-hidden border border-neutral-800 py-16 sm:py-20 md:py-28">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/image/contect-hero-bg.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-25"
              quality={45}
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, rgba(163, 230, 53, 0.12), transparent 70%)",
              }}
            />
          </div>
          <div className="absolute inset-0 bg-black/50" />

          <FadeIn className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400"
            >
              <Link href="/" className="transition hover:text-lime-400">
                Home
              </Link>
              <span>/</span>
              <span className="text-lime-400">Case Studies</span>
            </nav>

            <h1 className="font-heading text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-6xl">
              Software Case Studies and Technical Breakdowns
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
              Examine how businesses across Australia, Singapore, the UAE, the United States, and China solve booking concurrency, data confidentiality, and B2B discovery challenges.
            </p>

            {/* Trust Pillars */}
            <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <Cpu className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Systems Architecture</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Atomic booking locks, idempotent workflows, and zero-retention AI boundaries.
                </p>
              </div>
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <TrendingUp className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Operational Outcomes</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Built to remove manual coordination, support self-serve checkout, and qualify B2B RFQs.
                </p>
              </div>
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <ShieldCheck className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Privacy &amp; NDAs</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Designed for UAE PDPL workflows, ephemeral photo purging, and strict NDAs.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Filterable Case Studies Directory */}
      <CaseStudiesList />

      {/* FAQ Section */}
      <section
        aria-label="Case Studies Frequently Asked Questions"
        className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
      >
        <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-14 sm:px-10 md:px-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              Engineering &amp; Buyer FAQ
            </p>
            <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white">
              How Tyrand Builds Custom Software
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {indexFaqs.map((faq) => (
              <div key={faq.question} className="border border-neutral-800 bg-neutral-950/60 p-6">
                <h3 className="text-base font-semibold leading-snug text-white">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-8">
            <p className="text-sm text-neutral-300">
              Want to discuss how a similar architecture applies to your project?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-lime-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
            >
              Book an Architecture Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
