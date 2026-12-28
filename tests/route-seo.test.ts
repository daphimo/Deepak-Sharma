import { describe, expect, it } from "vitest";
import blogs from "../src/data/blogs.json";
import topicDocument from "../src/data/blog-topics.json";
import { services } from "../src/data/services";
import { resolveRouteSeo } from "../src/lib/route-seo";

const graphNodes = (value: { structuredData?: Record<string, unknown> }) => {
  const schema = value.structuredData;
  return Array.isArray(schema?.["@graph"]) ? schema["@graph"] as Array<Record<string, unknown>> : [];
};

describe("shared route SEO resolver", () => {
  it("resolves canonical article metadata and consistent BlogPosting identity for all articles", () => {
    for (const blog of blogs) {
      const page = resolveRouteSeo(blog.route);
      const canonical = `https://www.codenirmata.com${blog.route}`;
      const posting = graphNodes(page).find((node) => node["@type"] === "BlogPosting");
      expect(page.title).toBe(blog.seoTitle || blog.title);
      expect(page.description).toBe(blog.seoDescription || blog.description);
      expect(page.path).toBe(blog.route);
      expect(posting).toMatchObject({
        "@id": `${canonical}#article`,
        url: canonical,
        mainEntityOfPage: { "@id": canonical },
        author: { "@id": "https://www.codenirmata.com/#person", name: "Deepak Sharma", url: "https://www.codenirmata.com/about" },
        publisher: { "@id": "https://www.codenirmata.com/#organization", name: "CodeNirmata", url: "https://www.codenirmata.com" },
      });
      if (blog.dateModified) expect(posting?.dateModified).toBe(blog.dateModified);
      if (blog.datePublished) expect(posting?.datePublished).toBe(blog.datePublished);
      if (blog.representativeImage) expect(posting?.image).toBe(blog.representativeImage);
    }
  });

  it("builds project metadata from documented portfolio work, not client SEO fields", () => {
    const page = resolveRouteSeo("/projects/eywa-beauty", {
      title: "Client homepage title",
      description: "Client website marketing text",
      path: "/projects/eywa-beauty",
    }, {
      slug: "eywa-beauty",
      name: "Eywa Beauty",
      category: "Cosmetic",
      solutions: "Built custom Shopify product page layouts with metafields.",
      date: "2025-02-12",
      updated_at: "2026-01-13T19:58:31.880Z",
      desktop_image: "https://example.test/eywa.webp",
    });
    const caseStudy = graphNodes(page).find((node) => node["@type"] === "CreativeWork");
    expect(page.title).toContain("Development Case Study by Deepak Sharma, CodeNirmata");
    expect(page.description).toContain("custom Shopify product page layouts");
    expect(page.description).not.toContain("Client website marketing text");
    expect(caseStudy?.image).toBe("https://example.test/eywa.webp");
    expect(caseStudy?.mainEntityOfPage).toEqual({ "@id": "https://www.codenirmata.com/projects/eywa-beauty" });
  });

  it("resolves distinct canonical metadata and structured data for both developer resources", () => {
    const liquid = resolveRouteSeo("/resources/shopify-liquid-sections");
    const redirects = resolveRouteSeo("/resources/shopify-redirect-validator");
    expect(liquid.title).toBe("Free Shopify Liquid Sections | CodeNirmata");
    expect(liquid.path).toBe("/resources/shopify-liquid-sections");
    expect(graphNodes(liquid).some((node) => node["@type"] === "WebPage" && node.author?.["@id"] === "https://www.codenirmata.com/#person")).toBe(true);
    expect(redirects.title).toBe("Free Shopify Redirect Validator & Migration CSV Tool | CodeNirmata");
    expect(redirects.path).toBe("/resources/shopify-redirect-validator");
    expect(graphNodes(redirects).some((node) => node["@type"] === "WebPage" && node.author?.["@id"] === "https://www.codenirmata.com/#person")).toBe(true);
  });

  it("resolves the wishlist guide canonical and Article breadcrumbs", () => {
    const path = "/resources/guides/how-to-add-wishlist-in-shopify-for-free";
    const guide = resolveRouteSeo(path);
    expect(guide.path).toBe(path);
    expect(guide.title).toBe("How to Add a Free Wishlist to Shopify | CodeNirmata");
    expect(graphNodes(guide).some((node) => node["@type"] === "Article" && node.url === `https://www.codenirmata.com${path}`)).toBe(true);
    expect(graphNodes(guide).some((node) => node["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("resolves the wishlist app resource canonical and Article breadcrumbs", () => {
    const path = "/resources/free-code/wishlist-app";
    const resource = resolveRouteSeo(path);
    expect(resource.path).toBe(path);
    expect(resource.title).toBe("Wishlist App | CodeNirmata");
    expect(graphNodes(resource).some((node) => node["@type"] === "Article" && node.url === `https://www.codenirmata.com${path}`)).toBe(true);
    expect(graphNodes(resource).some((node) => node["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("resolves canonical metadata and breadcrumbs for the Resources hub and categories", () => {
    for (const path of ["/resources", "/resources/free-code", "/resources/guides", "/resources/tools", "/resources/instructions"]) {
      const page = resolveRouteSeo(path);
      expect(page.path).toBe(path);
      expect(page.title).toContain("Developer Resources");
      expect(graphNodes(page).some((node) => node["@type"] === "BreadcrumbList")).toBe(true);
    }
  });

  it("keeps service projects and article links within the verified topic taxonomy", () => {
    const articleSlugs = new Set(blogs.map((blog) => blog.slug));
    for (const service of services) {
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.technicalFocus.length).toBeGreaterThan(0);
      expect(service.faqs.length).toBeGreaterThanOrEqual(2);
      expect(service.projectSlugs.length).toBeGreaterThan(0);
      for (const slug of service.projectSlugs) expect(service.projectNotes[slug]?.trim()).toBeTruthy();
      const expectedArticles = Object.entries(topicDocument.articles)
        .filter(([, entry]) => entry.servicePath === `/services/${service.slug}`)
        .map(([slug]) => slug);
      expect(expectedArticles.length).toBeGreaterThan(0);
      expectedArticles.forEach((slug) => expect(articleSlugs.has(slug)).toBe(true));
    }
  });
});
