export type Faq = {
  question: string;
  answer: string;
};

// Note: Question 4 ("How long does it take to complete a project with Tyrand?")
// requires real timeline ranges from the owner and is omitted until supplied.
export const homeFaqs: Faq[] = [
  {
    question: "What services does Tyrand provide?",
    answer:
      "We design brands and build websites, mobile apps, AI agents, CRM and POS systems, and SaaS platforms. We handle design, engineering, QA, deployment, and post-launch support.",
  },
  {
    question: "How can Tyrand help my business?",
    answer:
      "We replace manual spreadsheet work and rigid off-the-shelf tools with custom software built around how you operate. Every project starts with scoping your workflows and data before writing code.",
  },
  {
    question: "What industries does Tyrand work with?",
    answer:
      "We've shipped products across e-commerce, hospitality, SaaS, AI, biotech, and industrial manufacturing. We adapt data models, access rules, and interfaces to fit each industry.",
  },
  // Owner input needed before enabling:
  // {
  //   question: "How long does it take to complete a project with Tyrand?",
  //   answer: "...",
  // },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. We stick around for bug fixes, security patches, dependency updates, and new features as your product grows.",
  },
  {
    question: "Can you work with our existing codebase or design system?",
    answer:
      "Yes. We plug directly into your existing React or Next.js codebase, component library, APIs, and CI/CD setup instead of forcing a rewrite.",
  },
  {
    question: "How involved will I be during development?",
    answer:
      "You review scope docs, Figma prototypes, and working builds at every step across discovery, design, engineering, QA, and launch.",
  },
  {
    question: "Can you maintain or upgrade an existing website or app?",
    answer:
      "Yes. We fix bugs, upgrade outdated dependencies, improve page speed and accessibility, and ship new features on live web and mobile apps.",
  },
];
