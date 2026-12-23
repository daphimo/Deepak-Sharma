export type BlogCategory = "Migration" | "Development" | "Design" | "Support";
export interface BlogEntry { category: BlogCategory; title: string; description?: string; slug: string; minToRead: number; }

export function isBlogEntry(value: unknown): value is BlogEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.category === "string" && ["Migration", "Development", "Design", "Support"].includes(entry.category)
    && typeof entry.title === "string"
    && typeof entry.slug === "string" && typeof entry.minToRead === "number";
}
