import { Plus, Minus } from "lucide-react";
import { homeFaqs } from "@/data/faqs/home";

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-label="Frequently asked questions about Tyrand"
      className="border-b border-neutral-800/80 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-balance font-heading text-3xl font-normal tracking-tight text-[#F5F4EF] sm:text-4xl">
                Common questions
              </h2>
              <p className="mt-4 text-base leading-7 text-[#A3A3A0]">
                Questions? Email us at{" "}
                <a
                  href="mailto:info.tyrand@gmail.com"
                  className="text-lime-400 underline underline-offset-4 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  info.tyrand@gmail.com
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Native <details>/<summary> List */}
          <div className="divide-y divide-neutral-800 border-y border-neutral-800 lg:col-span-8">
            {homeFaqs.map((faq, index) => (
              <details key={faq.question} open={index === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left transition-colors hover:text-lime-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium text-[#F5F4EF] transition-colors group-open:text-lime-300 sm:text-lg">
                    {faq.question}
                  </h3>
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-neutral-400 group-open:hidden"
                  />
                  <Minus
                    aria-hidden="true"
                    className="hidden h-5 w-5 shrink-0 text-lime-400 group-open:block"
                  />
                </summary>
                <div className="pb-6 pr-8">
                  <p className="text-base leading-7 text-[#A3A3A0]">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
