import type { Metadata } from "next";
import ServicesHero from "./_components/hero";
import ServiceDetails from "./_components/ServiceDetails";
import CTA from "../_components/CTA";

const pageTitle = "Software Development Services: AI, Web & Mobile";
const pageDescription =
  "AI agents, full-stack web and mobile apps, QA, DevOps and long-term support from one team. See what Tyrand builds and how each engagement works.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/services",
    type: "website",
  },
  twitter: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <ServicesHero />
      <ServiceDetails />
      <CTA />
    </main>
  );
}
