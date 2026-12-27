"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Columns3,
  Layers,
  Pause,
  Play,
} from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

interface HeroWorkMeta {
  slug: string;
  capabilityTag: string;
  domain: string;
  deliverable: string;
  pipeline: [string, string, string];
}

const heroWorksMeta: HeroWorkMeta[] = [
  {
    slug: "secondsight",
    capabilityTag: "Enterprise AI",
    domain: "secondsight.tech",
    deliverable: "Zero-Retention LLM Scenario Engine",
    pipeline: ["Strategy Matrix", "Zero-Retention AI", "Board PDF Compiler"],
  },
  {
    slug: "muse-gala",
    capabilityTag: "Marketplace",
    domain: "musegala.com.au",
    deliverable: "Atomic Rental & Payout Platform",
    pipeline: ["Brand & Storefront", "Interval Locking", "Split Payouts"],
  },
  {
    slug: "sktchlabs",
    capabilityTag: "Generative AI",
    domain: "sktchlabs.com",
    deliverable: "Privacy-First AI Media Pipeline",
    pipeline: ["Studio UX", "GPU Line-Art AI", "Ephemeral Purge"],
  },
  {
    slug: "the-social-chamber",
    capabilityTag: "Smart Spaces",
    domain: "thesocialchamber.com",
    deliverable: "24/7 Hourly Access & Slot System",
    pipeline: ["Visual Showcase", "Hourly Slot Ledger", "Access Automation"],
  },
  {
    slug: "vivtex",
    capabilityTag: "Biotech & MIT",
    domain: "vivtex.com",
    deliverable: "Institutional Robotics & Partner Portal",
    pipeline: ["Narrative System", "GI-ORIS™ Clarity", "Hardened Edge"],
  },
  {
    slug: "bailun-bio",
    capabilityTag: "Industrial B2B",
    domain: "bailunbio.cn",
    deliverable: "0.1L–400KL GMP Catalog & RFQ Engine",
    pipeline: ["Global Catalog", "Spec Architecture", "Guided B2B RFQ"],
  },
];

const heroProjects = heroWorksMeta
  .map((meta) => {
    const study = caseStudies.find((c) => c.slug === meta.slug);
    if (!study) return null;
    return { ...study, ...meta };
  })
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

const disciplineShortcuts = [
  { label: "AI Agents", targetSlug: "secondsight" },
  { label: "Marketplaces", targetSlug: "muse-gala" },
  { label: "CRM & Booking", targetSlug: "the-social-chamber" },
  { label: "Web & Brand", targetSlug: "vivtex" },
  { label: "B2B Systems", targetSlug: "bailun-bio" },
];

type DeckMode = "merged" | "spread";

const AUTO_CYCLE_MS = 5200;

