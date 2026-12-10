import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pricingTiers, engagementModels } from "@/data/pricing";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import type { Faq } from "@/data/faqs/home";

const pageTitle = "How Much Does Custom Software Cost?";
const pageDescription =
  "Transparent engagement models, typical project price ranges and delivery timelines for custom web apps, AI agents, CRM and POS systems.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/pricing",
  },
};

const pricingFaqs: Faq[] = [
  {
    question: "What engagement models does Tyrand offer?",
    answer:
      "We offer fixed-scope delivery for well-defined builds, time-and-materials sprints for evolving products, and monthly retainers for ongoing engineering and maintenance.",
  },
  {
    question: "What moves a software project budget up or down?",
    answer:
      "Integration count, compliance requirements, custom role permissions, real-time data locking and third-party hardware connectors have the largest impact on engineering hours.",
  },
];

export default function PricingPage() {
  if (pricingTiers.length === 0) {
    notFound();
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] py-16 text-neutral-300">
      <FaqJsonLd faqs={pricingFaqs} />
      <div className="mx-4 border border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:mx-6 sm:px-10 md:mx-10 md:px-14 lg:mx-20 xl:mx-36">
        <h1 className="font-heading text-3xl font-normal text-white sm:text-5xl">
          How Much Does Custom Software Cost?
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-neutral-300">
          Explore our engagement models and typical price and timeline ranges per project type.
        </p>

        {engagementModels.length > 0 && (
          <section className="mt-12">
            <h2 className="font-heading text-2xl text-white sm:text-3xl">Engagement Models</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {engagementModels.map((model) => (
                <div key={model.name} className="border border-neutral-800 bg-[#111111] p-6">
                  <h3 className="text-xl font-medium text-white">{model.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-lime-400">
                    Best for: {model.bestFor}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-neutral-400">{model.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 overflow-x-auto">
          <h2 className="font-heading text-2xl text-white sm:text-3xl">
            Typical Project Ranges
          </h2>
          <table className="mt-6 w-full border-collapse border border-neutral-800 text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900 text-white">
                <th className="p-4">Project Type</th>
                <th className="p-4">Typical Price Range</th>
                <th className="p-4">Typical Timeline</th>
                <th className="p-4">Includes</th>
              </tr>
            </thead>
            <tbody>
              {pricingTiers.map((tier) => (
                <tr key={tier.projectType} className="border-b border-neutral-800">
                  <td className="p-4 font-medium text-white">{tier.projectType}</td>
                  <td className="p-4 text-lime-400">{tier.typicalPriceRange}</td>
                  <td className="p-4">{tier.typicalTimeline}</td>
                  <td className="p-4 text-neutral-400">{tier.includes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-12">
          <h2 className="font-heading text-2xl text-white sm:text-3xl">FAQ</h2>
          <dl className="mt-6 space-y-4">
            {pricingFaqs.map((faq) => (
              <div key={faq.question} className="border border-neutral-800 bg-[#111111] p-5">
                <dt className="font-semibold text-white">{faq.question}</dt>
                <dd className="mt-2 text-sm text-neutral-400">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-block bg-lime-400 px-8 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
          >
            Request a Custom Estimate
          </Link>
        </div>
      </div>
    </main>
  );
}
