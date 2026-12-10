import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Case Studies";

export default function Image() {
  return renderOgImage({
    eyebrow: "Case Studies",
    title: "8 Shipped Client Case Studies",
    subtitle: "Architecture breakdowns, operational problems solved and stacks.",
  });
}
