"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Briefcase, Layers, Mail, Sparkles } from "lucide-react";

export default function FloatingBottomBar() {
  const pathname = usePathname();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  const isContactPage = pathname === "/contact";

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footerEl = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footerEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(footerEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  const showBar = !isContactPage && scrolledPastHero && !footerVisible;

  return (
    <AnimatePresence>
      {showBar && (
        <motion.aside
          aria-label="Quick navigation and contact bar"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-5 sm:px-6"
        >
          {/* Desktop Floating Bar */}
          <div className="pointer-events-auto relative hidden w-full max-w-4xl items-center justify-between gap-4 overflow-hidden border border-neutral-800 bg-[#0B0B0E]/90 px-4 py-3 shadow-[0_16px_48px_rgba(0,0,0,0.75),0_0_30px_rgba(163,230,53,0.12)] backdrop-blur-xl md:flex">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-400/60 to-transparent" />

            {/* Left Status & Value Message */}
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-400" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">
                  Build with Tyrand <span className="text-neutral-500">·</span>{" "}
                  <span className="text-lime-400">NDA from day one</span>
                </p>
                <p className="text-xs text-neutral-400">
                  AI agents, custom CRM &amp; POS, and SaaS platforms
                </p>
              </div>
            </div>

            {/* Center Quick Links */}
            <div className="hidden items-center gap-1 lg:flex">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:bg-neutral-800/80 hover:text-lime-400"
              >
                <Layers className="h-3.5 w-3.5" />
                Services
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:bg-neutral-800/80 hover:text-lime-400"
              >
                <Briefcase className="h-3.5 w-3.5" />
                Case Studies
              </Link>
            </div>

            {/* Right Contact Us CTA */}
            <div className="flex items-center gap-2.5">
              <a
                href="mailto:info.tyrand@gmail.com"
                aria-label="Email Tyrand"
                className="flex h-10 w-10 items-center justify-center border border-neutral-800 bg-neutral-900/80 text-neutral-300 transition hover:border-lime-400 hover:text-lime-400"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:bg-lime-300 hover:shadow-[0_0_24px_rgba(163,230,53,0.45)]"
              >
                <Sparkles className="h-4 w-4" />
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile Floating Bar */}
          <div className="pointer-events-auto relative flex w-full items-center justify-between gap-3 overflow-hidden border border-neutral-800 bg-[#0B0B0E]/95 px-3.5 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.85),0_0_24px_rgba(163,230,53,0.16)] backdrop-blur-xl md:hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-400/60 to-transparent" />

            <div className="flex min-w-0 items-center gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  Start Your Project
                </p>
                <p className="truncate text-[11px] text-neutral-400">
                  Free estimate · NDA ready
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/case-studies"
                className="border border-neutral-800 bg-neutral-900 px-2.5 py-2 text-[11px] font-medium text-neutral-300 transition hover:border-lime-400 hover:text-lime-400"
              >
                Work
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-lime-400 px-3.5 py-2 text-xs font-semibold text-neutral-950 shadow-[0_0_16px_rgba(163,230,53,0.3)] transition hover:bg-lime-300"
              >
                Contact Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
