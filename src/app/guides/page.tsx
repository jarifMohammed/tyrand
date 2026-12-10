import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedGuides } from "@/lib/guides";
import CTA from "@/app/_components/CTA";

const pageTitle = "Engineering Guides";
const pageDescription =
  "Practical technical guides on booking locks, zero-retention LLM pipelines, local SEO marketplaces, and B2B product catalogues.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/guides",
  },
};

export default function GuidesPage() {
  const guides = getPublishedGuides();

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] text-neutral-300">
      <section className="mx-4 border border-neutral-800 bg-[#0A0A0A] px-6 py-16 sm:mx-6 sm:px-10 md:mx-10 md:px-14 lg:mx-20 xl:mx-36">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400"
        >
          <Link href="/" className="hover:text-lime-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-lime-400">Guides</span>
        </nav>

        <h1 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-5xl">
          Software Engineering Guides
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-neutral-400">
          Architectural notes on AI workflows, booking concurrency, local SEO directories, and B2B product catalogues.
        </p>

        {guides.length === 0 ? (
          <div className="mt-12 border border-neutral-800 bg-[#111111] p-8">
            <p className="text-base text-neutral-300">
              Engineering guides are currently in editorial review. Explore our{" "}
              <Link href="/case-studies" className="text-lime-400 underline">
                8 client case studies
              </Link>{" "}
              or{" "}
              <Link href="/services" className="text-lime-400 underline">
                software development services
              </Link>{" "}
              in the meantime.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group border border-neutral-800 bg-[#111111] p-6 transition hover:border-lime-400/60"
              >
                <p className="text-xs uppercase tracking-[0.12em] text-neutral-500">
                  {guide.publishedAt}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-normal text-white group-hover:text-lime-400">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-neutral-400">
                  {guide.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <CTA />
    </main>
  );
}
