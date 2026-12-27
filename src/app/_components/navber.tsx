"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const serviceSubLinks = [
  { name: "All Services", href: "/services" },
  { name: "AI Agent Development", href: "/services/ai-agents" },
  { name: "AI Automation", href: "/services/ai-automation" },
  { name: "Custom CRM Development", href: "/services/crm-development" },
  { name: "Custom POS Development", href: "/services/pos-development" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
  { name: "Careers", href: "/careers" },
];

function NavFlipLabel({
  label,
  isHighlighted,
  reducedMotion,
}: {
  label: string;
  isHighlighted: boolean;
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return (
      <span className={isHighlighted ? "text-lime-400" : "text-neutral-200"}>
        {label}
      </span>
    );
  }

  return (
    <span className="relative inline-block overflow-hidden align-middle leading-[1.35]">
      <motion.span
        aria-hidden="true"
        animate={{ y: isHighlighted ? "-115%" : "0%" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="block text-neutral-200"
      >
        {label}
      </motion.span>
      <motion.span
        animate={{ y: isHighlighted ? "0%" : "115%" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 block text-lime-400"
      >
        {label}
      </motion.span>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [ctaHovered, setCtaHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-[#080808]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1760px] items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12 xl:px-16">
        {/* Logo with subtle spring micro-scale on hover */}
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <Link
            href="/"
            className="flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <Image
              src="/image/logo.png"
              alt="Tyrand"
              width={180}
              height={60}
              className="h-[34px] w-auto object-contain sm:h-[40px]"
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation with sliding pill & text slot-flip hover */}
        <LayoutGroup id="desktop-navbar">
          <nav
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((item) => {
              const active = isRouteActive(item.href);
              const hovered = hoveredHref === item.href;
              const showPill = hovered || (!hoveredHref && active);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.name}
                    ref={dropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      setHoveredHref(item.href);
                      setServicesOpen(true);
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                    onBlur={(e) => {
                      if (!dropdownRef.current?.contains(e.relatedTarget as Node)) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    {showPill && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.1 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="pointer-events-none absolute inset-0 border border-neutral-800/90 bg-[#141413]"
                      >
                        <span className="absolute inset-x-2 bottom-0 h-[1.5px] bg-lime-400" />
                      </motion.span>
                    )}

                    <Link
                      href={item.href}
                      className="relative z-10 px-3.5 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 xl:px-4"
                    >
                      <NavFlipLabel
                        label={item.name}
                        isHighlighted={hovered || active || servicesOpen}
                        reducedMotion={prefersReducedMotion}
                      />
                    </Link>

                    <button
                      type="button"
                      aria-label="Toggle services submenu"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="relative z-10 -ml-2 p-2 text-neutral-400 transition-colors hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-lime-400" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 8, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 6, scale: 0.98 }
                          }
                          transition={{
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-0 top-full w-64 border border-neutral-800 bg-[#0D0D0C] py-2 shadow-2xl"
                        >
                          {serviceSubLinks.map((sub, idx) => (
                            <motion.div
                              key={sub.href}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: -6 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.16,
                                delay: prefersReducedMotion ? 0 : idx * 0.025,
                              }}
                            >
                              <Link
                                href={sub.href}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-center justify-between px-4 py-2.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800/80 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-400"
                              >
                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                  {sub.name}
                                </span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                />
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredHref(item.href)}
                >
                  {showPill && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="pointer-events-none absolute inset-0 border border-neutral-800/90 bg-[#141413]"
                    >
                      <span className="absolute inset-x-2 bottom-0 h-[1.5px] bg-lime-400" />
                    </motion.span>
                  )}

                  <Link
                    href={item.href}
                    className="relative z-10 block px-3.5 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 xl:px-4"
                  >
                    <NavFlipLabel
                      label={item.name}
                      isHighlighted={hovered || active}
                      reducedMotion={prefersReducedMotion}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Desktop CTA with kinetic arrow micro-motion */}
        <motion.div
          className="hidden lg:block"
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          whileHover={prefersReducedMotion ? undefined : { y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
          >
            <span>Contact Us</span>
            <motion.span
              animate={
                ctaHovered && !prefersReducedMotion
                  ? { x: 2, y: -2 }
                  : { x: 0, y: 0 }
              }
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center border border-neutral-800 text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 lg:hidden"
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-t border-neutral-800 bg-[#080808] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-neutral-200 transition-colors hover:bg-neutral-900 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && (
                    <div className="ml-4 border-l border-neutral-800 pl-3">
                      {serviceSubLinks.slice(1).map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-sm text-neutral-400 transition-colors hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 block bg-lime-400 px-4 py-3 text-center text-base font-semibold text-neutral-950 transition-colors hover:bg-lime-300"
              >
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
