import fs from "node:fs";
import path from "node:path";

export interface Guide {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  draft: boolean;
  relatedCaseStudy: string;
  relatedService?: string;
  targetQuery: string;
  body: string;
}

const guidesDir = path.join(process.cwd(), "content", "guides");

function parseFrontmatter(raw: string): { data: Record<string, string | boolean>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: raw };
  }

  const data: Record<string, string | boolean> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const rawVal = line.slice(idx + 1).trim();
    if (rawVal === "true") data[key] = true;
    else if (rawVal === "false") data[key] = false;
    else data[key] = rawVal.replace(/^["']|["']$/g, "");
  }

  return { data, body: match[2].trim() };
}

export function getAllGuides(): Guide[] {
  if (!fs.existsSync(guidesDir)) return [];

  const files = fs.readdirSync(guidesDir).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.(md|mdx)$/, "");
      const raw = fs.readFileSync(path.join(guidesDir, file), "utf8");
      const { data, body } = parseFrontmatter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        author: String(data.author ?? "Tyrand Engineering"),
        publishedAt: String(data.publishedAt ?? "2026-12-11"),
        updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
        draft: data.draft !== false,
        relatedCaseStudy: String(data.relatedCaseStudy ?? ""),
        relatedService: data.relatedService ? String(data.relatedService) : undefined,
        targetQuery: String(data.targetQuery ?? ""),
        body,
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedGuides(): Guide[] {
  return getAllGuides().filter((g) => !g.draft);
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return getPublishedGuides().find((g) => g.slug === slug);
}
