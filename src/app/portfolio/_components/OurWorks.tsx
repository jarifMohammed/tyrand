"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { caseStudies } from "@/data/caseStudies";
import FadeIn from "../../_components/motion/FadeIn";
import StaggerContainer from "../../_components/motion/StaggerContainer";
import StaggerItem from "../../_components/motion/StaggerItem";

function ProjectImage({
  src,
  alt,
  logo,
  clientName,
}: {
  src: string;
  alt: string;
  logo: string;
  clientName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <div ref={ref} className="relative overflow-hidden border border-neutral-800 bg-neutral-950">
      <motion.div style={{ y }}>
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={800}
          className="h-[260px] w-full scale-[1.03] object-cover object-top sm:h-[320px] md:h-[360px]"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-4 left-4 flex items-center gap-3">
        <div className="flex h-12 items-center border border-neutral-700/80 bg-neutral-950/90 px-3.5 py-2 backdrop-blur-md">
          <Image
            src={logo}
            alt={`${clientName} logo`}
            width={130}
            height={44}
            unoptimized={logo.endsWith(".svg")}
            className="max-h-8 w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default function OurWorks() {
  return (
    <section className="mx-4 border border-neutral-800 pt-16 sm:mx-6 sm:pt-20 md:mx-10 md:pt-28 lg:mx-20 xl:mx-36">
      {/* Heading */}
      <div className="px-4 sm:px-6 md:px-12">
        <FadeIn>
          <div className="max-w-4xl space-y-4">
            <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl">
              Client Case Studies
            </h2>

            <p className="text-lg leading-7 text-neutral-200">
              Each engagement below links to the full technical breakdown: the operational problem solved, architecture modules, and technology stack.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex border border-neutral-800 bg-neutral-900 px-4 py-3">
              <p className="text-base text-white sm:text-xl">
                {caseStudies.length} Shipped Client Case Studies
              </p>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 bg-lime-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
            >
              Filter All Case Studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Projects */}
      <StaggerContainer
        staggerDelay={0.12}
        className="mt-12 grid grid-cols-1 lg:grid-cols-2"
      >
        {caseStudies.map((project) => (
          <StaggerItem key={project.slug}>
            <article className="flex h-full flex-col justify-between border-t border-neutral-800 pb-16 lg:odd:border-r">
              <div>
                {/* Category */}
                <div className="flex items-center justify-between gap-4 border-b border-neutral-800 px-4 py-5 sm:px-6 sm:py-6 md:px-10">
                  <Link
                    href={`/industries/${project.industrySlug}`}
                    className="text-lg font-medium text-neutral-300 transition hover:text-lime-400 sm:text-xl"
                  >
                    {project.category}
                  </Link>
                  <span className="shrink-0 text-xs uppercase tracking-[0.12em] text-lime-400">
                    0{project.order}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-6 px-4 pt-6 sm:px-6 md:px-10">
                  {/* Image + Client Logo */}
                  <ProjectImage
                    src={project.heroImage}
                    alt={`${project.clientName} — ${project.title}`}
                    logo={project.logo}
                    clientName={project.clientName}
                  />

                  {/* Title + Website */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl font-normal tracking-tight text-white sm:text-3xl">
                        <Link
                          href={`/case-studies/${project.slug}`}
                          className="transition hover:text-lime-400"
                        >
                          {project.clientName}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm font-medium text-neutral-400">
                        {project.title}
                      </p>

                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-300 transition hover:border-lime-400 hover:text-lime-400"
                      >
                        {project.website}
                        <ArrowUpRight className="h-4 w-4 text-lime-400" />
                      </a>
                    </div>

                    <Link
                      href={`/case-studies/${project.slug}`}
                      aria-label={`Open ${project.clientName} case study`}
                      className="shrink-0 border border-neutral-800 bg-neutral-900 p-3 transition hover:border-lime-400 hover:bg-neutral-800"
                    >
                      <ArrowUpRight className="h-6 w-6 text-lime-400" />
                    </Link>
                  </div>

                  {/* Problem Solved Highlight */}
                  <div className="border border-neutral-800 bg-[#121212] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Problem Solved
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                      {project.problemSolved}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-base leading-7 text-neutral-400">
                    {project.tldr}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-xs text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="mt-8 px-4 sm:px-6 md:px-10">
                <Link
                  href={`/case-studies/${project.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 border border-neutral-800 bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-lime-400 hover:bg-lime-400 hover:text-neutral-950"
                >
                  Read Full {project.clientName} Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
