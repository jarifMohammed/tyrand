import type { Metadata } from "next";
import AboutContent from "./_components/AboutContent";

const pageTitle = "About Tyrand | Software Agency for AI, CRM and SaaS";
const pageDescription =
  "Tyrand builds AI automation, CRM, POS and SaaS platforms for startups and enterprises. Read our story, our values and how we work with clients.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://tyrand.dev/about",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