export default function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [deckMode, setDeckMode] = useState<DeckMode>("merged");
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const count = heroProjects.length;
  const activeProject = heroProjects[activeIndex] ?? heroProjects[0];

  // Subtle 3D deck perspective tilt reacting to cursor across the wide stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 26,
  });
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 26,
  });

  // Widescreen horizontal slider refs & drag constraints in spread mode
  const spreadViewportRef = useRef<HTMLDivElement>(null);
  const spreadTrackRef = useRef<HTMLDivElement>(null);
  const trackX = useMotionValue(0);
  const [maxSlide, setMaxSlide] = useState(0);
  const isDraggingRef = useRef(false);

  const stepIndex = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  const goToIndex = useCallback(
    (idx: number) => {
      const normalized = ((idx % count) + count) % count;
      setActiveIndex(normalized);
    },
    [count]
  );

  // Measure horizontal drag bounds across full screen width in spread mode
  useEffect(() => {
    if (deckMode !== "spread") {
      setMaxSlide(0);
      trackX.set(0);
      return;
    }

    const measure = () => {
      const viewport = spreadViewportRef.current;
      const track = spreadTrackRef.current;
      if (!viewport || !track) return;
      const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxSlide(max);
      const current = trackX.get();
      if (current < -max) {
        trackX.set(-max);
      }
    };

    const rafId = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    if (spreadViewportRef.current) observer.observe(spreadViewportRef.current);
    if (spreadTrackRef.current) observer.observe(spreadTrackRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [deckMode, trackX]);

  // Keep selected card scrolled smoothly into view inside the wide slide strip
  useEffect(() => {
    if (deckMode !== "spread") return;
    const viewport = spreadViewportRef.current;
    const track = spreadTrackRef.current;
    if (!viewport || !track) return;

    const cards = track.children;
    const targetCard = cards[activeIndex] as HTMLElement | undefined;
    if (!targetCard) return;

    const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const desired = Math.min(0, Math.max(-max, -targetCard.offsetLeft));

    if (prefersReducedMotion) {
      trackX.set(desired);
      return;
    }

    const controls = animate(trackX, desired, {
      type: "spring",
      stiffness: 250,
      damping: 30,
    });
    return () => controls.stop();
  }, [activeIndex, deckMode, prefersReducedMotion, trackX]);

  // Auto-cycle stacked cards unless hovered, paused, spread, or reduced motion
  useEffect(() => {
    if (
      prefersReducedMotion ||
      !autoPlay ||
      isPausedByHover ||
      deckMode !== "merged"
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      stepIndex(1);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [autoPlay, deckMode, isPausedByHover, prefersReducedMotion, stepIndex]);

  const handleFrontCardDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipedLeft = info.offset.x < -55 || info.velocity.x < -320;
    const swipedRight = info.offset.x > 55 || info.velocity.x > 320;

    if (swipedLeft) {
      stepIndex(1);
    } else if (swipedRight) {
      stepIndex(-1);
    }

    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || deckMode !== "merged") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setIsPausedByHover(false);
  };

  const handleStageKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepIndex(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepIndex(-1);
    }
  };

  const orderedCards = useMemo(() => {
    if (deckMode === "spread") {
      return heroProjects.map((project, originalIndex) => ({
        project,
        originalIndex,
        stackOffset: 0,
      }));
    }

    return heroProjects.map((project, originalIndex) => ({
      project,
      originalIndex,
      stackOffset: (originalIndex - activeIndex + count) % count,
    }));
  }, [activeIndex, count, deckMode]);

  const guardLinkClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (isDraggingRef.current) {
      e.preventDefault();
    }
  };

  return (
    <section
      id="hero"
      aria-label="Tyrand — AI Automation and Custom Software Company"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip border-b border-neutral-800/80 bg-[#080808] lg:min-h-[calc(100svh-5rem)]"
    >
      {/* Full-bleed architectural coordinate canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1760px] flex-1 flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-8 xl:px-16">
        {/* Top Widescreen Editorial Band */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 border-b border-neutral-800/80 pb-6 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-8"
        >
          <div className="min-w-0 lg:col-span-8">
            <h1 className="text-balance font-heading text-[2.2rem] font-normal leading-[1.03] tracking-[-0.03em] text-[#F5F4EF] sm:text-5xl lg:text-[3.55rem] xl:text-[4.35rem] 2xl:text-[4.9rem]">
              AI Automation and Custom Software Development Company
            </h1>
          </div>

          <div className="min-w-0 lg:col-span-4 lg:border-l lg:border-neutral-800/80 lg:pl-8 xl:pl-10">
            <p className="text-sm leading-relaxed text-[#A3A3A0] sm:text-base sm:leading-7">
              We design your brand and build websites, mobile apps, AI agents,
              CRM and POS systems, and SaaS platforms.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-lime-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
                >
                  Contact Us
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="/portfolio"
                  className="inline-flex items-center border border-neutral-800 bg-[#121212] px-6 py-3 text-sm font-medium text-[#F5F4EF] transition-[border-color,background-color] hover:border-neutral-600 hover:bg-[#181816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  See Our Work
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Widescreen Interactive Showcase Stage */}
        <div
          className="flex flex-1 flex-col justify-between pt-5 lg:pt-6"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={handleStageMouseLeave}
          onMouseMove={handleStageMouseMove}
          onKeyDown={handleStageKeyDown}
        >
          {/* Full-Width Stage Control Strip */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            {/* Merge Stack vs Spread Slide Mode Switcher */}
            <div
              role="group"
              aria-label="Card layout mode"
              className="inline-flex border border-neutral-800 bg-[#101010] p-1"
            >
              <button
                type="button"
                aria-pressed={deckMode === "merged"}
                onClick={() => setDeckMode("merged")}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                  deckMode === "merged"
                    ? "text-neutral-950"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {deckMode === "merged" && (
                  <motion.span
                    layoutId="deck-mode-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-lime-400"
                  />
                )}
                <Layers aria-hidden="true" className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Merged Stack</span>
              </button>

              <button
                type="button"
                aria-pressed={deckMode === "spread"}
                onClick={() => setDeckMode("spread")}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                  deckMode === "spread"
                    ? "text-neutral-950"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {deckMode === "spread" && (
                  <motion.span
                    layoutId="deck-mode-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-lime-400"
                  />
                )}
                <Columns3 aria-hidden="true" className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Slide Strip</span>
              </button>
            </div>

            {/* Discipline Quick-Switchers */}
            <div className="hidden flex-wrap items-center gap-1.5 xl:flex">
              {disciplineShortcuts.map((shortcut) => {
                const targetIdx = heroProjects.findIndex(
                  (p) => p.slug === shortcut.targetSlug
                );
                const isSelected = activeProject?.slug === shortcut.targetSlug;
                return (
                  <button
                    key={shortcut.label}
                    type="button"
                    onClick={() => targetIdx >= 0 && goToIndex(targetIdx)}
                    className={`relative px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                      isSelected
                        ? "text-neutral-950"
                        : "border border-neutral-800/90 bg-[#101010] text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-craft-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-lime-400"
                      />
                    )}
                    <span className="relative z-10">{shortcut.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Counter, Autoplay & Arrow Controls */}
            <div className="flex items-center gap-2">
              <span className="mr-1 text-xs tabular-nums text-neutral-400">
                0{activeIndex + 1} / 0{count}
              </span>

              {deckMode === "merged" && !prefersReducedMotion && (
                <button
                  type="button"
                  aria-label={
                    autoPlay ? "Pause card rotation" : "Play card rotation"
                  }
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-neutral-800 bg-[#121212] text-neutral-300 transition-colors hover:border-neutral-600 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  {autoPlay ? (
                    <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <Play aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </button>
              )}

              <button
                type="button"
                aria-label="Previous project card"
                onClick={() => stepIndex(-1)}
                className="inline-flex h-8 w-8 items-center justify-center border border-neutral-800 bg-[#121212] text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                aria-label="Next project card"
                onClick={() => stepIndex(1)}
                className="inline-flex h-8 w-8 items-center justify-center border border-neutral-800 bg-[#121212] text-neutral-200 transition-colors hover:border-lime-400 hover:text-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Card Morphing Canvas */}
          <LayoutGroup id="hero-work-deck">
            {deckMode === "merged" ? (
              /* MODE A: Widescreen Exhibition Stack + Live-Synced Build Dossier */
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Left 7 Cols: Fanned 3D Draggable Card Stack */}
                <div
                  className="relative h-[405px] w-full select-none sm:h-[465px] lg:col-span-7 lg:h-[455px] xl:h-[480px]"
                  style={{ perspective: 1300 }}
                >
                  <motion.div
                    className="relative h-full w-full"
                    style={{
                      rotateX: prefersReducedMotion ? 0 : tiltX,
                      rotateY: prefersReducedMotion ? 0 : tiltY,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {orderedCards.map(({ project, originalIndex, stackOffset }) => {
                      const isFront = stackOffset === 0;
                      const isVisibleInStack = stackOffset <= 3;

                      const xOffset = stackOffset * 18;
                      const yOffset = stackOffset * 11;
                      const scale = Math.max(0.86, 1 - stackOffset * 0.042);
                      const restRotate =
                        stackOffset === 0
                          ? 0
                          : stackOffset % 2 === 1
                            ? 1.15
                            : -1.15;
                      const opacity = !isVisibleInStack
                        ? 0
                        : Math.max(0.38, 1 - stackOffset * 0.2);

                      return (
                        <motion.article
                          key={project.slug}
                          layoutId={`hero-work-card-${project.slug}`}
                          drag={isFront && !prefersReducedMotion ? "x" : false}
                          dragSnapToOrigin
                          dragElastic={0.45}
                          onDragStart={() => {
                            isDraggingRef.current = true;
                          }}
                          onDragEnd={isFront ? handleFrontCardDragEnd : undefined}
                          onClick={() => {
                            if (!isFront && !isDraggingRef.current) {
                              goToIndex(originalIndex);
                            }
                          }}
                          style={{
                            zIndex: count - stackOffset,
                            touchAction: "pan-y",
                            transformOrigin: "center bottom",
                          }}
                          animate={{
                            x: xOffset,
                            y: yOffset,
                            scale,
                            rotate: restRotate,
                            opacity,
                          }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.15 }
                              : {
                                  type: "spring",
                                  stiffness: 250,
                                  damping: 26,
                                }
                          }
                          whileDrag={{
                            cursor: "grabbing",
                            scale: 1.012,
                            rotate: -1.25,
                          }}
                          className={`absolute inset-x-0 top-0 overflow-hidden border bg-[#111110] shadow-[0_24px_60px_rgba(0,0,0,0.68)] lg:right-10 ${
                            isFront
                              ? "cursor-grab border-neutral-700"
                              : "cursor-pointer border-neutral-800/90 hover:border-neutral-600"
                          }`}
                        >
                          {/* Top Frame Bar */}
                          <div className="flex items-center justify-between gap-3 border-b border-neutral-800/90 bg-[#151513] px-4 py-2.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className={`h-2 w-2 shrink-0 rounded-full ${
                                  isFront ? "bg-lime-400" : "bg-neutral-600"
                                }`}
                              />
                              <span className="truncate text-xs font-medium text-[#F5F4EF]">
                                {project.clientName}
                              </span>
                              <span className="hidden truncate text-xs text-neutral-500 sm:inline">
                                {project.domain}
                              </span>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <span className="border border-neutral-800 bg-[#0B0B0A] px-2 py-0.5 text-[11px] text-neutral-300">
                                {project.capabilityTag}
                              </span>
                              <button
                                type="button"
                                aria-label="Unmerge cards into full-width slide strip"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeckMode("spread");
                                }}
                                className="hidden border border-neutral-800 bg-[#0B0B0A] px-2 py-0.5 text-[11px] text-lime-400 transition-colors hover:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:inline-flex"
                              >
                                Spread
                              </button>
                            </div>
                          </div>

                          {/* Live Platform Preview */}
                          <div className="relative h-[200px] w-full overflow-hidden bg-[#080808] sm:h-[275px] lg:h-[295px] xl:h-[325px]">
                            <Image
                              src={project.heroImage}
                              alt={`${project.clientName} shipped platform preview`}
                              fill
                              priority={originalIndex < 3}
                              draggable={false}
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              className="object-cover object-top"
                            />
                            <AnimatePresence>
                              {isFront && !prefersReducedMotion && (
                                <motion.div
                                  key={`scan-${project.slug}`}
                                  aria-hidden="true"
                                  initial={{ x: "-100%", opacity: 0.45 }}
                                  animate={{ x: "180%", opacity: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.9, ease: "easeOut" }}
                                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-lime-400/20 to-transparent"
                                />
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Compact Mobile Caption (Desktop sees rich Dossier on right) */}
                          <div className="flex items-center justify-between gap-3 border-t border-neutral-800/90 px-4 py-3 lg:py-3.5">
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-lime-400">
                                {project.deliverable}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-neutral-400">
                                {project.region}
                              </p>
                            </div>
                            <Link
                              href={`/case-studies/${project.slug}`}
                              onClick={guardLinkClick}
                              aria-label={`Read ${project.clientName} case study`}
                              className="shrink-0 border border-neutral-800 bg-[#181816] p-2 text-lime-400 transition-colors hover:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 lg:hidden"
                            >
                              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                          </div>

                          {/* Auto-cycle progress hairline */}
                          {isFront &&
                            autoPlay &&
                            !isPausedByHover &&
                            !prefersReducedMotion && (
                              <motion.div
                                key={`progress-${project.slug}-${activeIndex}`}
                                aria-hidden="true"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: AUTO_CYCLE_MS / 1000,
                                  ease: "linear",
                                }}
                                style={{ transformOrigin: "left" }}
                                className="h-[2px] w-full bg-lime-400"
                              />
                            )}
                        </motion.article>
                      );
                    })}
                  </motion.div>
                </div>

                {/* Right 5 Cols: Synced Project Build Dossier */}
                {activeProject && (
                  <div className="hidden flex-col justify-between border border-neutral-800/90 bg-[#0D0D0C] p-6 lg:col-span-5 lg:flex xl:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.slug}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                        }
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4 border-b border-neutral-800/80 pb-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-800 bg-[#151513] p-1.5">
                                <Image
                                  src={activeProject.logo}
                                  alt={`${activeProject.clientName} logo`}
                                  width={28}
                                  height={28}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-[#F5F4EF]">
                                  {activeProject.clientName}
                                </p>
                                <p className="text-xs text-neutral-500">
                                  {activeProject.industryLabel} · {activeProject.region}
                                </p>
                              </div>
                            </div>

                            {activeProject.outcomes[0] && (
                              <span className="border border-lime-400/40 bg-lime-400/10 px-2.5 py-1 text-xs font-medium text-lime-300">
                                {activeProject.outcomes[0].value}
                              </span>
                            )}
                          </div>

                          <h2 className="mt-5 font-heading text-xl font-normal leading-snug text-[#F5F4EF] xl:text-2xl">
                            {activeProject.deliverable}
                          </h2>

                          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                            {activeProject.problemSolved}
                          </p>

                          {/* Animated 3-Step Architecture Flow */}
                          <div className="mt-6">
                            <p className="text-xs text-neutral-500">
                              System architecture delivered
                            </p>
                            <div className="mt-2.5 grid grid-cols-3 gap-2">
                              {activeProject.pipeline.map((stage, sIdx) => (
                                <motion.div
                                  key={stage}
                                  initial={
                                    prefersReducedMotion
                                      ? false
                                      : { opacity: 0, y: 6 }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.24,
                                    delay: prefersReducedMotion ? 0 : sIdx * 0.06,
                                  }}
                                  className="border border-neutral-800 bg-[#121211] p-2.5"
                                >
                                  <span className="block text-[10px] tabular-nums text-lime-400">
                                    0{sIdx + 1}
                                  </span>
                                  <span className="mt-1 block text-xs font-medium text-neutral-200">
                                    {stage}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 border-t border-neutral-800/80 pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {activeProject.techStack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="border border-neutral-800 bg-[#080808] px-2.5 py-1 text-xs text-neutral-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-3">
                            <Link
                              href={`/case-studies/${activeProject.slug}`}
                              className="inline-flex items-center gap-2 text-sm font-medium text-lime-400 transition-colors hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                            >
                              Read full case study
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            </Link>

                            <button
                              type="button"
                              onClick={() => setDeckMode("spread")}
                              className="text-xs text-neutral-400 underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                            >
                              Spread all {count} wide
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}
              </div>
            ) : (
              /* MODE B: Full-Width Unmerged Draggable Card Slide Strip */
              <div
                ref={spreadViewportRef}
                className="relative overflow-hidden py-1 select-none"
              >
                <motion.div
                  ref={spreadTrackRef}
                  drag={prefersReducedMotion ? false : "x"}
                  dragConstraints={{ left: -maxSlide, right: 0 }}
                  dragElastic={0.12}
                  style={{ x: trackX, touchAction: "pan-y" }}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDragEnd={() => {
                    window.setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 60);
                  }}
                  whileDrag={{ cursor: "grabbing" }}
                  className="flex cursor-grab gap-5 pb-3"
                >
                  {orderedCards.map(({ project, originalIndex }) => {
                    const isActive = originalIndex === activeIndex;
                    return (
                      <motion.article
                        key={project.slug}
                        layoutId={`hero-work-card-${project.slug}`}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : {
                                type: "spring",
                                stiffness: 250,
                                damping: 26,
                              }
                        }
                        onClick={() => {
                          if (!isDraggingRef.current) {
                            setActiveIndex(originalIndex);
                          }
                        }}
                        className={`flex w-[285px] shrink-0 flex-col overflow-hidden border bg-[#111110] transition-colors sm:w-[340px] lg:w-[380px] xl:w-[410px] ${
                          isActive
                            ? "border-lime-400/75"
                            : "border-neutral-800 hover:border-neutral-700"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-neutral-800 bg-[#151513] px-4 py-2.5">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                isActive ? "bg-lime-400" : "bg-neutral-600"
                              }`}
                            />
                            <span className="truncate text-xs font-medium text-[#F5F4EF]">
                              {project.clientName}
                            </span>
                            <span className="hidden truncate text-xs text-neutral-500 sm:inline">
                              {project.domain}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveIndex(originalIndex);
                              setDeckMode("merged");
                            }}
                            className="border border-neutral-800 bg-[#0B0B0A] px-2.5 py-0.5 text-[11px] text-lime-400 transition-colors hover:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                          >
                            Merge
                          </button>
                        </div>

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]">
                          <Image
                            src={project.heroImage}
                            alt={`${project.clientName} shipped platform preview`}
                            fill
                            draggable={false}
                            sizes="(max-width: 640px) 285px, 410px"
                            className="object-cover object-top"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                          <div>
                            <p className="text-[11px] font-medium text-lime-400">
                              {project.capabilityTag} · {project.region}
                            </p>
                            <p className="mt-1.5 text-sm font-medium text-[#F5F4EF]">
                              {project.deliverable}
                            </p>
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-400">
                              {project.problemSolved}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3">
                            <span className="truncate text-[11px] text-neutral-500">
                              {project.techStack.slice(0, 2).join(" · ")}
                            </span>
                            <Link
                              href={`/case-studies/${project.slug}`}
                              onClick={guardLinkClick}
                              aria-label={`View ${project.clientName} case study`}
                              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-lime-400 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                            >
                              Case study
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              </div>
            )}
          </LayoutGroup>

          {/* Bottom Selector Rail across full screen width */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800/80 pt-4">
            <div
              role="tablist"
              aria-label="Shipped work selector"
              className="flex flex-wrap items-center gap-1.5"
            >
              {heroProjects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToIndex(idx)}
                    className={`px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                      isActive
                        ? "border border-lime-400/60 bg-lime-400/10 text-lime-300"
                        : "border border-neutral-800/90 bg-[#101010] text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    <span className="mr-1.5 tabular-nums opacity-60">
                      0{idx + 1}
                    </span>
                    {project.clientName}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-neutral-500">
              {deckMode === "merged"
                ? "Drag front card, click a background card, or switch to Slide Strip"
                : "Drag cards horizontally or click Merge on any card"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
