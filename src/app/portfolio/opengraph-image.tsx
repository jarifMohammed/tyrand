import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Portfolio";

export default function Image() {
  return renderOgImage({
    eyebrow: "Portfolio",
    title: "Software Projects We Have Shipped",
    subtitle: "Marketplaces, booking platforms, AI tools and B2B catalogues.",
  });
}
