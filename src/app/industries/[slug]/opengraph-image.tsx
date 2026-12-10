import { renderOgImage } from "@/lib/og";
import { getIndustryBySlug } from "@/data/industries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Industry Software Development";

export default function Image({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug);
  return renderOgImage({
    eyebrow: "Industry Practice",
    title: industry?.h1 ?? "Industry Software Development",
    subtitle: industry?.metaDescription ?? "Custom software built for complex industries.",
  });
}
