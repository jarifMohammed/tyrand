import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Cpu, TrendingUp } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import CaseStudiesList from "./_components/CaseStudiesList";
import CTA from "@/app/_components/CTA";
import FadeIn from "@/app/_components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Case Studies | Tyrand — Real-World Software, AI & SaaS Engineering",
  description:
    "Explore 9 technical and commercial case studies from Tyrand's client portfolio: Muse Gala, Vendo Food, Scuba Life, The Social Chamber, SecondSight, sktchLABS, Instrufix, Vivtex, and Bailun Bio.",
  keywords: [
    "software engineering case studies",
    "AI platform case studies",
    "SaaS architecture examples",
    "custom ecommerce marketplace case study",
    "POS software case study",
    "biotech web platform",
    "UAE PDPL AI software",
    "Tyrand portfolio case studies",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://tyrand.dev/case-studies",
  },
  openGraph: {
    title: "Client Case Studies | Tyrand — Deep Tech Software Agency",
    description:
      "How Tyrand architects high-concurrency marketplaces, zero-retention enterprise AI, POS logistics, and biotech platforms across 9 global engagements.",
    url: "https://tyrand.dev/case-studies",
    type: "website",
    images: [
      {
        url: "/image/tyrand_logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Tyrand Client Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Case Studies | Tyrand",
    description:
      "9 technical & business case studies across AI, E-Commerce, POS, Hospitality, Biotech & Manufacturing.",
    images: ["/image/tyrand_logo.jpeg"],
  },
};

const indexFaqs = [
  {
    question: "What types of software projects does Tyrand deliver in its client case studies?",
    answer:
      "Tyrand engineers custom peer-to-peer rental marketplaces (Muse Gala), cloud POS and delivery ecosystems (Vendo Food), multi-stage cohort and hourly space booking platforms (Scuba Life, The Social Chamber), zero-retention enterprise AI strategy systems (SecondSight), privacy-first generative AI media pipelines (sktchLABS), hyperlocal service directories (Instrufix), and biotech/industrial portals (Vivtex, Bailun Bio).",
  },
  {
    question: "How does Tyrand balance engineering depth with measurable commercial ROI?",
    answer:
      "Every architecture starts from the revenue bottleneck—eliminating double-booking race conditions, replacing manual email scheduling with self-serve checkout, enforcing zero-retention data compliance to pass enterprise InfoSec review, or structuring technical specs to accelerate global B2B RFQs.",
  },
  {
    question: "Does Tyrand sign NDAs and support strict regional compliance such as GDPR or UAE PDPL?",
    answer:
      "Yes. Tyrand operates under strict confidentiality and mutual NDAs from discovery onward, architecting zero-data-retention AI boundaries, GDPR-ready ephemeral media lifecycles, PCI-DSS payment flows, and UAE PDPL-compliant enterprise systems.",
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
      description:
        "Detailed engineering and business case studies covering 9 client platforms across AI, SaaS, E-Commerce, Hospitality, Biotech, and Industrial Manufacturing.",
      isPartOf: { "@id": "https://tyrand.dev/#website" },
      publisher: {
        "@type": "Organization",
        name: "Tyrand",
        url: "https://tyrand.dev",
      },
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
          item: "https://tyrand.dev",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: "https://tyrand.dev/case-studies",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: indexFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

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
              quality={75}
              priority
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
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400">
              <Link href="/" className="transition hover:text-lime-400">
                Home
              </Link>
              <span>/</span>
              <span className="text-lime-400">Case Studies</span>
            </nav>

            <h1 className="font-heading text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering Case Studies That Prove Commercial Impact
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
              Explore how real businesses across Australia, Singapore, the UAE, the United States, and China solve high-stakes operational, compliance, and growth challenges—from zero-retention AI strategy to high-concurrency rental logistics.
            </p>

            {/* Executive Trust Pillars */}
            <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <Cpu className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Senior Systems Architecture</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Atomic locking, idempotent POS queues, and hardened zero-retention AI boundaries.
                </p>
              </div>
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <TrendingUp className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Revenue-First Execution</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Built to eliminate manual bottlenecks, raise checkout conversion, and win enterprise RFQs.
                </p>
              </div>
              <div className="border border-neutral-800 bg-neutral-950/70 p-4 backdrop-blur-sm">
                <ShieldCheck className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-sm font-semibold text-white">Compliance & Strict NDAs</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Engineered for UAE PDPL, GDPR ephemeral privacy, GMP bioprocess specs, and PCI flows.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Filterable Case Studies Directory */}
      <CaseStudiesList />

      {/* AEO FAQ Section */}
      <section aria-label="Case Studies Frequently Asked Questions" className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-14 sm:px-10 md:px-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">
              Engineering & Buyer FAQ
            </p>
            <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white">
              How Tyrand Turns Complex Requirements Into Production Software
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
              Want to see how a similar architecture applies to your roadmap?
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
