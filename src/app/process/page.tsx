import type { Metadata } from "next";
import ProcessContent from "./_components/ProcessContent";

const pageTitle = "Our Software Development Process";
const pageDescription =
  "How Tyrand runs a software project in 5 phases: discovery, UX/UI design, engineering, QA and performance tuning, and delivery with ongoing support.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
    url: "https://tyrand.dev/process",
    type: "website",
  },
  twitter: {
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

export default function ProcessPage() {
  return <ProcessContent />;
}
