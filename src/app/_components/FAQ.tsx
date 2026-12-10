import { Plus, Minus } from "lucide-react";
import FadeIn from "./motion/FadeIn";
import SectionBackground from "./SectionBackground";
import { homeFaqs } from "@/data/faqs/home";

export default function FAQ() {
  const half = Math.ceil(homeFaqs.length / 2);
  const columns = [homeFaqs.slice(0, half), homeFaqs.slice(half)];

  return (
    <section id="faq" aria-label="Frequently asked questions about Tyrand">
      <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800">
          {/* Header */}
          <div className="relative overflow-hidden border-b border-neutral-800 px-4 py-12 text-center sm:px-6 sm:py-16 md:px-20 md:py-20 xl:px-72">
            <SectionBackground src="/image/FAQ.webp" />

            <div className="relative z-10">
              <FadeIn>
                <h2
                  className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl"
                  style={{ lineHeight: "var(--lh-h1)" }}
                >
                  Frequently Asked Questions
                </h2>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="mt-4 text-lg text-neutral-300">
                  Still have any questions? Contact our team via{" "}
                  <a
                    href="mailto:info.tyrand@gmail.com"
                    className="cursor-pointer text-lime-400 hover:underline"
                  >
                    info.tyrand@gmail.com
                  </a>
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Native <details>/<summary> FAQ Grid — all answers rendered in server HTML, works without JS & via keyboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-neutral-800">
            {columns.map((colFaqs, colIdx) => (
              <div key={colIdx}>
                {colFaqs.map((faq, index) => {
                  const faqIndex = colIdx * half + index;
                  return (
                    <details
                      key={faq.question}
                      open={faqIndex === 0}
                      className="group border-b border-neutral-800"
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-6 text-left transition hover:bg-neutral-900/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:gap-6 sm:px-8 sm:py-8 [&::-webkit-details-marker]:hidden">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-neutral-800 bg-gradient-to-b from-neutral-800 to-transparent font-heading text-lg font-normal text-white transition group-open:border-lime-400/50 group-open:text-lime-400 sm:h-16 sm:w-16 sm:text-2xl">
                          {String(faqIndex + 1).padStart(2, "0")}
                        </span>
                        <div className="flex flex-1 items-center justify-between gap-6 pt-1">
                          <h3 className="text-base font-medium text-white transition-colors group-open:text-lime-300 sm:text-xl">
                            {faq.question}
                          </h3>
                          <Plus className="h-6 w-6 shrink-0 text-white group-open:hidden" />
                          <Minus className="hidden h-6 w-6 shrink-0 text-lime-400 group-open:block" />
                        </div>
                      </summary>
                      <div className="px-4 pb-6 pl-[4.5rem] sm:px-8 sm:pb-8 sm:pl-[7.5rem]">
                        <p className="text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
