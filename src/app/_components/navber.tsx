"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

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

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="sticky top-0 z-50 border-b border-neutral-800 bg-[#0F0F0F]/95 backdrop-blur-md"
    >
      <div className="mx-4 flex h-16 items-center justify-between sm:mx-6 sm:h-20 md:mx-10 md:h-24 lg:mx-20 xl:mx-36 lg:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/image/logo.png"
            alt="Tyrand Logo"
            width={180}
            height={60}
            className="h-[36px] w-auto object-contain sm:h-[42px] md:h-[50px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 xl:gap-4 lg:flex">
          {navLinks.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.1 + index * 0.05,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative"
              onMouseEnter={() => item.hasDropdown && setServicesOpen(true)}
              onMouseLeave={() => item.hasDropdown && setServicesOpen(false)}
            >
              {item.hasDropdown ? (
                <>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className="flex items-center gap-1 px-3 py-3 text-base font-medium tracking-wide text-neutral-200 transition hover:bg-neutral-800 hover:text-lime-400 xl:px-4"
                    >
                      {item.name}
                      <ChevronDown className="h-4 w-4" />
                    </Link>
                  </div>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-64 border border-neutral-800 bg-[#0F0F0F] py-2 shadow-xl">
                      {serviceSubLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-neutral-200 transition hover:bg-neutral-800 hover:text-lime-400"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className="px-3 py-3 text-base font-medium tracking-wide text-neutral-200 transition hover:bg-neutral-800 hover:text-lime-400 xl:px-4"
                >
                  {item.name}
                </Link>
              )}
            </motion.div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden bg-lime-400 px-6 py-3 text-base font-medium text-neutral-900 transition hover:bg-lime-300 lg:block xl:text-lg"
        >
          Contact Us
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center border border-neutral-800 text-neutral-200 transition hover:border-lime-400 hover:text-lime-400 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-t border-neutral-800 bg-[#0F0F0F] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-lg font-medium tracking-wide text-neutral-200 transition hover:bg-neutral-800 hover:text-lime-400"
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
                          className="block px-3 py-2 text-sm text-neutral-400 transition hover:text-lime-400"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 block bg-lime-400 px-4 py-3 text-center text-lg font-medium text-neutral-900 transition hover:bg-lime-300"
              >
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
