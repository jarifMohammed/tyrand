"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Briefcase, FolderKanban } from "lucide-react";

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

  const showContainer = !isContactPage && !footerVisible;

  return (
    <AnimatePresence>
      {showContainer && (
        <motion.aside
          aria-label="Quick navigation and contact bar"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 justify-center px-3 sm:bottom-6 sm:px-4 ${
            scrolledPastHero ? "flex" : "flex md:hidden"
          }`}
        >
          <div className="pointer-events-auto relative flex items-center justify-center gap-1.5 overflow-hidden border border-neutral-800 bg-[#0B0B0E]/90 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(163,230,53,0.16)] backdrop-blur-xl sm:gap-2 sm:p-2">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-400/70 to-transparent" />

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-neutral-800 bg-neutral-900/80 px-3 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:px-5 sm:py-3 sm:text-sm"
            >
              <Briefcase aria-hidden="true" className="hidden h-4 w-4 sm:block" />
              <span>Case Studies</span>
            </Link>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-neutral-800 bg-neutral-900/80 px-3 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:px-5 sm:py-3 sm:text-sm"
            >
              <FolderKanban aria-hidden="true" className="hidden h-4 w-4 sm:block" />
              <span>Works</span>
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 whitespace-nowrap bg-lime-400 px-4 py-2.5 text-xs font-semibold text-neutral-950 transition-colors duration-200 hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>Contact Us</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
