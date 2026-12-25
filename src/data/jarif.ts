export interface JarifExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  stack: string[];
  highlights: string[];
}

export interface JarifProject {
  id: string;
  name: string;
  githubUrl: string;
  stack: string[];
  metric: string;
  highlights: string[];
}

export interface JarifSkillGroup {
  category: string;
  items: string[];
}

export const jarifProfile = {
  name: "Mohammed Jarif",
  role: "Backend-Focused Full-Stack Software Engineer",
  location: "Dhaka, Bangladesh",
  availability: "Open to Remote & Relocation · Available for Cross-Time-Zone Collaboration",
  phone: "+8801887993156",
  email: "mohammedjarif10@gmail.com",
  linkedin: "https://linkedin.com/in/mohammed-jarif",
  github: "https://github.com/jarifMohammed",
  summary:
    "Backend-focused Full Stack Software Engineer with 2+ years of experience building production platforms and client systems using Go, Node.js, TypeScript, and Next.js. Owned backend architecture end to end from API design and event-driven systems to AWS deployment and monitoring for a platform serving 400+ vendors, 12K+ customers, and $500,000+ in annual transactions.",
  metrics: [
    { value: "2+ Years", label: "Production Engineering" },
    { value: "$500K+", label: "Annual Transactions" },
    { value: "400+ / 12K+", label: "Vendors & Customers" },
    { value: "10K+ req/sec", label: "Load-Tested Systems" },
  ],
};

export const jarifExperiences: JarifExperience[] = [
  {
    id: "01",
    role: "Software Engineer (Full Stack)",
    company: "Scaleup Ads Agency",
    period: "Jan 2024 – Present",
    location: "Remote",
    summary:
      "Owned end-to-end backend architecture, asynchronous event pipelines, idempotent payments, Next.js frontend workflows, and AWS production observability.",
    stack: [
      "Go",
      "Next.js",
      "TypeScript",
      "RabbitMQ",
      "Redis",
      "PostgreSQL",
      "GitHub Actions",
      "AWS",
      "Datadog",
    ],
    highlights: [
      "Architected and built the backend from scratch in Go for a multi-vendor platform processing $500,000+ in annual transactions, using RabbitMQ and Redis for asynchronous event processing.",
      "Engineered the payment and payout system for commissions across 400+ vendors with end-to-end idempotency across API endpoints and webhook handlers, preventing duplicate transactions under retries and concurrent requests.",
      "Built an automated KYC onboarding pipeline for 400+ vendors and 12K+ customers to meet regulatory requirements, reducing manual verification effort by 95%.",
      "Implemented the Transactional Outbox Pattern to guarantee event delivery across service failures, cutting incident recovery time by 80% and sustaining 4,000+ concurrent connections for live notifications at 120–180ms average latency with zero message loss.",
      "Built and maintained vendor- and customer-facing features on the Next.js and TypeScript frontend, integrating backend APIs for KYC onboarding, availability, and payout workflows.",
      "Established CI/CD pipelines with GitHub Actions to deploy to AWS and integrated Datadog production monitoring, reducing deployment times by 75% and accelerating incident detection by 70%.",
    ],
  },
];

export const jarifProjects: JarifProject[] = [
  {
    id: "01",
    name: "Event Processing System",
    githubUrl: "https://github.com/jarifMohammed/event-processing-system",
    stack: ["Go", "Kafka", "PostgreSQL", "Docker Compose"],
    metric: "10K+ events/sec sustained",
    highlights: [
      "Engineered a Kafka-backed worker pool in Go with partition-aware consumers, sustaining 10K+ events/sec under load testing.",
      "Implemented exponential backoff retries with PostgreSQL persistence for at-least-once delivery and structured JSON logging via Docker Compose.",
    ],
  },
  {
    id: "02",
    name: "FlashCart",
    githubUrl: "https://github.com/jarifMohammed/flash-cart",
    stack: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Redis", "Docker"],
    metric: "10K+ concurrent reqs · -65% DB read load",
    highlights: [
      "Engineered Redis atomic operations for real-time flash-sale inventory reservations, preventing overselling under 10K+ concurrent requests with zero race conditions.",
      "Built live stock tracking with Redis Sorted Sets (cutting MongoDB read load by 65%) alongside JWT-based RBAC and Docker Compose.",
    ],
  },
  {
    id: "03",
    name: "URL Shortener Service",
    githubUrl: "https://github.com/jarifMohammed/url-shortner-with-go",
    stack: ["Go", "PostgreSQL", "Redis", "Docker"],
    metric: "10K+ redirects/sec · 80%+ cache hits",
    highlights: [
      "Built a concurrent URL shortener using custom Base62 encoding, goroutines, and PostgreSQL pooling, sustaining 10K+ redirects/sec under load testing.",
      "Layered Redis caching and rate limiting with DB-failure fallback, serving 80%+ of reads from cache and cutting latency by 60–80ms at 5K+ req/sec.",
    ],
  },
];

export const jarifSkills: JarifSkillGroup[] = [
  {
    category: "Languages",
    items: ["Go (Golang)", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs", "WebSockets", "RabbitMQ", "Kafka", "JWT"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Redux"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "DevOps & Tooling",
    items: [
      "Docker",
      "GitHub Actions",
      "AWS",
      "Nginx",
      "Datadog",
      "Grafana",
      "Prometheus",
      "SonarQube",
      "Postman",
      "Linux",
    ],
  },
  {
    category: "Testing",
    items: ["Go Testing", "Jest", "Mocha", "Unit & Integration Testing"],
  },
];

export const jarifEducation = {
  institution: "United International University",
  location: "Dhaka, Bangladesh",
  degree: "Bachelor of Science in Computer Science and Engineering",
  period: "2022 – 2026",
  cgpa: "3.85 / 4.00",
};
