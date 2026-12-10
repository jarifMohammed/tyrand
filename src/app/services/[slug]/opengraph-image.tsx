import { renderOgImage } from "@/lib/og";
import { getServiceBySlug } from "@/data/services";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Service";

export default function Image({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  return renderOgImage({
    eyebrow: "Tyrand Service",
    title: service?.h1 ?? "Custom Software Engineering",
    subtitle: service?.metaDescription ?? "Built in Helsinki by Tyrand.",
  });
}
