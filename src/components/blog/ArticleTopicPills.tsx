import { Link } from "react-router-dom";
import blogsData from "../../data/blogs.json";
import blogTopicsData from "../../data/blog-topics.json";
import { services } from "../../data/services";
import { projectLabels } from "../../data/project-labels";

type TopicDocument = {
  schemaVersion: number;
  articles: Record<string, { topics: string[]; relatedArticleSlugs: string[]; servicePath: string }>;
};

const topicDocument = blogTopicsData as TopicDocument;
const articleSlugs = new Set(Object.keys(topicDocument.articles));

if (topicDocument.schemaVersion !== 1 || articleSlugs.size !== 25) {
  throw new Error("Blog topic data must contain the 25 version 1 article mappings.");
}

for (const [slug, entry] of Object.entries(topicDocument.articles)) {
  if (entry.topics.length !== 20 || entry.topics.some((topic) => !topic.trim()) || new Set(entry.topics).size !== 20) {
    throw new Error(`Blog topic data for ${slug} must contain 20 unique, nonempty labels.`);
  }
  if (entry.relatedArticleSlugs.some((relatedSlug) => !articleSlugs.has(relatedSlug))) {
    throw new Error(`Blog topic data for ${slug} refers to an unknown related article.`);
  }
}

export function ArticleTopicPills({ slug }: { slug: string }) {
  const entry = topicDocument.articles[slug];
  if (!entry) return null;
  const relatedArticles = entry.relatedArticleSlugs
    .map((relatedSlug) => blogsData.find((blog) => blog.slug === relatedSlug))
    .filter((blog) => blog !== undefined);
  const relatedService = services.find((service) => `/services/${service.slug}` === entry.servicePath);
  const headingId = `article-topics-${slug}`;

  return (
    <section aria-labelledby={headingId} className="mx-auto my-[clamp(2rem,5vw,4rem)] w-[min(var(--max),calc(100%_-_56px))] border-t border-white/10 pt-7 max-[760px]:w-[calc(100%_-_32px)]">
      <h2 className="mb-4 text-[clamp(1.375rem,2.4vw,1.875rem)] font-semibold leading-tight tracking-[-0.035em] text-white" id={headingId}>Topics covered in this article</h2>
      <ul aria-labelledby={headingId} className="flex list-none flex-wrap items-center gap-2 p-0" role="list">
        {entry.topics.map((topic) => (
          <li className="min-w-0 max-w-full" key={topic}>
            <span className="inline-flex min-h-8 max-w-full items-center rounded-full border border-white/20 bg-white/[0.035] px-3 py-1.5 text-[0.8125rem] leading-[1.35] break-words text-[#d2d3cb]">
              {topic}
            </span>
          </li>
        ))}
      </ul>
      <nav aria-label="Related reading, services, and author" className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#c6ff3d]">
        <Link className="underline decoration-white/25 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/about">About the author</Link>
        <Link className="underline decoration-white/25 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to={entry.servicePath}>Related service</Link>
        {relatedService?.projectSlugs.map((projectSlug) => (
          <Link className="underline decoration-white/25 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" key={projectSlug} to={`/projects/${projectSlug}`}>{projectLabels[projectSlug] || projectSlug.replaceAll("-", " ")}</Link>
        ))}
        {relatedArticles.map((blog) => (
          <Link className="underline decoration-white/25 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" key={blog.slug} to={blog.route}>{blog.title.replace(/\.$/, "")}</Link>
        ))}
      </nav>
    </section>
  );
}

