import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Software Development Services";

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "Software Development Services: AI, Web & Mobile",
    subtitle: "AI agents, workflow automation, CRM, POS, SaaS and DevOps.",
  });
}
