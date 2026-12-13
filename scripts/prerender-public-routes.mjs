import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://www.codenirmata.com";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "dist");
const PROFILE_IMAGE = `${SITE_URL}/files/my_profile.png`;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

const esc = (value = "") => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e").replaceAll("&", "\\u0026");
const strip = (value = "") => {
  const source = String(value).trim();
  try {
    const parsed = JSON.parse(source.slice(source.indexOf("["), source.lastIndexOf("]") + 1));
    if (Array.isArray(parsed)) return parsed.map((block) => (block.children ?? []).map((child) => child.text ?? "").join("")).filter(Boolean).join(" ");
  } catch { /* Legacy HTML content is handled below. */ }
  return source.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
};
const truncate = (value, limit = 280) => value.length > limit ? `${value.slice(0, limit - 1).trimEnd()}…` : value;

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")}"[^>]*>`, "i");
  const tag = `<meta ${attr}="${esc(key)}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}
function setLink(html, rel, href) {
  const re = new RegExp(`<link\\s+rel="${rel}"[^>]*>`, "i");
  const tag = `<link rel="${rel}" href="${esc(href)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}
function metadata(template, { title, description, path, image = PROFILE_IMAGE, socialTitle = title, socialDescription = description, socialImage = image, type = "website", schema, robots = "index, follow" }) {
  const url = new URL(path, SITE_URL).href;
  let result = template.replace(/<title>[^<]*<\/title>/i, `<title>${esc(title)}</title>`);
  result = setMeta(result, "name", "title", title);
  result = setMeta(result, "name", "description", description);
  result = setMeta(result, "name", "robots", robots);
  result = setMeta(result, "property", "og:type", type);
  result = setMeta(result, "property", "og:title", socialTitle || title);
  result = setMeta(result, "property", "og:description", socialDescription || description);
  result = setMeta(result, "property", "og:url", url);
  result = setMeta(result, "property", "og:image", safeImage(socialImage) || image);
  result = setMeta(result, "property", "og:image:alt", "Deepak Sharma, Shopify and web developer");
  result = setMeta(result, "name", "twitter:title", socialTitle || title);
  result = setMeta(result, "name", "twitter:description", socialDescription || description);
  result = setMeta(result, "name", "twitter:url", url);
  result = setMeta(result, "name", "twitter:image", safeImage(socialImage) || image);
  result = setLink(result, "canonical", url);
  if (schema) result = result.replace("</head>", `  <script type="application/ld+json">${json(schema)}</script>\n  </head>`);
  return result;
}
function withBody(template, body) {
  return template.replace('<div id="root"></div>', `<div id="root"><div data-prerender-snapshot>${body}</div></div>`);
}
function pageFile(path) { return join(DIST, ...path.split("/").filter(Boolean), "index.html"); }
function paragraph(text) { return text ? `<p>${esc(text)}</p>` : ""; }
function safeImage(value) {
  try { const url = new URL(value, SITE_URL); return ["https:", "http:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}

async function loadEnv() {
  let source = "";
  for (const name of [".env.production", ".env"]) {
    try { source += `\n${await readFile(join(ROOT, name), "utf8")}`; } catch { /* CI variables may be used instead. */ }
  }
  const get = (key) => process.env[key] || source.match(new RegExp(`^${key}=(.*)$`, "m"))?.[1]?.trim().replace(/^['"]|['"]$/g, "") || "";
  return { url: get("VITE_SUPABASE_URL").replace(/\/$/, ""), key: get("VITE_SUPABASE_ANON_KEY") };
}
async function selectRows(url, key, table, query) {
  if (!url || !key) throw new Error("Supabase build credentials are required to produce a complete published sitemap and prerendered pages.");
  const response = await fetch(`${url}/rest/v1/${table}?${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Supabase ${table} query failed with HTTP ${response.status}`);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error(`Supabase ${table} query did not return a row list`);
  return rows;
}

const template = await readFile(join(DIST, "index.html"), "utf8");
const { url, key } = await loadEnv();
const [projects, blogs] = await Promise.all([
  selectRows(url, key, "project", "select=*&order=created_at.desc&limit=1000"),
  selectRows(url, key, "blog", "select=*&is_published=eq.true&order=date.desc&limit=1000"),
]);
const sitemap = new Map();
const record = (path, lastmod) => sitemap.set(path, lastmod ? String(lastmod).slice(0, 10) : null);
const output = async (path, html) => { const file = pageFile(path); await mkdir(dirname(file), { recursive: true }); await writeFile(file, html); };
const homeTitle = "Deepak Sharma, Shopify Developer";
const homeDescription = "Shopify theme development, headless storefronts, and frontend engineering by Deepak Sharma. Six years of client project experience.";
const homeBody = `<main><section><h1>Deepak Sharma, Shopify Developer</h1><p>Shopify theme and headless development, from first build through launch.</p><p>I build themes and headless storefronts for ecommerce, with work across storefront architecture, custom interactions, and frontend engineering.</p><nav><a href="/projects">View projects</a> <a href="/contact">Get a free website audit</a></nav><img src="/files/my_profile.png" alt="Deepak Sharma, Shopify and web developer" width="320" /></section></main>`;
await output("", withBody(metadata(template, { title: homeTitle, description: homeDescription, path: "/" }), homeBody));
record("/");

const projectRows = projects.filter((item) => slugPattern.test(item.slug || ""));
const projectCards = projectRows.map((item) => {
  const image = safeImage(item.desktop_image || item.image || item.mobile_image);
  return `<article><h2><a href="/projects/${esc(encodeURIComponent(item.slug))}">${esc(item.name)}</a></h2>${paragraph(item.category || item.type || "Selected project")}${image ? `<a href="/projects/${esc(encodeURIComponent(item.slug))}"><img src="${esc(image)}" alt="${esc(item.name)} project preview" loading="lazy" /></a>` : ""}</article>`;
}).join("");
const listingDescription = "Explore selected Shopify and web development case studies by Deepak Sharma, including project context, implementation details, and visual work.";
await output("projects", withBody(metadata(template, { title: "Shopify & Web Development Projects | Deepak Sharma", description: listingDescription, path: "/projects" }), `<main><h1>Shopify and web development projects</h1><p>${esc(listingDescription)}</p><section>${projectCards || "<p>Selected projects will appear here.</p>"}</section></main>`));
record("/projects");

const contactDescription = "Request a free website audit from Deepak Sharma for Shopify, headless commerce, and frontend projects.";
await output("contact", withBody(metadata(template, { title: "Get a Free Website Audit | Deepak Sharma", description: contactDescription, path: "/contact" }), `<main><h1>Let’s find what’s holding your website back.</h1><p>Share your website and what you’d like to improve. Request a free audit for Shopify, headless commerce, or frontend projects.</p><p><a href="mailto:deepakrajeshsharma987654321@gmail.com">Email Deepak Sharma</a></p><p><a href="https://www.linkedin.com/in/deepak-sharma-97954a211/">Connect on LinkedIn</a></p><p><a href="/projects">Review selected projects</a></p></main>`));
record("/contact");

for (const project of projectRows) {
  const path = `/projects/${project.slug}`;
  const name = project.name || project.slug;
  const type = [project.type, project.category, project.subcategory].filter(Boolean).join(" · ") || "Web development";
  const detail = strip(project.solutions || project.problems || project.results || "");
  const description = truncate(project.seo_description || `${name} is a ${type.toLowerCase()} case study by Deepak Sharma. ${detail || `Explore the project work, implementation, and visual details for ${name}.`}`);
  const title = project.seo_title || `${name} | ${type} Case Study by Deepak Sharma`;
  const image = safeImage(project.desktop_image || project.image || project.mobile_image) || PROFILE_IMAGE;
  const schema = { "@context": "https://schema.org", "@type": "CreativeWork", name, url: new URL(path, SITE_URL).href, description, image, author: { "@type": "Person", name: "Deepak Sharma", url: SITE_URL } };
  const body = `<main><article><p><a href="/projects">All projects</a></p><p>${esc(type)}</p><h1>${esc(name)}</h1>${paragraph(description)}<img src="${esc(image)}" alt="${esc(name)} project preview" /><h2>Project overview</h2>${paragraph(strip(project.problems) || `${name} is a portfolio case study by Deepak Sharma.`)}<h2>Implementation</h2>${paragraph(strip(project.solutions) || `The recorded project type is ${type}.`)}${project.results ? `<h2>Outcome</h2>${paragraph(strip(project.results))}` : ""}<dl><dt>Project type</dt><dd>${esc(type)}</dd>${project.tags?.length ? `<dt>Technologies and tags</dt><dd>${esc(project.tags.join(", "))}</dd>` : ""}</dl><p><a href="/projects">Explore more projects</a></p></article></main>`;
  await output(path, withBody(metadata(template, { title, description, path, image, socialTitle: project.social_title || title, socialDescription: project.social_description || description, socialImage: safeImage(project.social_image) || image, type: "article", schema }), body));
  record(path, project.updated_at);
}

const publishedBlogs = blogs.filter((item) => item.is_published === true && slugPattern.test(item.slug || ""));
const blogCards = publishedBlogs.map((item) => `<article>${item.image && safeImage(item.image) ? `<img src="${esc(safeImage(item.image))}" alt="${esc(item.title)}" loading="lazy" />` : ""}<p>${esc(item.category || "Article")}</p><h2><a href="/blogs/${esc(encodeURIComponent(item.slug))}">${esc(item.title)}</a></h2>${paragraph(truncate(item.seo_description || strip(item.content), 240))}</article>`).join("");
const blogsDescription = publishedBlogs.length
  ? "Articles by Deepak Sharma about Shopify development, ecommerce, and frontend engineering."
  : "There are no published articles at this time.";
await output("blogs", withBody(metadata(template, { title: "Articles | Deepak Sharma", description: blogsDescription, path: "/blogs", robots: publishedBlogs.length ? "index, follow" : "noindex, follow" }), `<main><h1>Articles</h1><p>${esc(publishedBlogs.length ? blogsDescription : "There are no published articles at this time.")}</p><section>${blogCards}</section></main>`));
if (publishedBlogs.length) record("/blogs");
for (const blog of publishedBlogs) {
  const path = `/blogs/${blog.slug}`;
  const title = blog.seo_title || `${blog.title} | Deepak Sharma`;
  const description = truncate(blog.seo_description || strip(blog.content) || `Read ${blog.title} by ${blog.author || "Deepak Sharma"}.`);
  const image = safeImage(blog.image) || PROFILE_IMAGE;
  const body = `<main><article><p><a href="/blogs">All articles</a></p><p>${esc(blog.category || "Article")}</p><h1>${esc(blog.title)}</h1>${paragraph(description)}${blog.image && safeImage(blog.image) ? `<img src="${esc(safeImage(blog.image))}" alt="${esc(blog.title)}" />` : ""}<div>${paragraph(strip(blog.content) || description)}</div><p>By ${esc(blog.author || "Deepak Sharma")}</p></article></main>`;
  const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: blog.title, description, datePublished: blog.date, ...(blog.updated_at ? { dateModified: blog.updated_at } : {}), image, author: { "@type": "Person", name: blog.author || "Deepak Sharma", url: SITE_URL }, mainEntityOfPage: new URL(path, SITE_URL).href };
  await output(path, withBody(metadata(template, { title, description, path, image, socialTitle: blog.social_title || title, socialDescription: blog.social_description || description, socialImage: safeImage(blog.social_image) || image, type: "article", schema }), body));
  record(path, blog.updated_at);
}

const notFound = metadata(template, { title: "Page Not Found | Deepak Sharma", description: "This page could not be found.", path: "/404", robots: "noindex, follow" }).replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, "");
await writeFile(join(DIST, "404.html"), withBody(notFound, "<main><h1>Page not found</h1><p>This page could not be found.</p><p><a href=\"/\">Return to the homepage</a></p></main>"));

const urlEntries = [...sitemap].map(([path, lastmod]) => `  <url><loc>${esc(new URL(path, SITE_URL).href)}</loc>${lastmod ? `<lastmod>${esc(lastmod)}</lastmod>` : ""}</url>`).join("\n");
await writeFile(join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`);
console.log(`[seo] Prerendered homepage, projects, contact, ${projectRows.length} project pages, blogs, ${publishedBlogs.length} published articles; sitemap has ${sitemap.size} URLs.`);
