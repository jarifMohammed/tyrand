import { renderOgImage } from "@/lib/og";
import { getCaseStudyBySlug } from "@/data/caseStudies";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tyrand Case Study";

export default function Image({ params }: { params: { slug: string } }) {
  const study = getCaseStudyBySlug(params.slug);
  return renderOgImage({
    eyebrow: study ? `Case Study · ${study.clientName}` : "Case Study",
    title: study?.metaTitle ?? "Client Case Study",
    subtitle: study?.problemSolved ?? "Custom software engineering by Tyrand.",
  });
}
