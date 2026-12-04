import React from "react";
import type { Metadata } from "next";
import OurWorksHero from "./_components/hero";
import OurWorks from "./_components/OurWorks";
import CTA from "../_components/CTA";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "Our Work & Portfolio | Tyrand — Client Case Studies & Architectures",
  description:
    "Browse Tyrand's portfolio and client case studies: Muse Gala, Scuba Life, The Social Chamber, SecondSight, sktchLABS, Instrufix, Vivtex, and Bailun Bio.",
  keywords: [
    "software portfolio",
    "case studies",
    "custom software projects",
    "AI platform development",
    "POS development portfolio",
    "SaaS project examples",
    "biotech digital platform",
    "ecommerce marketplace case study",
    "Tyrand client work",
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
    canonical: "https://tyrand.dev/protfolio",
  },
  openGraph: {
    title: "Our Work | Tyrand — Portfolio & Client Case Studies",
    description:
      "8 real-world software, AI, marketplace, hospitality, and biotech engagements engineered for scale and measurable ROI.",
    url: "https://tyrand.dev/protfolio",
    type: "website",
  },
  twitter: {
    title: "Our Work | Tyrand — Portfolio & Client Case Studies",
    description:
      "8 real-world software, AI, marketplace, hospitality, and biotech engagements engineered for scale and measurable ROI.",
  },
};

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://tyrand.dev/protfolio#webpage",
      url: "https://tyrand.dev/protfolio",
      name: "Our Work & Portfolio | Tyrand",
      description:
        "Portfolio of Tyrand's client engagements and engineering case studies.",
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
          item: "https://tyrand.dev",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Work & Portfolio",
          item: "https://tyrand.dev/protfolio",
        },
      ],
    },
  ],
};

export default function page() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
      />
      <OurWorksHero />
      <OurWorks />
      <CTA />
    </main>
  );
}
