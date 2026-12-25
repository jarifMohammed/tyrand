"use client";

import Link from "next/link";
import TextReveal from "./motion/TextReveal";
import FadeIn from "./motion/FadeIn";
import MagneticButton from "./motion/MagneticButton";
import SectionBackground from "./SectionBackground";

export default function CTA() {
  return (
    <section id="contact-cta" aria-label="Start your project with Tyrand">
      <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="relative overflow-hidden border-x border-b border-neutral-800 px-4 py-12 sm:px-6 sm:py-16 md:px-20 md:py-20 xl:px-72">
          <SectionBackground src="/image/CTA.webp" />

          <div className="relative z-10">
            <div className="mx-auto flex flex-col items-center text-center">
              <TextReveal
                text="Have a project in mind?"
                as="h2"
                className="font-heading text-3xl font-normal leading-tight tracking-tight text-white md:text-4xl xl:text-5xl"
              />
              <FadeIn delay={0.25}>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">
                  Tell us what you&apos;re building and we&apos;ll reply with a clear scope and next steps.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="mt-10 inline-block bg-lime-400 px-8 py-4 text-lg font-medium text-neutral-900 transition-all duration-300 hover:bg-lime-300 hover:shadow-[0_0_40px_rgba(163,230,53,0.35)]"
                  >
                    Get in touch
                  </Link>
                </MagneticButton>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
