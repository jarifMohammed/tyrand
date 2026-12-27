import React from "react";
import type { Metadata } from "next";
import Hero from "./_components/Hero";
import TrustedCompanies from "./_components/Tag";
import Services from "./_components/Services";
import FeaturedWork from "./_components/FeaturedWork";
import FAQ from "./_components/FAQ";
import CTA from "./_components/CTA";
import { homeFaqs } from "@/data/faqs/home";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Tyrand | AI Automation & Custom Software Agency, Helsinki",
  },
  description:
    "Custom AI agents, CRM and SaaS platforms built in Helsinki for startups and scale-ups. 8 shipped case studies, NDA from day one. Get a project estimate.",
  alternates: {
    canonical: "/",
  },
};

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
  ],
};

export default function page() {
  return (
    <main id="main-content">
      <FaqJsonLd faqs={homeFaqs} />
      <JsonLd data={breadcrumbJsonLd} />
      <Hero />
      <TrustedCompanies />
      <Services />
      <FeaturedWork />
      <FAQ />
      <CTA />
    </main>
  );
}
