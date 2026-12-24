export type BlogCategory = "AI" | "Development" | "Marketing" | "Shopify" | "Shopify Design" | "Shopify Development" | "Shopify Migration" | "Shopify Support";
export interface BlogEntry {
  category: BlogCategory;
  title: string;
  description?: string;
  slug: string;
  minToRead: number;
  route?: string;
  animationRef?: string;
  seoTitle?: string;
  seoDescription?: string;
  contentReference?: string;
  dateModified?: string;
}

export function isBlogEntry(value: unknown): value is BlogEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.category === "string" && ["AI", "Development", "Marketing", "Shopify", "Shopify Design", "Shopify Development", "Shopify Migration", "Shopify Support"].includes(entry.category)
    && typeof entry.title === "string"
    && typeof entry.slug === "string" && typeof entry.minToRead === "number";
}
