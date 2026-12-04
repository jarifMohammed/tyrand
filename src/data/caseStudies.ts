export interface CaseStudyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
}

export interface CaseStudy {
  slug: string;
  order: number;
  clientName: string;
  title: string;
  category: string;
  industrySlug: "fintech" | "healthtech" | "saas" | "ecommerce" | "ai" | "logistics";
  industryLabel: string;
  region: string;
  website: string;
  logo: string;
  heroImage: string;
  tagline: string;
  tldr: string;
  problemSolved: string;
  businessContext: string;
  challengeTitle: string;
  challenges: string[];
  solutionTitle: string;
  solutions: string[];
  architectureModules: {
    layer: string;
    description: string;
  }[];
  techStack: string[];
  outcomes: CaseStudyMetric[];
  salesTakeaway: string;
  keywords: string[];
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
  faqs: CaseStudyFaq[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "muse-gala",
    order: 1,
    clientName: "Muse Gala",
    title: "High-Concurrency Luxury Fashion Rental Marketplace & Lender Logistics Engine",
    category: "Peer-to-Peer E-Commerce & Rental Logistics",
    industrySlug: "ecommerce",
    industryLabel: "E-Commerce & Marketplace",
    region: "Australia",
    website: "https://musegala.com.au/",
    logo: "/image/musegala.svg",
    heroImage: "/image/work4.webp",
    tagline:
      "Eliminating double-booking race conditions and scaling Australia's premier peer-to-peer designer dress hire network.",
    tldr:
      "Muse Gala needed a fault-tolerant marketplace architecture capable of orchestrating 4-day and 8-day designer dress rentals across independent boutiques and peer lenders in Australia. Tyrand's engineering blueprint pairs atomic rental-window locking with automated turnaround buffers, prepaid return-label logistics, and split-settlement lender dashboards.",
    problemSolved:
      "Standard e-commerce carts sell permanent inventory—they fail completely on overlapping short-term rental windows where transit, dry-cleaning, and damage buffers must be locked atomically per garment SKU.",
    businessContext:
      "Muse Gala operates an Australian peer-to-peer and boutique-backed luxury fashion rental marketplace. Renters browse curated designer dresses for events, verify live availability for 4-day or 8-day windows, and choose local pickup or nationwide shipping with prepaid returns, while lenders monetize high-value wardrobes through a managed editorial network.",
    challengeTitle: "Why Off-the-Shelf Commerce Breaks for Circular Fashion",
    challenges: [
      "Concurrent checkout race conditions risked double-booking the same designer garment across overlapping 4-day and 8-day event windows.",
      "Every rental requires dynamic pre-event shipping buffers and post-event dry-cleaning/inspection windows that vary between local pickup and interstate freight.",
      "Individual wardrobe owners and partner boutiques needed a single self-serve portal to manage availability blocks, track shipments, and receive transparent split payouts.",
      "High-resolution editorial lookbooks had to load sub-second on mobile devices without hurting Core Web Vitals or search crawlability.",
    ],
    solutionTitle: "Deterministic Rental State Machines & Marketplace Orchestration",
    solutions: [
      "Engineered an atomic date-interval availability engine with pessimistic locking at checkout and configurable turnaround buffers (shipping + dry-cleaning lead times).",
      "Built dual-fulfillment routing supporting both Australia-wide courier delivery with automated prepaid return labels and local pickup handoffs.",
      "Created a unified Lender Operations Dashboard with calendar blackouts, booking lifecycle tracking, dispute/protection workflows, and automated split-payment reconciliation.",
      "Delivered an edge-cached, image-optimized storefront with structured product schema so renters and search engines discover garments by designer, size, and event date.",
    ],
    architectureModules: [
      {
        layer: "Availability & Locking Engine",
        description:
          "Interval-tree date indexing with transactional checkout holds to guarantee zero double-bookings under peak weekend event traffic.",
      },
      {
        layer: "Lender & Boutique Portal",
        description:
          "Multi-party onboarding, inventory calendar sync, automated payout splits, and condition-verification audit trails.",
      },
      {
        layer: "Reverse-Logistics Pipeline",
        description:
          "Automated shipping label generation, return-window reminders, and overdue-state escalation hooks.",
      },
      {
        layer: "Edge Storefront & SEO Layer",
        description:
          "Server-rendered catalog pages with AVIF/WebP adaptive imagery and rich Product/Offer structured metadata.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Stripe Connect",
      "Redis Locking",
      "Edge CDN",
      "Structured JSON-LD",
    ],
    outcomes: [
      {
        label: "Booking Integrity",
        value: "Zero Conflicts",
        detail: "Transactional date-range locks prevent overlapping 4-day and 8-day rental collisions.",
      },
      {
        label: "Turnaround Efficiency",
        value: "Automated Buffers",
        detail: "Dynamic cleaning and transit windows adjust automatically between local pickup and shipped orders.",
      },
      {
        label: "Marketplace Trust",
        value: "End-to-End Escrow",
        detail: "Centralized payment capture, dispute handling, and automated lender payouts build repeat supply.",
      },
    ],
    salesTakeaway:
      "If your marketplace sells time-bound access—fashion rentals, equipment hire, or fleet sharing—generic Shopify templates will bleed margin through manual calendar fixes. You need deterministic interval locking from day one.",
    keywords: [
      "Muse Gala case study",
      "peer-to-peer fashion rental platform",
      "designer dress hire software",
      "rental marketplace architecture",
      "circular fashion ecommerce engineering",
    ],
    metaTitle: "Muse Gala Case Study — Luxury Fashion Rental Marketplace | Tyrand",
    metaDescription:
      "How Tyrand approaches high-concurrency peer-to-peer fashion rental platforms like Muse Gala: atomic 4-day/8-day booking locks, lender dashboards, and prepaid return logistics.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "How do you prevent double-bookings in a peer-to-peer dress rental marketplace like Muse Gala?",
        answer:
          "We implement atomic interval locking backed by PostgreSQL exclusion constraints and short-TTL Redis checkout holds. When a renter selects a 4-day or 8-day window, transit and dry-cleaning buffers are locked simultaneously so two shoppers can never check out the same SKU for overlapping dates.",
      },
      {
        question: "How are boutique lenders and individual wardrobe owners paid?",
        answer:
          "Using multi-party split-payment orchestration (such as Stripe Connect), the platform holds funds in escrow during fulfillment, deducts platform commission, and releases net payouts to lenders automatically after delivery confirmation and return inspection.",
      },
      {
        question: "How does Muse Gala's model scale without holding warehouse inventory?",
        answer:
          "By turning distributed boutiques and private wardrobes into a single real-time catalog with standardized shipping, prepaid return labels, and centralized customer support, supply scales capital-efficiently across Australia.",
      },
    ],
  },
  {
    slug: "vendo-food",
    order: 2,
    clientName: "Vendo Food",
    title: "Unified Cloud POS, Menu Configuration & Real-Time Delivery Telemetry (Vendopos)",
    category: "Food-Service POS & Fulfillment SaaS",
    industrySlug: "saas",
    industryLabel: "POS & Food-Tech SaaS",
    region: "Global Food Retail",
    website: "https://vendofood.com/",
    logo: "https://vendofood.com/images/logo.svg",
    heroImage: "/image/work3.webp",
    tagline:
      "Connecting back-office menu control, live POS order ingestion, and driver shipment tracking in a single low-latency ecosystem.",
    tldr:
      "Food businesses lose margin when POS terminals, online menus, suppliers, and delivery drivers operate in disconnected silos. The Vendo Food (Vendopos) architecture unifies order management, real-time catalog configuration, and shipment telemetry into one resilient back-office and point-of-sale portal.",
    problemSolved:
      "Fragmented restaurant and food-retail stacks cause stale menu prices, dropped kitchen tickets, and zero visibility once an order leaves the counter for delivery.",
    businessContext:
      "Vendo Food powers food merchants through the Vendopos platform—a dedicated digital back-office and point-of-sale ecosystem covering live order management, product and menu configuration, shipment and logistics tracking, and role-based driver/supplier/admin access.",
    challengeTitle: "Solving Latency and State Drift Across Kitchens, Menus & Fleets",
    challenges: [
      "Menu updates—modifiers, combo rules, out-of-stock toggles, and regional pricing—had to propagate instantly to live POS and ordering endpoints without requiring terminal reboots.",
      "High-volume rush periods create bursty order queues where a single dropped webhook or duplicate ticket disrupts kitchen throughput.",
      "Operators needed unified visibility across store fulfillment, supplier replenishment, and last-mile driver shipment states from a single control plane.",
      "Multi-role teams (admins, store managers, suppliers, drivers) required strict permission boundaries without slowing down fast counter checkouts.",
    ],
    solutionTitle: "Event-Driven POS Core & Real-Time Logistics Control Plane",
    solutions: [
      "Architected an idempotent order-ingestion pipeline that guarantees exactly-once ticket processing even over unstable restaurant Wi-Fi or cellular failover.",
      "Built a dynamic catalog and menu-configuration engine supporting nested modifiers, instant 86'd item propagation, and tax/pricing rules.",
      "Integrated live shipment and fulfillment state machines linking kitchen prep milestones to driver dispatch and customer delivery tracking.",
      "Implemented role-based access control (RBAC) separating merchant back-office settings, supplier portals, and driver views cleanly.",
    ],
    architectureModules: [
      {
        layer: "Order Ingestion & Queueing",
        description:
          "Idempotent event bus syncing counter POS, online orders, and kitchen display states in sub-second real time.",
      },
      {
        layer: "Dynamic Menu & Catalog Engine",
        description:
          "Hierarchical product, category, and modifier schemas with instant cache invalidation across active terminals.",
      },
      {
        layer: "Shipment & Driver Telemetry",
        description:
          "Real-time dispatch status tracking connecting kitchen handoff, driver routes, and proof-of-delivery updates.",
      },
      {
        layer: "Multi-Role Back-Office Security",
        description:
          "Scoped JWT/session authentication for store admins, suppliers, and drivers with full audit logging.",
      },
    ],
    techStack: [
      "React / Next.js",
      "Node.js",
      "WebSockets",
      "PostgreSQL",
      "Redis Pub/Sub",
      "RBAC Auth",
      "Cloud Infrastructure",
    ],
    outcomes: [
      {
        label: "Catalog Sync",
        value: "Real-Time",
        detail: "Price, stock, and menu changes propagate across ordering channels in under a second.",
      },
      {
        label: "Order Reliability",
        value: "Idempotent",
        detail: "Zero duplicate kitchen tickets or lost orders during peak mealtime traffic spikes.",
      },
      {
        label: "Operational Visibility",
        value: "End-to-End",
        detail: "Single back-office view spans menu config, active orders, suppliers, and delivery tracking.",
      },
    ],
    salesTakeaway:
      "Every minute a food business spends reconciling mismatched menus or chasing driver status is lost margin. Custom cloud POS architecture turns fragmented tools into a single profit-protecting operating system.",
    keywords: [
      "Vendo Food case study",
      "Vendopos platform",
      "cloud POS software development",
      "food order management system",
      "delivery logistics tracking SaaS",
    ],
    metaTitle: "Vendo Food (Vendopos) Case Study — Cloud POS & Order Logistics | Tyrand",
    metaDescription:
      "Explore how a unified POS and back-office platform like Vendo Food (Vendopos) streamlines real-time food order management, menu configuration, and delivery tracking.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "What core workflows does a unified POS platform like Vendo Food solve?",
        answer:
          "It eliminates the disconnect between counter sales, online menus, and delivery logistics by combining real-time order processing, centralized product/menu configuration, and live shipment tracking in one back-office ecosystem.",
      },
      {
        question: "How do cloud POS systems stay reliable during peak rush hours or spotty Wi-Fi?",
        answer:
          "By using idempotent order keys, optimistic local state persistence, and event-driven queues that automatically reconcile reconnected terminals without duplicating or dropping active kitchen tickets.",
      },
      {
        question: "Can Tyrand build custom POS and multi-vendor food logistics platforms?",
        answer:
          "Yes. Tyrand specializes in custom CRM, POS, and logistics software—integrating kitchen displays, payment terminals, inventory rules, and driver dispatch portals tailored to your exact operations.",
      },
    ],
  },
  {
    slug: "scuba-life",
    order: 3,
    clientName: "Scuba Life",
    title: "Multi-Stage Certification, Trip Packaging & Cohort Booking Platform",
    category: "Adventure Tourism & Training Scheduling",
    industrySlug: "saas",
    industryLabel: "Booking & Experience Commerce",
    region: "Los Angeles & Southern California, USA",
    website: "http://scubalife.net/",
    logo: "/image/scubalife.avif",
    heroImage: "/image/work2.webp",
    tagline:
      "Automating complex scuba course prerequisites, Catalina Island charters, and community dive scheduling across Southern California.",
    tldr:
      "Scuba training isn't a single-click appointment—it's a multi-weekend dependency chain of pool sessions, ocean checkouts, boat charters, hotel stays, and equipment sizing. For Scuba Life in Los Angeles, digitalizing cohort calendars, Catalina Island packages, and private instruction eliminates manual coordination bottlenecks and lifts course conversion.",
    problemSolved:
      "Manual email/phone coordination for multi-day dive certifications, gear sizing, and boat/hotel charters caps instructor capacity and loses mobile impulse bookings.",
    businessContext:
      "Scuba Life is a premier scuba training and adventure provider serving Los Angeles, Ventura, and Orange Counties. Their catalog spans Open Water certifications, Advanced/Rescue/Nitrox specialties, 2-hour Discover Scuba pool sessions, private instruction, weekend Catalina Island dive trips (including ferry and hotel packages), Channel Islands charters, and monthly Diver Nites.",
    challengeTitle: "Beyond Simple Calendars: Multi-Step Safety & Logistics Dependencies",
    challenges: [
      "A single Open Water certification spans classroom/e-learning, confined pool dates, and weekend ocean checkouts at Catalina Island or Redondo Beach—requiring linked capacity gates.",
      "Destination weekends bundle boat seats, ferry logistics, and hotel rooms (such as Hermosa Hotel stays), where overbooking one component breaks the whole package.",
      "Instructors need accurate diver skill levels, certification prerequisites (e.g., Enriched Air or Rescue), and gear sizing captured upfront before boat departure.",
      "Local Southern California divers discover courses via hyper-local search ('scuba certification Los Angeles', 'Catalina dive trips'), demanding strong local SEO structure.",
    ],
    solutionTitle: "Cohort-Aware Booking Flows & Local-SEO Conversion Architecture",
    solutions: [
      "Designed structured course and excursion product pages with live cohort schedules, transparent pricing tiers, and direct online registration.",
      "Modeled capacity-linked bundles that tie pool sessions, ocean checkout dates, and boat/hotel allocations together to prevent partial overbooking.",
      "Added streamlined pre-dive intake flows capturing certification tier, refresher needs, and equipment preferences at checkout rather than via follow-up phone tag.",
      "Structured geographic service signals across Los Angeles, Catalina Island, Redondo Beach, and the Channel Islands for high-intent local search and AI answer engines.",
    ],
    architectureModules: [
      {
        layer: "Cohort & Prerequisite Engine",
        description:
          "Links multi-session training sequences (pool + open water) with real-time seat caps and waitlist triggers.",
      },
      {
        layer: "Excursion & Package Builder",
        description:
          "Bundles boat charters, multi-night accommodations, and gear rentals under unified checkout availability.",
      },
      {
        layer: "Diver Intake & Community Hub",
        description:
          "Captures diver profiles and automates event sign-ups for Diver Nites, beach cleanups, and liveaboard trips.",
      },
      {
        layer: "Local SEO & Schema Layer",
        description:
          "Course, Event, and LocalBusiness structured markup targeting Southern California dive intent.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Booking State Engine",
      "Stripe Payments",
      "LocalBusiness Schema",
      "Responsive Mobile UX",
    ],
    outcomes: [
      {
        label: "Admin Overhead",
        value: "Reduced Manual Tag",
        detail: "Upfront cohort selection and intake capture replace back-and-forth scheduling emails.",
      },
      {
        label: "Package Conversion",
        value: "Self-Serve Checkout",
        detail: "Divers book weekend Catalina trips, private lessons, and refreshers directly online 24/7.",
      },
      {
        label: "Community Retention",
        value: "Repeat Funnel",
        detail: "Seamless progression from Discover Scuba to Open Water, specialties, and international liveaboards.",
      },
    ],
    salesTakeaway:
      "Service and training businesses with multi-day dependencies lose high-margin bookings when prospects have to 'call for dates.' Turning complex itineraries into instant self-serve checkouts unlocks immediate revenue.",
    keywords: [
      "Scuba Life case study",
      "scuba course booking platform",
      "adventure tour reservation software",
      "Catalina Island dive trip booking",
      "cohort scheduling system",
    ],
    metaTitle: "Scuba Life Case Study — Multi-Stage Course & Trip Booking | Tyrand",
    metaDescription:
      "How a cohort-aware booking architecture transforms multi-stage scuba certifications, Catalina Island trip packages, and private dive scheduling for Scuba Life in Los Angeles.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "Why do standard appointment tools fail for scuba training businesses like Scuba Life?",
        answer:
          "Standard tools only book isolated 1-hour slots. Scuba certifications require sequential pool sessions, open-water checkout weekends, prerequisite checks, gear sizing, and bundled boat or hotel capacity—all of which must lock together.",
      },
      {
        question: "How does structured digital booking improve revenue for local adventure operators?",
        answer:
          "Mobile-ready schedules with live seat counts let prospective divers commit immediately instead of abandoning a 'contact us' form, while clear upgrade paths guide beginners from Discover Scuba to specialty courses and liveaboards.",
      },
      {
        question: "Can Tyrand build custom booking engines for training academies and tour operators?",
        answer:
          "Yes. Tyrand engineers custom cohort scheduling, package bundling, waiver/intake capture, and local-SEO booking platforms built around your exact operational rules.",
      },
    ],
  },
  {
    slug: "the-social-chamber",
    order: 4,
    clientName: "The Social Chamber",
    title: "24/7 Hourly Private Lounge Reservation & Unmanned Access Architecture",
    category: "Hospitality Tech & Smart-Space Booking",
    industrySlug: "saas",
    industryLabel: "Hospitality & Smart Spaces",
    region: "Chinatown, Singapore",
    website: "https://www.thesocialchamber.com/",
    logo: "/image/thesocialchamber.avif",
    heroImage: "/image/work4.webp",
    tagline:
      "Powering round-the-clock hourly room bookings for Singapore's themed private entertainment and co-working suites.",
    tldr:
      "Running a 24/7 themed lounge in Chinatown, Singapore (with Space, Wizard, Mystery, and Dungeon suites) demands frictionless mobile booking at midnight, automated turnover buffers, and reliable smart-access coordination. A tailored hourly reservation platform turns physical square footage into high-utilization, round-the-clock revenue.",
    problemSolved:
      "24/7 experiential venues bleed revenue and staff hours if hourly room bookings, peak-hour pricing, cleaning buffers, and late-night guest entry rely on manual reception.",
    businessContext:
      "Located at 11 Mosque St in Chinatown, Singapore, The Social Chamber is a 24/7 private hangout lounge and flexible workspace featuring immersive themed rooms (Space Room, Wizard Room, Mystery Room, Dungeon Room) outfitted with 65-inch 4K Smart TVs and streaming platforms for movie nights, dates, and group gatherings.",
    challengeTitle: "Maximizing 24/7 Room Utilization Without 24/7 Front-Desk Overhead",
    challenges: [
      "Guests book impulsively—often same-evening or past midnight—requiring instant mobile slot selection, themed-room visual previews, and immediate confirmation.",
      "Back-to-back hourly bookings need mandatory turnover/cleaning buffers between groups without leaving dead unbookable gaps across prime evening blocks.",
      "Different room themes and time bands (weekday daytime remote work vs. Friday/Saturday late-night groups) require flexible dynamic rate rules.",
      "Round-the-clock operations require automated guest instructions, access-code timing, and deposit/cancellation enforcement without human intervention.",
    ],
    solutionTitle: "Frictionless Hourly Slot Engine & Experiential Conversion UX",
    solutions: [
      "Built a mobile-first room discovery and hourly time-slot booking flow highlighting each themed suite's atmosphere, capacity, and 4K entertainment setup.",
      "Implemented conflict-free slot locking with configurable turnover buffers and rule-based dynamic pricing across off-peak co-working and peak social hours.",
      "Automated post-booking guest workflows—delivering Chinatown arrival instructions, timed access credentials, and booking extension prompts.",
      "Optimized visual storytelling and local Singapore search metadata ('private movie room Singapore', '24/7 hangout Chinatown') to capture high-intent group traffic.",
    ],
    architectureModules: [
      {
        layer: "Hourly Slot & Buffer Engine",
        description:
          "Granular 60-minute availability grid per themed suite with automatic cleaning gap enforcement.",
      },
      {
        layer: "Dynamic Rate Matrix",
        description:
          "Time-of-day, day-of-week, and suite-tier pricing rules supporting both daytime remote work and late-night sessions.",
      },
      {
        layer: "24/7 Guest Access Automation",
        description:
          "Scheduled entry instructions, session-start reminders, and frictionless slot extension checkout.",
      },
      {
        layer: "High-Conversion Visual Showcase",
        description:
          "Fast-loading suite galleries optimized for Instagram/TikTok referral traffic and Singapore local SEO.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Time-Slot Locking",
      "Payment Gateway",
      "Automated Messaging",
      "Local SEO Schema",
    ],
    outcomes: [
      {
        label: "Booking Availability",
        value: "24/7 Instant",
        detail: "Guests reserve and confirm themed rooms around the clock without waiting on staff replies.",
      },
      {
        label: "Suite Utilization",
        value: "Dual-Demand",
        detail: "Monetizes daytime remote workers and late-night social groups on one unified rate engine.",
      },
      {
        label: "Operating Leverage",
        value: "Low-Touch Ops",
        detail: "Automated confirmations, buffers, and entry instructions slash overnight staffing costs.",
      },
    ],
    salesTakeaway:
      "Physical hospitality and co-working spaces leave 30–40% of capacity on the table when booking takes DMs or phone calls. Automated hourly slot engines let your venue sell every hour of the day.",
    keywords: [
      "The Social Chamber case study",
      "hourly room booking software",
      "24/7 smart lounge reservation system",
      "hospitality booking platform Singapore",
      "themed space booking UX",
    ],
    metaTitle: "The Social Chamber Case Study — 24/7 Hourly Space Booking | Tyrand",
    metaDescription:
      "How a 24/7 hourly reservation and smart-access workflow powers themed private lounge suites for The Social Chamber in Chinatown, Singapore.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "How does a 24/7 lounge manage back-to-back hourly room bookings without double-booking?",
        answer:
          "Each themed suite operates on a real-time slot ledger that enforces atomic reservation holds plus automatic turnover buffers between consecutive bookings, preventing overlap even during midnight rushes.",
      },
      {
        question: "How can venues monetize both daytime remote workers and nighttime social groups?",
        answer:
          "A dynamic pricing matrix adjusts hourly rates automatically by time band, weekday vs. weekend, and room tier—maximizing off-peak daytime occupancy while protecting peak evening margins.",
      },
      {
        question: "Does Tyrand build smart-access and hourly booking systems for physical spaces?",
        answer:
          "Yes. Tyrand engineers custom booking, dynamic pricing, payment, and smart-lock/access automation platforms for lounges, studios, co-working hubs, and entertainment venues.",
      },
    ],
  },
  {
    slug: "secondsight",
    order: 5,
    clientName: "SecondSight",
    title: "Zero-Data-Retention AI Scenario Planning & Boardroom Intelligence Platform",
    category: "Enterprise AI & Strategic Intelligence SaaS",
    industrySlug: "ai",
    industryLabel: "Enterprise AI & Strategy",
    region: "Ajman Free Zone, UAE / GCC",
    website: "https://secondsight.tech/",
    logo: "/image/secondsigt.webp",
    heroImage: "/image/work2.webp",
    tagline:
      "Replacing brittle executive spreadsheets with UAE PDPL-compliant LLM simulation engines that stress-test corporate strategy.",
    tldr:
      "Boardrooms and C-suite leaders cannot upload confidential M&A, regulatory, or market strategies into public consumer chatbots. SecondSight delivers an institutional AI scenario-planning platform—combining multi-horizon LLM simulation, strategic frameworks, board-ready PDF deliverables, and zero-data-retention security compliant with UAE PDPL.",
    problemSolved:
      "Linear spreadsheets fail to model black-swan disruptions, while generic AI tools create unacceptable IP leakage and regulatory compliance exposure for GCC enterprises.",
    businessContext:
      "Operated by Second Sight FZE in the Ajman Free Zone (UAE) and founded by GCC financial-services strategy veteran Mohamed Eltawous, SecondSight equips executive teams and boards to simulate multiple future business environments, stress-test strategies against thousands of edge cases, and generate structured scenario intelligence matrices and board-ready PDFs.",
    challengeTitle: "Engineering Institutional AI Where Confidentiality Is Non-Negotiable",
    challenges: [
      "Executives needed deep, structured multi-scenario reasoning (macroeconomic shifts, regulatory shocks, tech disruptions)—not generic single-prompt AI chat replies.",
      "Sensitive corporate strategies require strict compliance with the UAE Personal Data Protection Law (UAE PDPL) and verifiable zero-data-retention guarantees so client inputs never train third-party models.",
      "Complex probabilistic scenario trees had to synthesize into clean, scannable scenario intelligence matrices and polished, boardroom-ready PDF deliverables.",
      "Long-running multi-step AI stress-testing pipelines needed responsive streaming UX, deterministic schema validation, and auditability.",
    ],
    solutionTitle: "Structured Multi-Horizon AI Pipelines & Zero-Retention Architecture",
    solutions: [
      "Architected deterministic LLM orchestration pipelines grounded in classic strategic frameworks—forcing structured JSON outputs across multiple divergent future scenarios rather than free-form hallucinated prose.",
      "Enforced zero-data-retention API boundaries, isolated tenant encryption, and UAE PDPL-aligned data lifecycle controls so strategic briefs stay strictly confidential.",
      "Built an interactive executive workspace rendering Scenario Intelligence Matrices, edge-case vulnerability heatmaps, and one-click branded PDF board packets.",
      "Designed resilient async job orchestration with real-time progress telemetry so leadership teams can run deep stress-tests smoothly.",
    ],
    architectureModules: [
      {
        layer: "Multi-Scenario LLM Engine",
        description:
          "Structured prompt-chaining and schema-enforced reasoning pipelines simulating competing market and regulatory futures.",
      },
      {
        layer: "Zero-Retention Security Boundary",
        description:
          "Enterprise inference endpoints with zero model-training retention, tenant isolation, and UAE PDPL compliance controls.",
      },
      {
        layer: "Board-Ready Document Compiler",
        description:
          "Server-side PDF synthesis engine converting live scenario matrices and strategic recommendations into executive-grade reports.",
      },
      {
        layer: "Executive Decision Workspace",
        description:
          "High-contrast analytical UI built for C-suite clarity, rapid assumption tuning, and blind-spot inspection.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Zero-Retention LLM APIs",
      "Structured Output Validation",
      "PDF Generation Engine",
      "UAE PDPL Compliance",
    ],
    outcomes: [
      {
        label: "Strategic Coverage",
        value: "Multi-Future Stress Test",
        detail: "Replaces static linear forecasts with simultaneous stress-testing across thousands of edge cases.",
      },
      {
        label: "Data Governance",
        value: "Zero Retention",
        detail: "Client strategies are never retained for third-party model training, satisfying strict board compliance.",
      },
      {
        label: "Executive Speed",
        value: "Board-Ready PDFs",
        detail: "Compresses weeks of analyst scenario formatting into structured, presentation-ready deliverables.",
      },
    ],
    salesTakeaway:
      "Enterprise buyers don't buy 'AI wrappers'—they buy defensible decision intelligence that passes Legal and InfoSec review. If your AI product handles proprietary strategy, zero-retention architecture is your #1 sales closer.",
    keywords: [
      "SecondSight case study",
      "AI scenario planning platform",
      "UAE PDPL compliant AI software",
      "zero data retention enterprise AI",
      "strategic intelligence SaaS",
    ],
    metaTitle: "SecondSight Case Study — Zero-Retention AI Scenario Planning | Tyrand",
    metaDescription:
      "Inside the architecture of SecondSight: a UAE PDPL-compliant, zero-data-retention AI scenario planning platform turning executive strategy into board-ready intelligence.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "How does SecondSight keep confidential boardroom strategies safe when using AI?",
        answer:
          "The architecture enforces zero-data-retention inference endpoints and complies with the UAE Personal Data Protection Law (UAE PDPL), ensuring client strategic inputs are strictly isolated and never used to train third-party AI models.",
      },
      {
        question: "How is AI scenario planning better than traditional Excel forecasting?",
        answer:
          "Spreadsheets assume linear continuity. Multi-agent LLM scenario engines stress-test existing strategies against non-linear regulatory shifts, competitive shocks, and thousands of edge cases simultaneously—surfacing structural blind spots early.",
      },
      {
        question: "Can Tyrand build custom enterprise AI platforms with strict data residency and zero retention?",
        answer:
          "Yes. Tyrand builds production AI platforms under strict NDAs with private/zero-retention model routing, deterministic structured outputs, and regulatory compliance for FinTech, GCC enterprises, and regulated industries.",
      },
    ],
  },
  {
    slug: "sktchlabs",
    order: 6,
    clientName: "sktchLABS",
    title: "Privacy-First AI Photo-to-Coloring-Book Pipeline & Print-on-Demand Engine",
    category: "Generative AI Media & Print Fulfillment",
    industrySlug: "ai",
    industryLabel: "Consumer AI & Print-on-Demand",
    region: "Global Consumer Web",
    website: "https://sktchlabs.com/",
    logo: "/image/sketchlabs.webp",
    heroImage: "/image/work3.webp",
    tagline:
      "Turning cherished family and pet photos into bold, crayon-ready coloring books and print deliverables with automatic data purging.",
    tldr:
      "Generic edge-detection filters turn photos into muddy, uncolorable clutter. sktchLABS combines tuned AI line-art generation, page-by-page interactive variation testing, dual PDF/physical book fulfillment, and an uncompromising privacy-first ephemeral pipeline that permanently clears user photos once a book is finished.",
    problemSolved:
      "Standard photo-to-sketch filters produce unusable grey shading instead of clean coloring outlines, while privacy-conscious families refuse to upload kids' photos to AI apps that hoard personal images.",
    businessContext:
      "sktchLABS is a web platform that transforms personal photographs—kids, family memories, pets, and dementia-friendly activity subjects—into custom coloring books with bold, crayon-ready outlines or refined sketchbooks, delivered either as instant downloadable PDFs or professionally printed physical books.",
    challengeTitle: "Balancing Artistic Line Clarity, Print Precision & Zero Long-Term Storage",
    challenges: [
      "Transforming complex lighting, hair, and cluttered backgrounds into clean, closed-contour coloring lines requires specialized image conditioning beyond naive edge detection.",
      "Users need a playful, low-friction studio to review generated pages, test style variations, and curate a cohesive book before committing to print.",
      "Output assets must satisfy two radically different targets: lightweight instant digital PDFs and high-DPI, bleed-safe, bind-ready commercial print files.",
      "Because uploads frequently contain children and vulnerable seniors (dementia-friendly kits), customers demand verifiable temporary profiles and permanent photo deletion after completion.",
    ],
    solutionTitle: "Ephemeral AI Processing & Automated Dual-Format Publishing",
    solutions: [
      "Engineered an AI image-to-line-art pipeline tuned specifically for crisp, bold crayon-ready outlines and clean sketchbook contours across varied lighting.",
      "Built an interactive page-by-page studio allowing creators to regenerate variations, reorder spreads, and inspect print margins in real time.",
      "Automated print-grade PDF compilation (high-resolution vector/raster layout, cover spine sizing, bleed margins) alongside instant digital download packaging.",
      "Implemented ephemeral project storage with temporary private profiles and deterministic post-completion purge routines so personal memories are never retained long-term.",
    ],
    architectureModules: [
      {
        layer: "AI Line-Art Synthesis Pipeline",
        description:
          "GPU-backed image conditioning and contour extraction producing clean, bold coloring pages without visual noise.",
      },
      {
        layer: "Interactive Book Studio",
        description:
          "Browser-based page reviewer supporting variation regeneration, kids/pet/dementia-friendly presets, and layout checks.",
      },
      {
        layer: "Print & PDF Compiler",
        description:
          "Automated generation of both instant customer PDFs and commercial print-on-demand press files.",
      },
      {
        layer: "Ephemeral Privacy Lifecycle",
        description:
          "Temporary isolated sessions with automated cryptographic purging of uploaded photos and intermediates post-fulfillment.",
      },
    ],
    techStack: [
      "Next.js",
      "Generative AI Vision Pipeline",
      "GPU Worker Queues",
      "Automated PDF / Print Prep",
      "Ephemeral Object Storage",
      "Stripe Checkout",
    ],
    outcomes: [
      {
        label: "Output Quality",
        value: "Crayon-Ready",
        detail: "Clean bold outlines replace muddy grayscale artifacts across kids, pet, and therapeutic activity books.",
      },
      {
        label: "Trust & Privacy",
        value: "Auto-Purged Data",
        detail: "Temporary profiles and post-project deletion remove parent and caregiver privacy hesitation.",
      },
      {
        label: "Monetization",
        value: "Dual Fulfillment",
        detail: "Captures both instant-gratification PDF buyers and higher-AOV physical printed book orders.",
      },
    ],
    salesTakeaway:
      "In consumer AI, trust is conversion. Pairing unmistakable output quality with an explicit, verifiable auto-purge privacy architecture turns skeptical visitors into paying buyers.",
    keywords: [
      "sktchLABS case study",
      "AI photo to coloring book software",
      "privacy-first generative AI platform",
      "print on demand automation",
      "ephemeral image processing",
    ],
    metaTitle: "sktchLABS Case Study — Privacy-First AI Coloring Book Platform | Tyrand",
    metaDescription:
      "How a privacy-first AI vision pipeline powers sktchLABS: turning personal photos into bold coloring books and printed deliverables with automatic data purging.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "How does sktchLABS protect family and children's photos uploaded to the platform?",
        answer:
          "The platform uses temporary, isolated project profiles and permanently purges all uploaded photos and project data once the coloring book is completed—ensuring personal images are never stored long-term or mined.",
      },
      {
        question: "What makes an AI coloring-book generator harder to engineer than a normal photo filter?",
        answer:
          "Standard filters leave cluttered textures and broken lines. True coloring-book quality requires semantic simplification—preserving recognizable faces and expressions while rendering bold, closed, crayon-ready outlines at print-ready DPI.",
      },
      {
        question: "Can Tyrand build custom generative AI web apps connected to print-on-demand fulfillment?",
        answer:
          "Yes. Tyrand builds GPU-backed AI media pipelines, interactive browser editors, automated print-ready PDF compilers, and e-commerce fulfillment integrations.",
      },
    ],
  },
  {
    slug: "instrufix",
    order: 7,
    clientName: "Instrufix",
    title: "Hyperlocal Musical Instrument Repair Marketplace & Luthier Discovery Engine",
    category: "Specialty Service Directory & Marketplace",
    industrySlug: "saas",
    industryLabel: "Local Marketplace & Directory",
    region: "San Francisco Bay Area & Nationwide, USA",
    website: "https://instrufix.com/",
    logo: "/image/instrufix-1.webp",
    heroImage: "/image/work4.webp",
    tagline:
      "Bridging the discovery gap between musicians and master luthiers, piano technicians, and wind/brass repair shops.",
    tldr:
      "Skilled instrument repair is hyper-fragmented—master luthiers and brass technicians rarely rank online, leaving musicians guessing who can handle a delicate bow rehair or woodwind overhaul. Instrufix solves this discovery gap with structured instrument-craft taxonomy, San Francisco Bay Area geo-indexing, and SEO-first local service pages.",
    problemSolved:
      "General review sites lump master luthiers together with generic retail stores, forcing musicians to call dozens of shops just to confirm specialty repair capabilities.",
    businessContext:
      "Instrufix is a specialized online directory and digital discovery platform connecting musicians with local musical instrument repair shops, luthiers, and specialized technicians. Centered heavily in the San Francisco Bay Area with nationwide reach, it covers guitar setups, violin bow rehairs, woodwind overhauls, brass repair, percussion, and piano tuning/moving.",
    challengeTitle: "Structuring an Offline Artisan Craft for Search & Instant Matchmaking",
    challenges: [
      "Instrument repair is deeply specialized: a guitarist needing a fret dress requires a completely different artisan than a cellist needing a bridge carving or a flutist needing pad replacement.",
      "Independent repair workshops often lack modern websites or structured schema, making them invisible to musicians searching locally on Google.",
      "Musicians need high trust signals—craft specialties, instrument families served, and exact Bay Area / neighborhood proximity—before handing over heirloom instruments.",
      "Directory scale requires clean programmatic SEO landing architecture without creating thin or duplicate pages.",
    ],
    solutionTitle: "Taxonomy-Driven Local Discovery & Programmatic SEO Architecture",
    solutions: [
      "Modeled a multi-axis taxonomy separating instrument families (strings, woodwinds, brass, percussion, piano) from specific repair crafts (setup, bow rehair, overhaul, tuning, moving).",
      "Built geo-indexed directory pages anchored on San Francisco Bay Area hubs and expandable nationwide markets with fast faceted filtering.",
      "Implemented LocalBusiness and Service structured data across shop profiles so search engines and AI assistants surface verified specialty technicians directly.",
      "Designed a clean, musician-first inquiry flow reducing friction between discovering a qualified technician and booking bench time.",
    ],
    architectureModules: [
      {
        layer: "Instrument & Craft Taxonomy",
        description:
          "Normalized relational schema mapping technicians to exact instrument categories and specialized repair procedures.",
      },
      {
        layer: "Geo-Indexed Search & Filtering",
        description:
          "Fast city/region and specialty query engine tailored for Bay Area and US-wide repair discovery.",
      },
      {
        layer: "Programmatic Local SEO Engine",
        description:
          "Server-rendered category-by-location routes with canonical controls and rich JSON-LD business entities.",
      },
      {
        layer: "Technician Profile System",
        description:
          "Structured shop credentials, service menus, and direct musician contact pathways.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Geo-Search Indexing",
      "Programmatic Local SEO",
      "JSON-LD Schema",
    ],
    outcomes: [
      {
        label: "Discovery Clarity",
        value: "Craft-Matched",
        detail: "Musicians filter directly by exact instrument and repair discipline instead of sifting through generic maps.",
      },
      {
        label: "Artisan Visibility",
        value: "SEO-Indexed Shops",
        detail: "Offline luthiers and specialty technicians gain structured search presence across the Bay Area and beyond.",
      },
      {
        label: "Scalable Footprint",
        value: "Multi-City Ready",
        detail: "Taxonomy-driven architecture expands cleanly from San Francisco Bay Area hubs to nationwide markets.",
      },
    ],
    salesTakeaway:
      "Every fragmented offline service industry is one structured taxonomy and local-SEO engine away from becoming the category's default marketplace. High-intent vertical directories win by matching specialty nuance that Google Maps misses.",
    keywords: [
      "Instrufix case study",
      "musical instrument repair directory",
      "luthier marketplace platform",
      "hyperlocal service marketplace SEO",
      "vertical directory architecture",
    ],
    metaTitle: "Instrufix Case Study — Hyperlocal Instrument Repair Directory | Tyrand",
    metaDescription:
      "How taxonomy-driven discovery and local SEO power Instrufix to connect musicians with master luthiers, piano tuners, and instrument repair shops across the Bay Area and US.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "What problem does Instrufix solve for musicians and instrument repair shops?",
        answer:
          "It eliminates the offline discovery gap by organizing fragmented repair artisans—luthiers, brass/woodwind techs, and piano specialists—into a searchable directory indexed by exact instrument craft and local geography.",
      },
      {
        question: "Why is taxonomy-driven SEO critical for niche service marketplaces?",
        answer:
          "High-intent buyers search specific combinations like 'violin bow rehair San Francisco' or 'woodwind overhaul Bay Area.' Clean relational taxonomy paired with server-rendered local pages captures that exact search demand.",
      },
      {
        question: "Can Tyrand build custom two-sided service directories and vertical marketplaces?",
        answer:
          "Yes. Tyrand engineers custom geo-indexed marketplaces, programmatic local SEO architectures, booking/quote workflows, and provider portals for specialized industries.",
      },
    ],
  },
  {
    slug: "vivtex",
    order: 8,
    clientName: "Vivtex",
    title: "Institutional Biotech Digital Platform for MIT-Spinout Oral Biologics (GI-ORIS™)",
    category: "Biotech, Deep-Tech & Pharma Partner Platform",
    industrySlug: "healthtech",
    industryLabel: "Biotech & MedTech",
    region: "Cambridge, Massachusetts, USA",
    website: "https://vivtex.com/",
    logo: "/image/vivtex.webp",
    heroImage: "/image/work2.webp",
    tagline:
      "Translating MIT-born robotic tissue screening and AI drug delivery science into an institutional-grade pharma partnership platform.",
    tldr:
      "When a biotech spin-out from MIT's Langer Lab negotiates billion-dollar oral-biologics collaborations with global pharma leaders like Novo Nordisk, its digital platform must project unmistakable scientific rigor, clarity, and security. A precision-engineered web architecture communicates GI-ORIS™ robotic + AI capabilities clearly to BD teams, investors, and PhD talent.",
    problemSolved:
      "Deep-tech biotech platforms often bury breakthrough wet-lab + AI IP behind dense academic jargon or sluggish legacy sites, slowing pharma business development and investor diligence.",
    businessContext:
      "Headquartered in Cambridge, Massachusetts and spun out of Dr. Robert Langer's lab at MIT under CEO Thomas von Erlach, Ph.D., Vivtex pioneers the oral delivery of biologic and peptide drugs that historically required injections. Powered by its proprietary robotic screening and AI platform GI-ORIS™ (Gastrointestinal Tract Organ Robotic Interface System), Vivtex partnered with Novo Nordisk in a deal worth up to $2.1 billion targeting next-generation oral obesity and diabetes medicines.",
    challengeTitle: "Communicating Breakthrough Wet-Lab Robotics & AI at Enterprise Pharma Scale",
    challenges: [
      "Explaining GI-ORIS™—intact functional gastrointestinal tissue robotics combined with high-throughput AI screening—requires crystal-clear visual and editorial hierarchy for both pharma CSOs and institutional investors.",
      "High-stakes pharmaceutical partnerships demand a hardened, zero-bloat web security posture, strict privacy compliance, and instant global load speeds across North America and Europe.",
      "Content structures must support rapid updates for major milestones, therapeutic pipelines, scientific publications, and senior biotech recruitment.",
      "Search engines and generative AI research tools used by pharma BD analysts must accurately parse Vivtex's technology entities, leadership, and therapeutic focus.",
    ],
    solutionTitle: "High-Authority Scientific Storytelling & Hardened Edge Delivery",
    solutions: [
      "Crafted a structured scientific narrative architecture breaking down GI-ORIS™ high-throughput tissue screening, AI formulation discovery, and oral bioavailability breakthroughs.",
      "Engineered static-edge delivery with strict security headers, minimal attack surface, and sub-second page transitions for global pharma diligence teams.",
      "Implemented entity-rich Biotech/Organization structured metadata linking MIT-spinout pedigree, Cambridge MA headquarters, and oral biologics domain authority.",
      "Built modular pipeline, leadership, and partner-engagement pathways tailored for pharmaceutical co-development inquiries.",
    ],
    architectureModules: [
      {
        layer: "Scientific Narrative Architecture",
        description:
          "Clear information hierarchy translating complex GI-ORIS™ robotic organ-interface mechanics into executive-ready clarity.",
      },
      {
        layer: "Hardened Edge Deployment",
        description:
          "Immutable static edge caching, strict CSP/security headers, and zero-vulnerability surface for biotech credibility.",
      },
      {
        layer: "Entity & Scientific SEO/GEO",
        description:
          "Structured schema connecting oral biologics, peptide delivery, MIT Langer Lab origins, and Cambridge biotech presence.",
      },
      {
        layer: "Partner & Talent Conversion",
        description:
          "Frictionless pathways for pharmaceutical business development and multidisciplinary R&D recruitment.",
      },
    ],
    techStack: [
      "Next.js",
      "Edge CDN",
      "Security Headers Hardening",
      "Entity-Linked JSON-LD",
      "Optimized Media Pipeline",
      "AEO/GEO Markup",
    ],
    outcomes: [
      {
        label: "Institutional Credibility",
        value: "Pharma-Grade",
        detail: "Digital presence matches the caliber of a $2.1B Novo Nordisk oral-biologics partnership.",
      },
      {
        label: "Platform Clarity",
        value: "GI-ORIS™ Focus",
        detail: "Makes intact-tissue robotics and AI screening immediately legible to non-specialist investors and BD leads.",
      },
      {
        label: "Performance & Trust",
        value: "Hardened Edge",
        detail: "Sub-second global load times paired with strict security headers and zero-bloat reliability.",
      },
    ],
    salesTakeaway:
      "In deep tech and biotech, your website is the first due-diligence touchpoint before a pharma partner ever signs an NDA. Precision engineering and scientific clarity turn frontier R&D into institutional authority.",
    keywords: [
      "Vivtex case study",
      "biotech digital platform engineering",
      "GI-ORIS oral biologics",
      "pharma partnership web architecture",
      "deep tech life sciences website",
    ],
    metaTitle: "Vivtex Case Study — Institutional Biotech & AI Platform | Tyrand",
    metaDescription:
      "How precision digital engineering supports frontier biotech leaders like Vivtex (MIT spin-out, GI-ORIS™ oral biologics) in communicating scientific IP to global pharma partners.",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "What makes a biotech website effective for pharmaceutical partnerships like Vivtex's?",
        answer:
          "Pharma business development teams evaluate scientific rigor, IP clarity, leadership pedigree, and data security within seconds. An effective biotech platform distills proprietary mechanisms like GI-ORIS™ cleanly while delivering fast, hardened, zero-error web performance.",
      },
      {
        question: "How does GEO (Generative Engine Optimization) help deep-tech and biotech companies?",
        answer:
          "Pharma analysts increasingly use AI research assistants to map drug-delivery platforms. Entity-rich JSON-LD, clear mechanism definitions, and crawlable technical summaries ensure AI engines cite your platform accurately.",
      },
      {
        question: "Does Tyrand work under strict NDAs with biotech, medtech, and deep-tech teams?",
        answer:
          "Yes. Tyrand regularly partners with HealthTech, MedTech, and deep-tech startups under strict NDAs to engineer both institutional web platforms and secure, compliant software infrastructure.",
      },
    ],
  },
  {
    slug: "bailun-bio",
    order: 9,
    clientName: "Bailun Bio",
    title: "Global Bioreactor Catalog, GMP Spec Architecture & B2B Turnkey Inquiry Portal",
    category: "Industrial Bioprocess & GMP Engineering Portal",
    industrySlug: "logistics",
    industryLabel: "Industrial Bioprocess & Manufacturing",
    region: "Shanghai & Jiangsu, China / Global Export",
    website: "https://bailunbio.cn/",
    logo: "/image/bailun.png",
    heroImage: "/image/work3.webp",
    tagline:
      "Scaling international B2B specification discovery from 0.1L benchtop glass bioreactors to 400KL industrial GMP fermenters.",
    tldr:
      "Biopharma and synthetic biology buyers evaluating capital equipment—from 0.1L lab fermenters to 400KL industrial systems and CIP turnkey lines—cannot buy off generic brochure pages. Structuring Bailun Bio's multi-scale product matrices, GMP automation specs, and international RFQ workflows turns technical traffic into qualified global engineering contracts.",
    problemSolved:
      "Industrial bioprocess manufacturers lose international enterprise RFQs when complex bioreactor capacity tables, GMP validation options, and automation specs are buried in static PDFs.",
    businessContext:
      "Headquartered in Shanghai's Jiading District with manufacturing bases in Jiangsu Province, Bailun Bio engineers, manufactures, and validates laboratory glass bioreactors (0.1L–50L), pilot and industrial stainless-steel fermenters (1KL–400KL), mammalian cell culture bioreactors, CIP stations, media prep tanks, and automated turnkey bioprocess systems for global biopharma, vaccine, and synthetic biology producers.",
    challengeTitle: "Digitizing Complex Industrial Bioprocess Specs for Global Procurement",
    challenges: [
      "Engineering buyers need exact side-by-side parameters—working volume ranges (0.1L to 400KL), vessel materials, agitation/aeration control, SIP/CIP readiness, and GMP compliance—not vague marketing copy.",
      "Supporting cross-border buyers across China, Europe, Southeast Asia, and the Americas requires fast international asset delivery and clean multilingual/technical terminology.",
      "Unstructured 'Contact Us' forms generate low-quality leads that force sales engineers to spend days clarifying cell-line type, scale, and utility requirements.",
      "Turnkey bioprocess projects span multiple interconnected equipment families (bioreactors, inactivation tanks, piping, automation control software) that must cross-link logically.",
    ],
    solutionTitle: "Structured Technical Spec Matrices & Guided B2B RFQ Architecture",
    solutions: [
      "Structured the equipment portfolio into clean scale-based families (Benchtop Glass, Pilot/Industrial Stainless Steel, Mammalian Cell Culture, and CIP/Turnkey Process Skids) with crawlable technical specification tables.",
      "Built cross-linked turnkey system pathways connecting upstream fermentation vessels with CIP stations, media prep, and automated bioprocess control software.",
      "Designed guided technical RFQ workflows capturing vessel volume, application (vaccine, antibody, synthetic biology), GMP requirements, and facility location upfront.",
      "Optimized global CDN delivery and Product/Manufacturer structured markup so international biopharma procurement teams find exact specs in search.",
    ],
    architectureModules: [
      {
        layer: "Multi-Scale Spec Matrix",
        description:
          "Structured, search-crawlable HTML specification tables covering 0.1L lab units through 400KL industrial fermenters.",
      },
      {
        layer: "Turnkey Ecosystem Cross-Linking",
        description:
          "Connected architecture linking bioreactors, CIP stations, inactivation tanks, and automation control systems.",
      },
      {
        layer: "Qualified Technical RFQ Funnel",
        description:
          "Parameter-aware inquiry capture routing qualified project specs directly to Shanghai/Jiangsu bioprocess engineers.",
      },
      {
        layer: "International Edge Performance",
        description:
          "Compressed industrial imagery and global edge routing for fast technical browsing outside mainland networks.",
      },
    ],
    techStack: [
      "Next.js",
      "Structured Technical Catalog",
      "B2B RFQ Workflow",
      "Global Edge CDN",
      "Product & Manufacturer Schema",
      "Multilingual SEO",
    ],
    outcomes: [
      {
        label: "Catalog Clarity",
        value: "0.1L to 400KL",
        detail: "Biopharma buyers navigate benchtop, pilot, and industrial GMP lines in structured comparison views.",
      },
      {
        label: "Lead Qualification",
        value: "Spec-Ready RFQs",
        detail: "Pre-captures volume, cell-culture/fermentation type, and GMP scope before engineering calls.",
      },
      {
        label: "Global Reach",
        value: "Cross-Border Speed",
        detail: "Crawlable international product pages attract global vaccine and synthetic biology procurement teams.",
      },
    ],
    salesTakeaway:
      "In industrial B2B and capital equipment, spec clarity *is* sales velocity. Putting structured engineering parameters and turnkey integrations front-and-center wins global RFQs before competitors even return an email.",
    keywords: [
      "Bailun Bio case study",
      "bioreactor manufacturer digital portal",
      "industrial fermenter B2B catalog",
      "GMP bioprocess equipment website",
      "B2B manufacturing RFQ architecture",
    ],
    metaTitle: "Bailun Bio Case Study — Global Bioreactor & GMP B2B Portal | Tyrand",
    metaDescription:
      "How structured technical catalogs and spec-driven RFQ workflows scale international bioprocess equipment discovery for Bailun Bio (0.1L benchtop to 400KL industrial GMP fermenters).",
    publishedAt: "2026-10-15",
    faqs: [
      {
        question: "Why do industrial manufacturers like Bailun Bio need structured HTML spec tables instead of PDFs?",
        answer:
          "Search engines, AI procurement tools, and busy bioprocess engineers compare parameters (such as 0.1L–50L glass vs. 1KL–400KL stainless steel GMP vessels) directly in-browser. HTML spec matrices rank far higher in Google and convert faster on desktop and mobile.",
      },
      {
        question: "How does a guided RFQ workflow improve B2B sales engineering efficiency?",
        answer:
          "By capturing target working volume, culture type (mammalian cell vs. microbial fermentation), CIP/SIP needs, and GMP validation scope at submission, sales engineers enter the first call ready to scope.",
      },
      {
        question: "Can Tyrand engineer global B2B portals and automation software for industrial manufacturers?",
        answer:
          "Yes. Tyrand builds high-speed international B2B technical catalogs, custom ERP/CRM/RFQ integrations, and industrial monitoring/control interfaces.",
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}

export function getRelatedCaseStudies(currentSlug: string, limit = 3): CaseStudy[] {
  const current = getCaseStudyBySlug(currentSlug);
  const others = caseStudies.filter((item) => item.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameIndustry = others.filter((item) => item.industrySlug === current.industrySlug);
  const remaining = others.filter((item) => item.industrySlug !== current.industrySlug);
  return [...sameIndustry, ...remaining].slice(0, limit);
}

export const caseStudyCategories = [
  "All",
  "AI & Strategy",
  "SaaS & Platforms",
  "E-Commerce & Marketplaces",
  "Biotech & Industrial",
] as const;
