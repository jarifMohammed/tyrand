import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Mohammed Jarif — Full-Stack Software Engineer";

export default function Image() {
  return renderOgImage({
    eyebrow: "Mohammed Jarif",
    title: "Backend-Focused Full-Stack Engineer",
    subtitle: "Go · Node.js · TypeScript · Next.js · PostgreSQL · Redis · AWS",
  });
}
