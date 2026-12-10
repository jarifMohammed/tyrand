import React from "react";
import type { Metadata } from "next";
import OurWorksHero from "./_components/hero";
import OurWorks from "./_components/OurWorks";
import CTA from "../_components/CTA";
import { caseStudies } from "@/data/caseStudies";
import { JsonLd } from "@/components/JsonLd";

const pageTitle = "Portfolio | Software Projects Shipped";
const pageDescription =
  "Marketplaces, booking platforms, AI tools and B2B catalogues Tyrand has designed and built, with the stack and the problem each one solved.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/portfolio",
    type: "website",
  },
  twitter: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://tyrand.dev/portfolio#webpage",
      url: "https://tyrand.dev/portfolio",
      name: "Portfolio | Software Projects Shipped by Tyrand",
      description: pageDescription,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: caseStudies.length,
        itemListElement: caseStudies.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `https://tyrand.dev/case-studies/${study.slug}`,
          name: `${study.clientName}: ${study.title}`,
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
          name: "Portfolio",
          item: "https://tyrand.dev/portfolio",
        },
      ],
    },
  ],
};

export default function PortfolioPage() {
  return (
    <main id="main-content">
      <JsonLd data={portfolioJsonLd} />
      <OurWorksHero />
      <OurWorks />
      <CTA />
    </main>
  );
}
