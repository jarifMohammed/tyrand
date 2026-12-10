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
      "Tyrand designs and builds custom software: AI agents and automation, CRM and POS systems, SaaS platforms, and web and mobile apps. We cover the full cycle, from discovery and UX design to engineering, QA, cloud deployment and ongoing support.",
  },
  {
    question: "How can Tyrand help my business?",
    answer:
      "We replace manual workflows and off-the-shelf software limits with custom web apps, AI agents, CRM tools and automated pipelines tailored to your operations. Every project starts with stakeholder discovery and technical feasibility planning before engineering begins.",
  },
  {
    question: "What industries does Tyrand work with?",
    answer:
      "We build software for FinTech, HealthTech and biotech, SaaS platforms, e-commerce marketplaces, AI products, and logistics and manufacturing companies. Our team adapts data pipelines, user flows and access controls to each sector's operational requirements.",
  },
  // Owner input needed before enabling:
  // {
  //   question: "How long does it take to complete a project with Tyrand?",
  //   answer: "...",
  // },
  {
    question: "Do you offer ongoing support and maintenance after launch?",
    answer:
      "Yes. Our Maintenance and Support team provides post-launch bug fixes, patch management, security updates, dependency upgrades, performance optimization and iterative feature enhancements so your product stays reliable as usage grows.",
  },
  {
    question: "Can you work with existing design or development frameworks?",
    answer:
      "Yes. Our engineers and designers integrate directly with your existing design systems, component libraries, APIs, cloud infrastructure and CI/CD pipelines so you do not have to rebuild working tools from scratch.",
  },
  {
    question: "How involved will I be in the project development process?",
    answer:
      "You stay involved across all five phases—discovery, UX/UI design, engineering, QA and delivery. We share scope documents, Figma prototypes, progress demos and milestone reviews before moving each stage forward.",
  },
  {
    question: "Can you help with website or app maintenance and updates?",
    answer:
      "Yes. Beyond initial launches, we handle ongoing framework upgrades, accessibility fixes, analytics reporting dashboards, bug triage and performance tuning for existing web and mobile applications.",
  },
];
