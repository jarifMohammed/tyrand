"use client";

import { Layers, ShieldCheck, Code2, Wrench } from "lucide-react";
import { motion } from "motion/react";
import FadeIn from "./motion/FadeIn";
import StaggerContainer from "./motion/StaggerContainer";
import StaggerItem from "./motion/StaggerItem";
import SectionBackground from "./SectionBackground";

const features = [
  {
    title: "Design and code in one team",
    description:
      "Our designers and engineers work together in weekly sprints, so prototypes match what ships.",
    icon: Layers,
  },
  {
    title: "NDAs from the first call",
    description:
      "We sign a mutual NDA before reviewing your product specs, internal data, or architecture.",
    icon: ShieldCheck,
  },
  {
    title: "Code you own and can maintain",
    description:
      "We ship typed TypeScript, Next.js, and PostgreSQL with clear docs your future hires can pick up.",
    icon: Code2,
  },
  {
    title: "Ongoing support after launch",
    description:
      "We stick around for bug fixes, security patches, dependency updates, and new features.",
    icon: Wrench,
  },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" aria-label="Why teams work with Tyrand">
      <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800">
          {/* Header */}
          <div className="relative overflow-hidden border-b border-neutral-800 px-4 py-12 text-center sm:px-6 sm:py-16 md:px-20 md:py-20 xl:px-72">
            <SectionBackground src="/image/Why-Choose.webp" />

            <div className="relative z-10">
              <FadeIn>
                <h2
                  className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl"
                  style={{ lineHeight: "var(--lh-h1)" }}
                >
                  Why teams work with us
                </h2>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
                  Direct access to the engineers building your product, clear milestones, and no bloated layers.
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Cards */}
          <StaggerContainer
            staggerDelay={0.12}
            className="grid grid-cols-1 divide-y divide-neutral-800 md:grid-cols-2 md:divide-x"
          >
            {features.map(({ title, description, icon: Icon }, index) => (
              <StaggerItem key={index}>
                <div className="p-6 sm:p-10 lg:p-16 xl:p-20">
                  <div className="mb-8 flex items-center gap-5">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center border border-neutral-800 bg-gradient-to-br from-lime-400/20 to-transparent"
                    >
                      <Icon className="h-7 w-7 text-lime-400" />
                    </motion.div>
                    <h3 className="font-heading text-xl font-normal tracking-tight text-white sm:text-2xl lg:text-3xl">
                      {title}
                    </h3>
                  </div>
                  <p className="text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
                    {description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
