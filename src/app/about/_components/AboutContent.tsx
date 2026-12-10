"use client";

import Image from "next/image";
import { Zap, Code, Shield, Eye, Users, Rocket } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import FadeIn from "../../_components/motion/FadeIn";
import TextReveal from "../../_components/motion/TextReveal";
import StaggerContainer from "../../_components/motion/StaggerContainer";
import StaggerItem from "../../_components/motion/StaggerItem";
import { teamMembers, companyFacts } from "@/data/team";
import { site } from "@/data/site";

const values = [
  {
    title: "Radical Transparency",
    description:
      "We build in the open with our partners, communicating technical trade-offs honestly and keeping milestone status visible.",
    icon: Eye,
  },
  {
    title: "Engineering as Craft",
    description:
      "We design clean schemas, modular APIs, and maintainable TypeScript architectures instead of quick patches that accrue debt.",
    icon: Code,
  },
  {
    title: "Verification First",
    description:
      "Every deployment goes through automated type checks, linting, and functional reviews to keep releases dependable.",
    icon: Shield,
  },
  {
    title: "Velocity with Purpose",
    description:
      "By standardizing CI/CD pipelines and shared components, our engineers ship production features quickly without cutting corners.",
    icon: Zap,
  },
  {
    title: "Design Driven",
    description:
      "Enterprise workflows deserve clear interfaces. We design responsive layouts and accessible controls tailored to real users.",
    icon: Users,
  },
  {
    title: "Long-Term Reliability",
    description:
      "We build on proven frameworks and infrastructure so your product remains straightforward to operate and extend after launch.",
    icon: Rocket,
  },
];

export default function AboutContent() {
  const quoteRef = useRef<HTMLDivElement>(null);
  const quoteInView = useInView(quoteRef, { once: true, amount: 0.5 });

  return (
    <main className="relative min-h-screen bg-[#0A0A0A]">
      <div className="mx-4 border-x border-neutral-800 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        {/* HERO */}
        <section
          aria-label="About Tyrand hero"
          className="relative overflow-hidden border-b border-neutral-800 bg-transparent"
        >
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24 md:py-32 lg:py-40">
            <FadeIn>
              <span className="mb-6 inline-block rounded-full border border-lime-400/20 bg-lime-400/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
                About Tyrand
              </span>
            </FadeIn>
            <TextReveal
              text="About Tyrand"
              as="h1"
              className="mb-8 font-heading text-3xl font-normal leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            />
            <FadeIn delay={0.3}>
              <div className="mx-auto max-w-3xl">
                <p className="text-lg leading-loose text-neutral-400 md:text-xl">
                  {site.description}
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* COMPANY FACTS — rendered only when owner-supplied facts exist */}
        {companyFacts.length > 0 && (
          <section aria-label="Company facts" className="border-b border-neutral-800">
            <dl className="grid grid-cols-1 divide-y divide-neutral-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {companyFacts.map((fact) => (
                <div key={fact.label} className="px-6 py-8 text-center">
                  <dd className="font-heading text-2xl font-normal text-lime-400 sm:text-3xl">
                    {fact.value}
                  </dd>
                  <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
                    {fact.label}
                  </dt>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* THE STORY */}
        <section
          aria-label="Our story"
          className="relative border-b border-neutral-800 bg-transparent px-4 py-16 sm:px-6 sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="mb-10 font-heading text-3xl font-normal tracking-tight text-white md:text-4xl">
                How We Work With Clients
              </h2>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="space-y-8 text-lg leading-loose text-neutral-400">
                <p>
                  Businesses outgrow spreadsheets and off-the-shelf plugins quickly when booking logic, inventory rules, AI confidentiality, or B2B quoting become core to revenue. Tyrand exists to build the custom software those workflows require.
                </p>
                <p>
                  Based in Helsinki, our team handles product discovery, UX architecture, full-stack TypeScript engineering, QA, and cloud deployment under strict NDAs from day one. Whether building a zero-retention AI tool or a multi-party marketplace, we focus on clean systems and measurable operational clarity.
                </p>
                <div ref={quoteRef}>
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={quoteInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="origin-left border-l-2 border-lime-400 pl-6"
                  >
                    <p className="italic text-neutral-300">
                      Clear architecture, straightforward communication, and dependable software delivery.
                    </p>
                  </motion.div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* TEAM GRID — hidden while data/team.ts is empty */}
        {teamMembers.length > 0 && (
          <section aria-label="Our team" className="border-b border-neutral-800 px-4 py-16 sm:px-6 sm:py-24 md:px-12">
            <div className="mb-12 max-w-4xl">
              <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
                Leadership &amp; Engineering Team
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article key={member.name} className="border border-neutral-800 bg-neutral-950/60 p-6">
                  <div className="mb-5 aspect-square overflow-hidden border border-neutral-800">
                    <Image
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      width={400}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="font-heading text-2xl font-normal text-white">{member.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-lime-400">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">{member.bio}</p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-xs font-medium text-neutral-300 underline hover:text-lime-400"
                    >
                      LinkedIn Profile
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* OUR VALUES */}
        <section
          aria-label="Our values"
          className="border-t border-neutral-800 pt-16 sm:pt-20 md:pt-28"
        >
          <div className="space-y-8 px-4 sm:space-y-12 sm:px-6 md:px-12">
            <div className="max-w-5xl space-y-4">
              <FadeIn>
                <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl">
                  Our Values
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-lg leading-7 text-neutral-200">
                  How we scope, engineer, and support every software project.
                </p>
              </FadeIn>
            </div>
          </div>

          <div className="mt-12 border-t border-neutral-800">
            <StaggerContainer
              staggerDelay={0.1}
              className="grid grid-cols-1 border-y border-neutral-800 lg:grid-cols-2 xl:grid-cols-3"
            >
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <StaggerItem key={i}>
                    <div className="group relative overflow-hidden border-b border-neutral-800 p-6 transition-colors duration-500 last:border-r-0 hover:bg-neutral-900/20 sm:p-8 md:p-12 xl:border-r">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="mb-7 inline-flex"
                      >
                        <Icon className="h-8 w-8 text-neutral-500 transition-colors duration-500 group-hover:text-lime-400" />
                      </motion.div>

                      <h3 className="relative mb-3 font-heading text-xl font-normal leading-8 tracking-tight text-neutral-200 transition-colors duration-300 group-hover:text-white">
                        {val.title}
                      </h3>

                      <p className="relative text-sm leading-relaxed text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                        {val.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section
          aria-label="Partner with Tyrand"
          className="relative border-t border-neutral-800 bg-transparent"
        >
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

          <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20 md:py-28 lg:py-36">
            <TextReveal
              text="Want to work with us?"
              as="h2"
              className="mb-5 font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-5xl"
            />
            <FadeIn delay={0.2}>
              <p className="mb-10 text-lg text-neutral-400">
                Tell us about your project requirements and we will schedule a discovery call under NDA.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <a
                href="/contact"
                className="inline-block bg-lime-400 px-10 py-4 text-lg font-bold text-neutral-900 transition-all duration-300 hover:bg-lime-300 hover:shadow-[0_0_40px_rgba(163,230,53,0.25)]"
              >
                Start the Conversation
              </a>
            </FadeIn>
          </div>
        </section>
      </div>
    </main>
  );
}
