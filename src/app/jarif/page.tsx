import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import {
  jarifEducation,
  jarifExperiences,
  jarifProfile,
  jarifProjects,
  jarifSkills,
} from "@/data/jarif";
import { JsonLd } from "@/components/JsonLd";

const pageTitle = "Mohammed Jarif — Full-Stack Software Engineer";
const pageDescription =
  "Personal portfolio of Mohammed Jarif: 2+ years shipping Go, Node.js, TypeScript, and Next.js backends, idempotent payments, and high-concurrency systems.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/jarif",
  },
  openGraph: {
    type: "profile",
    url: "https://tyrand.dev/jarif",
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Tyrand`,
    description: pageDescription,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://tyrand.dev/jarif#profile",
      url: "https://tyrand.dev/jarif",
      name: jarifProfile.name,
      mainEntity: {
        "@type": "Person",
        name: jarifProfile.name,
        jobTitle: jarifProfile.role,
        email: `mailto:${jarifProfile.email}`,
        telephone: jarifProfile.phone,
        url: "https://tyrand.dev/jarif",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: jarifEducation.institution,
        },
        worksFor: {
          "@type": "Organization",
          name: "Scaleup Ads Agency",
        },
        sameAs: [jarifProfile.linkedin, jarifProfile.github],
        knowsAbout: [
          "Go",
          "Node.js",
          "TypeScript",
          "Next.js",
          "PostgreSQL",
          "Redis",
          "Kafka",
          "RabbitMQ",
          "AWS",
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://tyrand.dev/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Mohammed Jarif",
        },
      ],
    },
  ],
};

export default function JarifPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0B0B0B] text-neutral-300">
      <JsonLd data={personSchema} />

      {/* Personal Header */}
      <header className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 sm:py-16 md:px-14 md:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-neutral-400"
          >
            <Link href="/" className="transition hover:text-lime-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-lime-400">Jarif</span>
          </nav>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-lime-400">
                {jarifProfile.role}
              </p>
              <h1 className="mt-2 font-heading text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-6xl">
                {jarifProfile.name}
              </h1>
              <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
                {jarifProfile.summary}
              </p>

              <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                <MapPin className="h-4 w-4 text-lime-400" />
                <span>{jarifProfile.location}</span>
                <span className="text-neutral-600">·</span>
                <span>{jarifProfile.availability}</span>
              </p>
            </div>

            {/* Direct Contact & Profiles */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-col lg:items-end">
              <a
                href={`mailto:${jarifProfile.email}`}
                className="inline-flex items-center gap-2 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
              >
                <Mail className="h-4 w-4" />
                {jarifProfile.email}
              </a>
              <a
                href={`tel:${jarifProfile.phone}`}
                className="inline-flex items-center gap-2 border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
              >
                <Phone className="h-4 w-4 text-lime-400" />
                {jarifProfile.phone}
              </a>
              <div className="flex flex-wrap gap-2">
                <a
                  href={jarifProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={jarifProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-200 transition hover:border-lime-400 hover:text-lime-400"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Key Metrics */}
      <section aria-label="Engineering metrics" className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <dl className="grid grid-cols-2 divide-x divide-y divide-neutral-800 border-x border-b border-neutral-800 bg-[#0F0F0F] md:grid-cols-4 md:divide-y-0">
          {jarifProfile.metrics.map((m) => (
            <div key={m.label} className="px-5 py-6 sm:px-8 sm:py-8">
              <dd className="font-heading text-2xl font-normal text-lime-400 sm:text-3xl">
                {m.value}
              </dd>
              <dt className="mt-1.5 text-xs font-medium text-neutral-400 sm:text-sm">
                {m.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Chronological Timeline: Experience + Education + Projects */}
      <section
        aria-label="Work experience"
        className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36"
      >
        <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
          <div className="flex items-center gap-2.5 text-sm font-medium text-lime-400">
            <Briefcase className="h-4 w-4" />
            <span>Chronological Journey</span>
          </div>
          <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
            Work Experience
          </h2>

          <ol className="mt-10 space-y-8 border-l border-neutral-800 pl-6 sm:pl-8">
            {jarifExperiences.map((exp) => (
              <li key={exp.id} className="relative">
                <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-lime-400 bg-[#0D0D0D] sm:-left-[41px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                </span>

                <div className="border border-neutral-800 bg-[#111111] p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-neutral-800 pb-5">
                    <div>
                      <p className="text-xs font-medium text-lime-400">
                        {exp.period} · {exp.location}
                      </p>
                      <h3 className="mt-1.5 font-heading text-2xl font-normal text-white sm:text-3xl">
                        {exp.role} — {exp.company}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-neutral-300 sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-7 text-neutral-300 sm:text-base"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-lime-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-800 pt-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}

            {/* Education milestone in chronological sequence */}
            <li className="relative">
              <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-neutral-600 bg-[#0D0D0D] sm:-left-[41px]" />
              <div className="border border-neutral-800 bg-[#111111] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium text-lime-400">
                      <GraduationCap className="h-4 w-4" />
                      <span>{jarifEducation.period} · {jarifEducation.location}</span>
                    </p>
                    <h3 className="mt-1.5 font-heading text-2xl font-normal text-white">
                      {jarifEducation.institution}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-300 sm:text-base">
                      {jarifEducation.degree}
                    </p>
                  </div>
                  <div className="border border-neutral-800 bg-neutral-950 px-4 py-2.5">
                    <p className="text-xs text-neutral-400">CGPA</p>
                    <p className="font-heading text-xl text-lime-400">{jarifEducation.cgpa}</p>
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Projects One by One */}
      <section aria-label="Systems and backend projects" className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800 bg-[#0A0A0A] px-6 py-12 sm:px-10 md:px-14">
          <div className="flex items-center gap-2.5 text-sm font-medium text-lime-400">
            <Terminal className="h-4 w-4" />
            <span>Selected Builds</span>
          </div>
          <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
            Engineering Projects
          </h2>

          <div className="mt-8 space-y-6">
            {jarifProjects.map((project) => (
              <article
                key={project.id}
                className="border border-neutral-800 bg-[#111111] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
                  <div>
                    <span className="font-mono text-xs text-lime-400">
                      Project {project.id} · {project.metric}
                    </span>
                    <h3 className="mt-1.5 font-heading text-2xl font-normal text-white sm:text-3xl">
                      {project.name}
                    </h3>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:border-lime-400 hover:text-lime-400"
                  >
                    Source on GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <ul className="mt-5 space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-neutral-300 sm:text-base"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-lime-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section aria-label="Technical skills" className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="border-x border-b border-neutral-800 bg-[#0D0D0D] px-6 py-12 sm:px-10 md:px-14">
          <div className="flex items-center gap-2.5 text-sm font-medium text-lime-400">
            <Code2 className="h-4 w-4" />
            <span>Core Stack</span>
          </div>
          <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl">
            Technical Skills
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jarifSkills.map((group) => (
              <div
                key={group.category}
                className="border border-neutral-800 bg-[#111111] p-6"
              >
                <h3 className="font-heading text-xl font-normal text-white">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
