import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuideBySlug, getPublishedGuides } from "@/lib/guides";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { JsonLd } from "@/components/JsonLd";
import CTA from "@/app/_components/CTA";

export async function generateStaticParams() {
  return getPublishedGuides().map((g) => ({
    slug: g.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }

  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://tyrand.dev/guides/${guide.slug}`,
      title: `${guide.title} | Tyrand`,
      description: guide.description,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt ?? guide.publishedAt,
    },
  };
}

export default function GuideDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    notFound();
  }

  const caseStudy = guide.relatedCaseStudy
    ? getCaseStudyBySlug(guide.relatedCaseStudy)
    : undefined;
  const pageUrl = `https://tyrand.dev/guides/${guide.slug}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt ?? guide.publishedAt,
        author: { "@id": "https://tyrand.dev/#organization" },
        publisher: { "@id": "https://tyrand.dev/#organization" },
        mainEntityOfPage: pageUrl,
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
            name: "Guides",
            item: "https://tyrand.dev/guides",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
          },
        ],
      },
    ],
  };

  const blocks = guide.body.split(/\n{2,}/).filter(Boolean);

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] text-neutral-300">
      <JsonLd data={schemaGraph} />

      <article className="mx-4 border border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:mx-6 sm:px-10 sm:py-16 md:mx-10 md:px-14 lg:mx-20 xl:mx-36">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-400"
        >
          <Link href="/" className="hover:text-lime-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-lime-400">
            Guides
          </Link>
          <span>/</span>
          <span className="text-lime-400">{guide.title}</span>
        </nav>

        <header className="max-w-3xl border-b border-neutral-800 pb-8">
          <h1 className="font-heading text-3xl font-normal leading-tight text-white sm:text-5xl">
            {guide.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.12em] text-neutral-400">
            <span>By {guide.author}</span>
            <time dateTime={guide.publishedAt}>Published {guide.publishedAt}</time>
            {guide.updatedAt && (
              <time dateTime={guide.updatedAt}>Updated {guide.updatedAt}</time>
            )}
          </div>
        </header>

        <div className="mt-10 max-w-3xl space-y-6 text-base leading-8 text-neutral-300 sm:text-lg">
          {blocks.map((block, idx) => {
            if (block.startsWith("## ")) {
              return (
                <h2
                  key={idx}
                  className="pt-4 font-heading text-2xl font-normal text-white sm:text-3xl"
                >
                  {block.replace(/^##\s+/, "")}
                </h2>
              );
            }
            return <p key={idx}>{block}</p>;
          })}
        </div>

        {(caseStudy || guide.relatedService) && (
          <aside className="mt-12 border border-neutral-800 bg-[#111111] p-6">
            <h2 className="font-heading text-xl text-white">Related Resources</h2>
            <div className="mt-4 flex flex-wrap gap-4">
              {caseStudy && (
                <Link
                  href={`/case-studies/${caseStudy.slug}`}
                  className="border border-lime-400/40 bg-lime-400/10 px-4 py-2 text-sm font-medium text-lime-400 transition hover:bg-lime-400 hover:text-neutral-950"
                >
                  Case Study: {caseStudy.clientName} &rarr;
                </Link>
              )}
              {guide.relatedService && (
                <Link
                  href={guide.relatedService}
                  className="border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
                >
                  Related Service &rarr;
                </Link>
              )}
            </div>
          </aside>
        )}
      </article>

      <CTA />
    </main>
  );
}
