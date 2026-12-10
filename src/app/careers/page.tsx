import type { Metadata } from "next";
import CareersContent from "./_components/CareersContent";

const pageTitle = "Careers | Join Our Engineering Team";
const pageDescription =
  "Open engineering and design roles at Tyrand: Senior Full-Stack Engineer, UI/UX Designer, and DevOps Engineer. Remote-first, Helsinki-based.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/careers",
    type: "website",
  },
  twitter: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

export default function CareersPage() {
  return <CareersContent />;
}
