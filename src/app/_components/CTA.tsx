import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="contact-cta"
      aria-label="Start your project with Tyrand"
      className="bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-8 border border-neutral-800 bg-[#121212] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-balance font-heading text-3xl font-normal tracking-tight text-[#F5F4EF] sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-base leading-7 text-[#A3A3A0] sm:text-lg">
              Tell us what you&apos;re building and we&apos;ll reply with a clear scope and next steps.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-lime-400 px-8 py-4 text-base font-semibold text-neutral-950 transition-[background-color,box-shadow] duration-200 hover:bg-lime-300 hover:shadow-[0_0_28px_rgba(163,230,53,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
          >
            Get in touch
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
