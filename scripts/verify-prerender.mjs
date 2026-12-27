import { readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const site = "https://www.codenirmata.com";
const blogs = JSON.parse(await readFile(join(root, "src/data/blogs.json"), "utf8"));
const topics = JSON.parse(await readFile(join(root, "src/data/blog-topics.json"), "utf8"));
const vercel = JSON.parse(await readFile(join(root, "vercel.json"), "utf8"));
const sitemapText = await readFile(join(dist, "sitemap.xml"), "utf8");
const sitemap = new JSDOM(sitemapText, { contentType: "text/xml" }).window.document;
const urls = [...sitemap.querySelectorAll("url > loc")].map((node) => node.textContent);
const urlSet = new Set(urls);
if (urls.length !== urlSet.size) throw new Error("Sitemap contains duplicate URLs.");
if (urls.some((url) => !url.startsWith(`${site}/`) && url !== `${site}/`)) throw new Error("Sitemap contains a noncanonical origin.");
const rewriteSources = new Set((vercel.rewrites ?? []).map((rewrite) => rewrite.source));
for (const source of ["/blogs", "/blogs/:slug", "/all-blogs", "/all-blogs/page/:page", "/about", "/services/:slug", "/projects/:slug"]) {
  if (!rewriteSources.has(source)) throw new Error(`Vercel is missing the prerender rewrite for ${source}.`);
}
if (!(vercel.redirects ?? []).some((redirect) => redirect.source === "/all-blogs" && redirect.destination.startsWith("/all-blogs/page/2"))) throw new Error("The old page-two archive URL must redirect to its stable page route.");
if (!urlSet.has(`${site}/all-blogs/page/2`) || urlSet.has(`${site}/all-blogs?page=2`)) throw new Error("The sitemap must use the stable page-two archive URL.");

for (const blog of blogs) {
  const file = join(dist, "blogs", blog.slug, "index.html");
  const bytes = await readFile(file);
  new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const document = new JSDOM(bytes.toString("utf8")).window.document;
  const entry = topics.articles[blog.slug];
  const canonical = [...document.querySelectorAll('link[rel="canonical"]')];
  const topicSection = document.querySelector("section[aria-labelledby^='article-topics-']");
  const topicHeading = topicSection?.querySelector("h2");
  const list = topicSection?.querySelector("ul[aria-labelledby]");
  if (!entry || !urlSet.has(`${site}${blog.route}`)) throw new Error(`Missing sitemap or topic mapping for ${blog.slug}.`);
  if (canonical.length !== 1 || canonical[0].href !== `${site}${blog.route}`) throw new Error(`Invalid canonical for ${blog.slug}.`);
  if (!document.querySelector("main") || document.querySelectorAll("h1").length !== 1) throw new Error(`Missing article landmark or unique H1 for ${blog.slug}.`);
  if (topicHeading?.textContent?.trim() !== "Topics covered in this article") throw new Error(`Visible topic section is missing for ${blog.slug}.`);
  if ((list?.querySelectorAll("li").length ?? 0) !== entry.topics.length) throw new Error(`Topic list did not render all candidates for ${blog.slug}.`);
  if (!document.querySelector('nav[aria-label="Related reading, services, and author"]')) throw new Error(`Related navigation is missing for ${blog.slug}.`);
  if (bytes.byteLength < 15000) throw new Error(`Article initial HTML appears incomplete for ${blog.slug}.`);
  const text = document.body.textContent ?? "";
  if (/Ã¢|Ã‚|â€™|â€”|Â·/.test(text)) throw new Error(`Mojibake detected in rendered article ${blog.slug}.`);
}
if (new Set(blogs.map((blog) => blog.seoTitle || blog.title)).size !== blogs.length) throw new Error("Article titles are not unique.");

const serviceUrls = Object.values(topics.articles).map((entry) => `${site}${entry.servicePath}`);
if (!urlSet.has(`${site}/about`)) throw new Error("About page is missing from the sitemap.");
const aboutDocument = new JSDOM(await readFile(join(dist, "about/index.html"), "utf8")).window.document;
if (!aboutDocument.querySelector("main h1") || aboutDocument.querySelectorAll('link[rel="canonical"]').length !== 1) throw new Error("About page initial HTML is incomplete.");
const archivePageTwo = new JSDOM(await readFile(join(dist, "all-blogs/page/2/index.html"), "utf8"), { url: `${site}/all-blogs/page/2` }).window.document;
if (archivePageTwo.querySelector('link[rel="canonical"]')?.href !== `${site}/all-blogs/page/2` || archivePageTwo.querySelectorAll("article").length < 1) throw new Error("Page-two archive HTML is incomplete or canonicalized incorrectly.");
for (const url of new Set(serviceUrls)) {
  if (!urlSet.has(url)) throw new Error(`Service route missing from sitemap: ${url}`);
  const path = new URL(url).pathname;
  const document = new JSDOM(await readFile(join(dist, path.slice(1), "index.html"), "utf8")).window.document;
  if (!document.querySelector("main h1") || document.querySelectorAll('link[rel="canonical"]').length !== 1) throw new Error(`Service initial HTML is incomplete: ${path}`);
  if (document.querySelector('meta[name="robots"]')?.content.includes("noindex")) throw new Error(`Service route unexpectedly noindexed: ${path}`);
}

const snapshot = JSON.parse(await readFile(join(dist, "project-snapshot.json"), "utf8"));
const projectsHtml = new JSDOM(await readFile(join(dist, "projects/index.html"), "utf8")).window.document;
if (!projectsHtml.querySelector("main") || projectsHtml.querySelectorAll('a[href^="/projects/"]').length < snapshot.length) throw new Error("Project archive initial HTML is missing project links.");
await access(join(dist, "404.html"));
const robots = await readFile(join(dist, "robots.txt"), "utf8");
if (!robots.includes(`${site}/sitemap.xml`)) throw new Error("Robots file does not point to the generated sitemap.");
console.log(`[seo] Verified ${blogs.length} initial article documents, ${new Set(serviceUrls).size} service pages, ${snapshot.length} project records and ${urls.length} unique sitemap URLs.`);
