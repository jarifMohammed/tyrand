// Owner-supplied verified statistics only. Leave empty until real figures are confirmed.
export interface SiteStat {
  label: string;
  value: string;
}

export const siteStats: SiteStat[] = [
  // { label: "Products Shipped", value: "..." },
  // { label: "Uptime SLA", value: "..." },
  // { label: "Client Satisfaction", value: "..." },
  // { label: "Avg. Response Time", value: "..." },
];

// Optional owner-confirmed count for the homepage client strip heading (e.g. "25+").
// Leave null until confirmed by the owner.
export const trustedCompaniesCount: string | null = null;
