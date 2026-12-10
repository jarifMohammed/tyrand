import type { IndustryData } from "./types";

export const ecommerceIndustry: IndustryData = {
  slug: "ecommerce",
  shortName: "E-Commerce Solutions",
  h1: "E-Commerce Software Development",
  metaTitle: "E-Commerce Software Development",
  metaDescription:
    "Custom marketplaces, rental booking engines and hyperlocal service directories built for atomic availability, fast mobile UX and local SEO.",
  opening:
    "Tyrand builds custom e-commerce marketplaces, time-bound rental platforms and specialty service directories that standard store templates cannot support. We engineer atomic inventory locks, multi-party payouts and search-indexed discovery pages.",
  overview: [
    "Selling a physical item once is straightforward; managing 4-day and 8-day garment rentals with dry-cleaning buffers, multi-stage dive course cohorts or hyperlocal artisan matching requires bespoke commerce logic.",
    "Our e-commerce architectures pair fast Next.js storefronts with transactional PostgreSQL availability engines and structured Schema.org data so shoppers convert on mobile while Google indexes every product and location page cleanly.",
  ],
  problemsSolved: [
    {
      title: "Time-Bound Rental Collisions",
      description:
        "Standard carts assume permanent stock counts rather than overlapping calendar dates. We implement interval-based SKU locking that reserves transit and cleaning buffers alongside the active rental window.",
    },
    {
      title: "Multi-Component Package Overbooking",
      description:
        "Courses and experiences that bundle pool sessions, boat charters and hotel stays break if one component sells out independently. We tie linked capacities under one unified checkout state.",
    },
    {
      title: "Fragmented Local Service Discovery",
      description:
        "Specialty trades such as instrument luthiers get buried on generic review maps. We design multi-axis taxonomies and geo-indexed directory routes so buyers match by exact craft and neighborhood.",
    },
    {
      title: "Slow Image-Heavy Catalogues",
      description:
        "Editorial lookbooks and gallery grids hurt conversion when they stall on mobile networks. We serve AVIF/WebP imagery through edge CDNs with server-rendered product metadata.",
    },
  ],
  whatWeBuild: [
    {
      title: "Peer-to-Peer Rental Marketplaces",
      description:
        "Date-range availability search, lender calendars, prepaid return-label generation and split-payout dashboards.",
    },
    {
      title: "Cohort & Experience Checkouts",
      description:
        "Multi-date training enrollment, bundled accommodation packages, prerequisite checks and upfront gear-sizing forms.",
    },
    {
      title: "Geo-Indexed Service Directories",
      description:
        "Specialty-filtered search, artisan profile pages and programmatic local SEO routes with canonical controls.",
    },
    {
      title: "Headless Storefronts & Custom Carts",
      description:
        "Fast server-rendered product catalogues integrated with Stripe, shipping carriers and inventory webhooks.",
    },
  ],
  relatedCaseStudySlugs: ["muse-gala", "scuba-life", "instrufix"],
  securityAndCompliance: {
    summary:
      "Commerce platforms depend on reliable checkout state, protected customer details and transparent multi-party payment handling.",
    practices: [
      "Tokenized payment gateways and escrow workflows without storing raw card details on app servers.",
      "Transactional checkout locking to prevent overselling or conflicting reservations.",
      "Role-separated dashboards for shoppers, lenders, vendors and marketplace moderators.",
      "Strict mutual NDAs covering proprietary pricing, supplier lists and sales analytics.",
    ],
  },
  faqs: [
    {
      question: "Why build a custom rental or booking marketplace instead of using Shopify?",
      answer:
        "Shopify excels at permanent SKU shipping, whereas peer-to-peer rentals and multi-stage course bookings need date-interval locking, turnaround buffers, lender payouts and bundled capacity gates built into the core database.",
    },
    {
      question: "How do you keep image-heavy fashion or product catalogues fast on mobile?",
      answer:
        "We serve responsive AVIF/WebP images, edge-cache category routes and render clean HTML product pages on the server so pages load smoothly on cellular connections.",
    },
    {
      question: "How does programmatic local SEO work for specialty directories?",
      answer:
        "We map clean relational taxonomies (service craft × city or neighborhood) to server-rendered pages with canonical URLs and structured markup, capturing high-intent local searches without thin duplicate pages.",
    },
  ],
};
