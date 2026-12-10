import React from "react";
import type { Metadata } from "next";
import ContactUs from "./_components/hero";
import ContactInfo from "./_components/ContactInfo";
import ContactForm from "./_components/ContactForm";
import FAQ from "../_components/FAQ";
import AboutCTA from "./_components/AboutCTA";

const pageTitle = "Contact Tyrand | Get a Project Estimate";
const pageDescription =
  "Contact Tyrand in Helsinki for custom software, AI agents, CRM/POS systems, and SaaS engineering. Protected under NDA from day one.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/contact",
    type: "website",
  },
  twitter: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <ContactUs />
      <ContactInfo />
      <ContactForm />
      <FAQ />
      <AboutCTA />
    </main>
  );
}
