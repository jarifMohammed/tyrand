import { site } from "@/data/site";
import { servicePages } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { pricingTiers } from "@/data/pricing";
import { getPublishedGuides } from "@/lib/guides";

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const publishedGuides = getPublishedGuides();

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Services",
    `- [Services overview](${site.url}/services): design, mobile, AI and agents, full-stack engineering, QA, DevOps, maintenance`,
    ...servicePages.map(
      (s) => `- [${s.h1}](${site.url}/services/${s.slug}): ${s.metaDescription}`
    ),
    "",
    "## Case studies",
    ...caseStudies.map(
      (c) => `- [${c.clientName}](${site.url}/case-studies/${c.slug}): ${c.tagline}`
    ),
    "",
    "## Company",
    `- [Portfolio](${site.url}/portfolio)`,
    `- [About](${site.url}/about)`,
    `- [Process](${site.url}/process)`,
    `- [Industries](${site.url}/industries/fintech): FinTech, HealthTech, SaaS, e-commerce, AI, logistics`,
    `- [Contact](${site.url}/contact)`,
  ];

  if (pricingTiers.length > 0) {
    lines.push(`- [Pricing](${site.url}/pricing)`);
  }

  if (publishedGuides.length > 0) {
    lines.push("", "## Guides");
    for (const g of publishedGuides) {
      lines.push(`- [${g.title}](${site.url}/guides/${g.slug}): ${g.description}`);
    }
  }

  return `${lines.join("\n")}\n`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
