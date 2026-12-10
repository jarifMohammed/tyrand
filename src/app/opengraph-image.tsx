import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand: AI automation and custom software development";

export default function Image() {
  return renderOgImage({
    eyebrow: "Tyrand",
    title: "AI Automation & Custom Software Development",
    subtitle: "Built in Helsinki for startups and enterprises worldwide.",
  });
}
