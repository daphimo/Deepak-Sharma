import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import blogs from "../src/data/blogs.json";
import topicDocument from "../src/data/blog-topics.json";
import { services } from "../src/data/services";
import { ArticleTopicPills } from "../src/components/blog/ArticleTopicPills";

describe("article topic taxonomy", () => {
  it("maps the exact 25 blog routes to 20 unique candidate labels and valid related destinations", () => {
    expect(topicDocument.schemaVersion).toBe(1);
    expect(Object.keys(topicDocument.articles).sort()).toEqual(blogs.map((blog) => blog.slug).sort());

    const blogSlugs = new Set(blogs.map((blog) => blog.slug));
    const servicePaths = new Set(services.map((service) => `/services/${service.slug}`));
    for (const [slug, entry] of Object.entries(topicDocument.articles)) {
      expect(entry.topics).toHaveLength(20);
      expect(new Set(entry.topics).size).toBe(20);
      expect(entry.topics.every((topic) => topic.trim().length > 0)).toBe(true);
      expect(entry.relatedArticleSlugs.every((relatedSlug) => blogSlugs.has(relatedSlug))).toBe(true);
      expect(servicePaths.has(entry.servicePath)).toBe(true);
      expect(entry.url).toBe(`https://www.codenirmata.com/blogs/${slug}`);
    }
  });

  it("renders each article topic section with a visible heading and all topic pills", () => {
    for (const [slug, entry] of Object.entries(topicDocument.articles)) {
      const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(ArticleTopicPills, { slug })));
      expect((html.match(/<li\b/g) ?? []).length).toBe(20);
      expect(html).toContain(`id="article-topics-${slug}"`);
      expect(html).toContain("Topics covered in this article");
      expect(html).toContain(`aria-labelledby="article-topics-${slug}"`);
      for (const topic of entry.topics) expect(html).toContain(topic);
      for (const relatedSlug of entry.relatedArticleSlugs) expect(html).toContain(`/blogs/${relatedSlug}`);
      expect(html).toContain(entry.servicePath);
      const service = services.find((candidate) => `/services/${candidate.slug}` === entry.servicePath);
      for (const projectSlug of service?.projectSlugs ?? []) expect(html).toContain(`/projects/${projectSlug}`);
    }
  });
});
