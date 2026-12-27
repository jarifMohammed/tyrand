"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, ArrowUp, ArrowRight } from "lucide-react";
import StaggerContainer from "./motion/StaggerContainer";
import StaggerItem from "./motion/StaggerItem";
import MagneticButton from "./motion/MagneticButton";
import { site } from "@/data/site";

const serviceLinks = [
  { name: "All Services", href: "/services" },
  { name: "AI Agent Development", href: "/services/ai-agents" },
  { name: "AI Automation", href: "/services/ai-automation" },
  { name: "Custom CRM Development", href: "/services/crm-development" },
  { name: "Custom POS Development", href: "/services/pos-development" },
];

const industries = [
  { name: "FinTech & Banking", href: "/industries/fintech" },
  { name: "HealthTech & MedTech", href: "/industries/healthtech" },
  { name: "SaaS Platforms", href: "/industries/saas" },
  { name: "E-Commerce Solutions", href: "/industries/ecommerce" },
  { name: "AI & Machine Learning", href: "/industries/ai" },
  { name: "Logistics & Supply Chain", href: "/industries/logistics" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Our Process", href: "/process" },
  { name: "Careers", href: "/careers" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 bg-[#0A0A0A]">
      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
        <StaggerContainer
          staggerDelay={0.05}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-5"
        >
          {/* Col 1 — Company */}
          <StaggerItem>
            <div>
              <Link href="/">
                <Image
                  src="/image/logo.png"
                  alt="Tyrand Logo"
                  width={180}
                  height={56}
                  className="mb-6 h-[46px] w-auto"
                />
              </Link>
              <p className="mb-6 max-w-xs text-sm leading-relaxed text-neutral-400">
                {site.description}
              </p>
              {site.socialProfiles.length > 0 && (
                <div className="flex gap-3">
                  {site.socialProfiles.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center border border-neutral-800 bg-neutral-900/50 text-xs font-medium text-neutral-400 transition hover:border-lime-400 hover:bg-lime-400/10 hover:text-lime-400"
                      aria-label={`Tyrand on ${s.name}`}
                    >
                      {s.name.slice(0, 2).toUpperCase()}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </StaggerItem>

          {/* Col 2 — Services */}
          <StaggerItem>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Services
              </p>
              <ul className="space-y-3">
                {serviceLinks.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="group flex items-center gap-2 text-sm text-neutral-400 transition hover:text-lime-400"
                    >
                      <span className="h-px w-0 bg-lime-400 transition-all duration-300 group-hover:w-3" />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Col 3 — Industries */}
          <StaggerItem>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Industries
              </p>
              <ul className="space-y-3">
                {industries.map((i) => (
                  <li key={i.name}>
                    <Link
                      href={i.href}
                      className="group flex items-center gap-2 text-sm text-neutral-400 transition hover:text-lime-400"
                    >
                      <span className="h-px w-0 bg-lime-400 transition-all duration-300 group-hover:w-3" />
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Col 4 — Company Links */}
          <StaggerItem>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Company
              </p>
              <ul className="space-y-3">
                {companyLinks.map((c) => (
                  <li key={c.name}>
                    <Link
                      href={c.href}
                      className="group flex items-center gap-2 text-sm text-neutral-400 transition hover:text-lime-400"
                    >
                      <span className="h-px w-0 bg-lime-400 transition-all duration-300 group-hover:w-3" />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Col 5 — Contact */}
          <StaggerItem>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Let&apos;s Talk
              </p>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="mb-8 inline-flex items-center gap-2 bg-lime-400 px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-lime-300"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <div className="mb-4 flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                <div>
                  <p className="text-sm font-medium text-neutral-200">Helsinki, Finland</p>
                  <p className="text-xs text-neutral-500">Pekankatu 5 A 21, 00700</p>
                </div>
              </div>

              <div className="mb-6 flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-lime-400" />
                <a
                  href="mailto:info.tyrand@gmail.com"
                  className="text-sm text-neutral-400 transition hover:text-lime-400"
                >
                  info.tyrand@gmail.com
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* Bottom Utility Bar */}
      <div className="border-t border-neutral-800 bg-[#080808]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-10">
          <p className="text-xs text-neutral-500">
            &copy; {currentYear} Tyrand. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-neutral-500 transition hover:text-neutral-300">
              Privacy Policy
            </Link>
            <span className="text-neutral-700">|</span>
            <Link href="/terms" className="text-xs text-neutral-500 transition hover:text-neutral-300">
              Terms of Service
            </Link>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-800 text-neutral-500 transition-[border-color,color] duration-300 hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            aria-label="Back to top"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
