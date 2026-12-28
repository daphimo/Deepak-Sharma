import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import topicDocument from "../src/data/blog-topics.json" with { type: "json" };
import { Route, Routes, StaticRouter } from "react-router-dom";
import { createServer } from "vite";

const SITE_URL = "https://www.codenirmata.com";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "dist");
const PROFILE_IMAGE = `${SITE_URL}/files/my_profile.png`;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

const esc = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const json = (value) =>
  JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026");
const strip = (value = "") => {
  const source = String(value).trim();
  try {
    const parsed = JSON.parse(
      source.slice(source.indexOf("["), source.lastIndexOf("]") + 1),
    );
    if (Array.isArray(parsed))
      return parsed
        .map((block) =>
          (block.children ?? []).map((child) => child.text ?? "").join(""),
        )
        .filter(Boolean)
        .join(" ");
  } catch {
    /* Legacy HTML content is handled below. */
  }
  return source
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
};
const truncate = (value, limit = 280) =>
  value.length > limit ? `${value.slice(0, limit - 1).trimEnd()}…` : value;

function setMeta(html, attr, key, value) {
  const re = new RegExp(
    `<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")}"[^>]*>`,
    "i",
  );
  const tag = `<meta ${attr}="${esc(key)}" content="${esc(value)}" />`;
  return re.test(html)
    ? html.replace(re, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}
function setLink(html, rel, href) {
  const re = new RegExp(`<link\\s+rel="${rel}"[^>]*>`, "i");
  const tag = `<link rel="${rel}" href="${esc(href)}" />`;
  return re.test(html)
    ? html.replace(re, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}
let resolveRouteSeo;
function metadata(template, options) {
  const {
    title,
    description,
    path,
    image = PROFILE_IMAGE,
    socialTitle = title,
    socialDescription = description,
    socialImage = image,
    type = "website",
    schema,
    robots = "index, follow",
    project,
  } = options;
  const page = resolveRouteSeo(
    path,
    {
      title,
      description,
      path,
      image,
      socialTitle,
      socialDescription,
      socialImage,
      type,
      robots,
      structuredData: schema === false ? undefined : schema,
    },
    project,
  );
  const url = new URL(page.path, SITE_URL).href;
  let result = template.replace(
    /<title>[^<]*<\/title>/i,
    `<title>${esc(page.title)}</title>`,
  );
  result = setMeta(result, "name", "title", page.title);
  result = setMeta(result, "name", "description", page.description);
  result = setMeta(result, "name", "robots", page.robots || robots);
  result = setMeta(result, "property", "og:type", page.type || type);
  result = setMeta(
    result,
    "property",
    "og:title",
    page.socialTitle || page.title,
  );
  result = setMeta(
    result,
    "property",
    "og:description",
    page.socialDescription || page.description,
  );
  result = setMeta(result, "property", "og:url", url);
  result = setMeta(
    result,
    "property",
    "og:image",
    safeImage(page.socialImage || page.image) || image,
  );
  result = setMeta(
    result,
    "property",
    "og:image:alt",
    "Deepak Sharma, Fullstack Developer and Ecommerce Specialist",
  );
  result = setMeta(
    result,
    "name",
    "twitter:title",
    page.socialTitle || page.title,
  );
  result = setMeta(
    result,
    "name",
    "twitter:description",
    page.socialDescription || page.description,
  );
  result = setMeta(result, "name", "twitter:url", url);
  result = setMeta(
    result,
    "name",
    "twitter:image",
    safeImage(page.socialImage || page.image) || image,
  );
  result = setLink(result, "canonical", url);
  const schemaPattern =
    /<script\s+id="page-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
  const schemaValue = schema === false ? false : page.structuredData;
  if (schemaValue === false) result = result.replace(schemaPattern, "");
  else if (schemaValue) {
    const script = `<script id="page-structured-data" type="application/ld+json">${json(schemaValue)}</script>`;
    result = schemaPattern.test(result)
      ? result.replace(schemaPattern, script)
      : result.replace("</head>", `  ${script}\n  </head>`);
  }
  const routeSeoSnapshot = `<script id="prerender-route-seo" type="application/json">${json(page)}</script>`;
  const snapshotPattern =
    /<script\s+id="prerender-route-seo"\s+type="application\/json">[\s\S]*?<\/script>/i;
  result = snapshotPattern.test(result)
    ? result.replace(snapshotPattern, routeSeoSnapshot)
    : result.replace("</head>", `  ${routeSeoSnapshot}\n  </head>`);
  return result;
}
let publicFooterMarkup = "";
function withBody(template, body, includeFooter = true) {
  const styles = `<style id="prerender-fallback-styles">[data-prerender-snapshot]{min-height:100dvh;background:#0b0c0b;color:#f1efe8;font-family:"Inter Tight",Inter,Arial,sans-serif;line-height:1.6}[data-prerender-snapshot] main{max-width:76rem;margin:0 auto;padding:clamp(3rem,8vw,7rem) clamp(1.25rem,5vw,4rem)}[data-prerender-snapshot] h1{max-width:18ch;margin:0 0 1.25rem;font-size:clamp(2.5rem,7vw,6rem);font-weight:500;letter-spacing:-.055em;line-height:.98}[data-prerender-snapshot] h2{margin:2.5rem 0 .75rem;font-size:clamp(1.5rem,3vw,2.5rem);font-weight:500;letter-spacing:-.04em;line-height:1.08}[data-prerender-snapshot] p{max-width:68ch;color:#b8b9b2}[data-prerender-snapshot] a{color:#c6ff3d;text-decoration:none}[data-prerender-snapshot] nav{display:flex;flex-wrap:wrap;gap:1.25rem;margin:2rem 0}[data-prerender-snapshot] img{display:block;max-width:min(100%,32rem);height:auto;margin-top:2rem;border:1px solid #ffffff20;object-fit:cover}[data-prerender-snapshot] article{padding-block:1.5rem;border-top:1px solid #ffffff20}[data-prerender-snapshot] dl{display:flex;flex-wrap:wrap;gap:.5rem 1rem;color:#b8b9b2}</style>`;
  return template
    .replace("</head>", `${styles}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      `<div id="root"><div data-prerender-snapshot>${body}${includeFooter ? publicFooterMarkup : ""}</div></div>`,
    );
}
function withReactBody(template, body) {
  return template.replace(
    '<div id="root"></div>',
    `<div id="root"><div data-prerender-snapshot>${body}${publicFooterMarkup}</div></div>`,
  );
}
function pageFile(path) {
  return join(DIST, ...path.split("/").filter(Boolean), "index.html");
}
function paragraph(text) {
  return text ? `<p>${esc(text)}</p>` : "";
}
function safeImage(value) {
  try {
    const url = new URL(value, SITE_URL);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

async function loadEnv() {
  let source = "";
  for (const name of [".env.production", ".env"]) {
    try {
      source += `\n${await readFile(join(ROOT, name), "utf8")}`;
    } catch {
      /* CI variables may be used instead. */
    }
  }
  const get = (key) =>
    process.env[key] ||
    source
      .match(new RegExp(`^${key}=(.*)$`, "m"))?.[1]
      ?.trim()
      .replace(/^['"]|['"]$/g, "") ||
    "";
  return {
    url: get("VITE_SUPABASE_URL").replace(/\/$/, ""),
    key: get("VITE_SUPABASE_ANON_KEY"),
  };
}
async function selectRows(url, key, table, query) {
  if (!url || !key)
    throw new Error(
      "Supabase build credentials are required to produce a complete published sitemap and prerendered pages.",
    );
  const response = await fetch(`${url}/rest/v1/${table}?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok)
    throw new Error(
      `Supabase ${table} query failed with HTTP ${response.status}`,
    );
  const rows = await response.json();
  if (!Array.isArray(rows))
    throw new Error(`Supabase ${table} query did not return a row list`);
  return rows;
}

const template = await readFile(join(DIST, "index.html"), "utf8");
const { url, key } = await loadEnv();
const projects = await selectRows(
  url,
  key,
  "project",
  "select=*&order=created_at.desc&limit=1000",
);
const blogEntries = JSON.parse(
  (await readFile(join(ROOT, "src", "data", "blogs.json"), "utf8")).replace(
    /^\uFEFF/,
    "",
  ),
);
const sharedSsr = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "silent",
  optimizeDeps: { noDiscovery: true, include: [] },
});
({ resolveRouteSeo } = await sharedSsr.ssrLoadModule("/src/lib/route-seo.ts"));
const { default: OversizedClosingFooter } = await sharedSsr.ssrLoadModule(
  "/src/components/OversizedClosingFooter.tsx",
);
publicFooterMarkup = renderToStaticMarkup(
  createElement(
    StaticRouter,
    { location: "/" },
    createElement(OversizedClosingFooter),
  ),
);
const publicProjects = projects
  .filter((item) => slugPattern.test(item.slug || ""))
  .map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    image: safeImage(item.desktop_image || item.image || item.mobile_image),
    category: item.category || "Project",
  }))
  .filter((item) => item.image);
await writeFile(
  join(DIST, "project-snapshot.json"),
  JSON.stringify(publicProjects),
);
const sitemap = new Map();
const record = (path, lastmod) =>
  sitemap.set(path, lastmod ? String(lastmod).slice(0, 10) : null);
const output = async (path, html) => {
  const file = pageFile(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
};
const homeTitle =
  "Freelance Shopify & Full-Stack Developer | Deepak Sharma, CodeNirmata";
const homeDescription =
  "Work with Deepak Sharma at CodeNirmata on Shopify storefronts, custom web applications, React interfaces, Node.js integrations and ecommerce migrations.";
const homeBody = `<main><section><h1>Deepak Sharma, freelance Shopify and full-stack developer at CodeNirmata</h1><h2>Freelance Shopify and full-stack development.</h2><p>I build Shopify storefronts, React applications and Node.js integrations around real business workflows.</p><p>CodeNirmata is my portfolio for full-stack web applications and ecommerce work, from custom storefront features to connected backend systems.</p><nav><a href="/about">About Deepak</a><a href="/projects">Explore the CodeNirmata portfolio</a><a href="/services/shopify-development">Shopify development services</a><a href="/contact">Discuss a project</a></nav><img src="/files/my_profile.png" alt="Deepak Sharma, freelance Shopify and full-stack developer at CodeNirmata" width="320" /></section><section><h2>Web applications and commerce storefronts</h2><p>React interfaces, Node.js integrations, Shopify themes and custom ecommerce workflows, scoped around a project’s actual requirements.</p></section></main>`;
const baseSiteGraph = [
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Deepak Sharma — Fullstack Developer",
    url: `${SITE_URL}/`,
    description:
      "Fullstack web development and ecommerce solutions by Deepak Sharma, including React, Node.js, Shopify, WordPress, and headless commerce.",
    publisher: { "@id": `${SITE_URL}/#person` },
  },
  {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Deepak Sharma",
    url: SITE_URL,
    image: PROFILE_IMAGE,
    description:
      "Fullstack developer specializing in modern web development, ecommerce solutions, custom storefronts, headless commerce, frontend engineering, and backend integrations.",
    jobTitle: "Fullstack Developer",
    knowsAbout: [
      "Fullstack Development",
      "Frontend Development",
      "Backend Development",
      "React",
      "Node.js",
      "Ecommerce Development",
      "Shopify",
      "Headless Commerce",
      "WordPress",
    ],
    sameAs: [
      "https://www.linkedin.com/in/deepak-sharma-97954a211",
      "https://github.com/daphimo",
    ],
  },
];
const siteGraph = (...entities) => ({
  "@context": "https://schema.org",
  "@graph": [...baseSiteGraph, ...entities],
});
const homeSchema = siteGraph({
  "@type": "WebPage",
  "@id": `${SITE_URL}/#home`,
  url: `${SITE_URL}/`,
  name: homeTitle,
  description:
    "Fullstack web development and ecommerce solutions from frontend experiences to backend integrations.",
});
await output(
  "",
  withBody(
    metadata(template, {
      title: homeTitle,
      description: homeDescription,
      path: "/",
      schema: homeSchema,
    }),
    homeBody,
    false,
  ),
);
record("/");

const certificateTitle = "Certificates & Professional Credentials | Portfolio";
const certificateDescription =
  "Explore Microsoft Learn achievements and professional learning credentials earned by Deepak Sharma.";
const certificatePath = "/certificate";
const certificateSchema = siteGraph({
  "@type": "CollectionPage",
  "@id": `${SITE_URL}${certificatePath}#collection`,
  url: `${SITE_URL}${certificatePath}`,
  name: certificateTitle,
  description: certificateDescription,
});
const certificateBody = `<main><section><p>PROFESSIONAL DEVELOPMENT</p><h1>Certified. Always Learning.</h1><p>${esc(certificateDescription)}</p></section><section><h2>Microsoft Learn achievements</h2><article><h3>Build agent-driven workflows using Microsoft Foundry</h3><img src="/certificates/previews/build-agent-driven-workflows-using-microsoft-foundry.webp" alt="Microsoft Learn achievement: Build agent-driven workflows using Microsoft Foundry" width="720" /><p><a href="/certificate">Explore all certificates</a></p></article></section></main>`;
await output(
  "certificate",
  withBody(
    metadata(template, {
      title: certificateTitle,
      description: certificateDescription,
      path: certificatePath,
      schema: certificateSchema,
    }),
    certificateBody,
  ),
);
record(certificatePath);

const projectRows = projects.filter((item) =>
  slugPattern.test(item.slug || ""),
);
const projectCards = projectRows
  .map((item) => {
    const image = safeImage(
      item.desktop_image || item.image || item.mobile_image,
    );
    return `<article><h2><a href="/projects/${esc(encodeURIComponent(item.slug))}">${esc(item.name)}</a></h2>${paragraph(item.category || item.type || "Selected project")}${image ? `<a href="/projects/${esc(encodeURIComponent(item.slug))}"><img src="${esc(image)}" alt="${esc(item.name)} project preview" loading="lazy" /></a>` : ""}</article>`;
  })
  .join("");
const listingTitle =
  "Fullstack Web Development & Ecommerce Projects | Deepak Sharma";
const listingDescription =
  "Explore web application and ecommerce case studies by Deepak Sharma, including frontend engineering, backend integrations, custom storefronts, Shopify, and headless commerce.";
const projectsSchema = siteGraph({
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/projects#collection`,
  url: `${SITE_URL}/projects`,
  name: listingTitle,
  description: "Selected web development and ecommerce case studies.",
});
await output(
  "projects",
  withBody(
    metadata(template, {
      title: listingTitle,
      description: listingDescription,
      path: "/projects",
      schema: projectsSchema,
    }),
    `<main><h1>Craft in motion</h1><p>${esc(listingDescription)}</p><h2>Selected web development and ecommerce projects</h2><section>${projectCards || "<p>Selected projects will appear here.</p>"}</section></main>`,
  ),
);
record("/projects");

const contactTitle =
  "Hire Deepak Sharma | Fullstack Web Developer & Ecommerce Specialist";
const contactDescription =
  "Discuss a web application or ecommerce project with Deepak Sharma. Fullstack development across React, Node.js, Shopify, WordPress, headless commerce, and API integrations.";
const contactSchema = siteGraph({
  "@type": "Service",
  "@id": `${SITE_URL}/contact#service`,
  name: "Fullstack Web Development and Ecommerce Solutions",
  serviceType: [
    "Fullstack Web Development",
    "Ecommerce Development",
    "Frontend and Backend Integrations",
  ],
  provider: { "@id": `${SITE_URL}/#person` },
  url: `${SITE_URL}/contact`,
});
await output(
  "contact",
  withBody(
    metadata(template, {
      title: contactTitle,
      description: contactDescription,
      path: "/contact",
      schema: contactSchema,
    }),
    `<main><h1>Let's find what's holding your website back.</h1><p>Share your web application or ecommerce project and what you would like to improve. Discuss fullstack development, frontend and backend integrations, Shopify, WordPress, or headless commerce.</p><p><a href="mailto:deepakrajeshsharma987654321@gmail.com">Email Deepak Sharma</a></p><p><a href="https://www.linkedin.com/in/deepak-sharma-97954a211/">Connect on LinkedIn</a></p><p><a href="/projects">Review selected projects</a></p></main>`,
    false,
  ),
);
record("/contact");

const { services } = await sharedSsr.ssrLoadModule("/src/data/services.ts");
const { default: ServicePage } = await sharedSsr.ssrLoadModule(
  "/src/pages/service-page.tsx",
);
const { default: AboutPage } = await sharedSsr.ssrLoadModule(
  "/src/pages/about-page.tsx",
);
const aboutTitle = "About Deepak Sharma | Fullstack Developer";
const aboutDescription =
  "Meet Deepak Sharma, a fullstack developer working across web applications, Shopify storefronts, ecommerce migrations and backend integrations.";
const aboutSchema = siteGraph({
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#about`,
  url: `${SITE_URL}/about`,
  name: aboutTitle,
  description: aboutDescription,
  mainEntity: { "@id": `${SITE_URL}/#person` },
});
const aboutBody = renderToStaticMarkup(
  createElement(StaticRouter, { location: "/about" }, createElement(AboutPage)),
);
await output(
  "about",
  withReactBody(
    metadata(template, {
      title: aboutTitle,
      description: aboutDescription,
      path: "/about",
      schema: aboutSchema,
    }),
    aboutBody,
  ),
);
record("/about");
for (const service of services) {
  const path = `/services/${service.slug}`;
  const serviceUrl = new URL(path, SITE_URL).href;
  const schema = siteGraph({
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    description: service.description,
    provider: { "@id": `${SITE_URL}/#person` },
    url: serviceUrl,
  });
  const body = renderToStaticMarkup(
    createElement(
      StaticRouter,
      { location: path },
      createElement(
        Routes,
        null,
        createElement(Route, {
          path: "/services/:slug",
          element: createElement(ServicePage),
        }),
      ),
    ),
  );
  await output(
    path.slice(1),
    withReactBody(
      metadata(template, {
        title: service.title,
        description: service.description,
        path,
        schema,
      }),
      body,
    ),
  );
  record(path);
}
for (const project of projectRows) {
  const path = `/projects/${project.slug}`;
  const name = project.name || project.slug;
  const type =
    [project.type, project.category, project.subcategory]
      .filter(Boolean)
      .join(" · ") || "Web development";
  const detail = strip(
    project.solutions || project.problems || project.results || "",
  );
  const description = truncate(
    `${name} is a ${type.toLowerCase()} case study in Deepak Sharma's CodeNirmata portfolio. ${detail || "See the documented project scope and development work."}`,
  );
  const title = `${name} | ${type} Case Study by Deepak Sharma | CodeNirmata`;
  const image =
    safeImage(project.desktop_image || project.image || project.mobile_image) ||
    PROFILE_IMAGE;
  const schema = siteGraph(
    {
      "@type": "CreativeWork",
      "@id": `${SITE_URL}${path}#case-study`,
      name,
      url: new URL(path, SITE_URL).href,
      description,
      image,
      author: { "@id": `${SITE_URL}/#person`, name: "Deepak Sharma" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name,
          item: new URL(path, SITE_URL).href,
        },
      ],
    },
  );
  const relatedServices = services.filter((service) =>
    service.projectSlugs.includes(project.slug),
  );
  const relatedPaths = new Set(
    relatedServices.map((service) => `/services/${service.slug}`),
  );
  const relatedBlogs = Object.entries(topicDocument.articles)
    .filter(([, entry]) => relatedPaths.has(entry.servicePath))
    .map(([slug]) => blogEntries.find((entry) => entry.slug === slug))
    .filter(Boolean)
    .slice(0, 5);
  const crossLinks =
    relatedServices.length || relatedBlogs.length
      ? `<section><h2>Related services and guides</h2>${relatedServices.length ? `<h3>Related services</h3><ul>${relatedServices.map((service) => `<li><a href="/services/${esc(service.slug)}">${esc(service.title.replace(" | Deepak Sharma", ""))}</a><p>${esc(service.projectNotes[project.slug] || "Related development work")}</p></li>`).join("")}</ul>` : ""}${relatedBlogs.length ? `<h3>Related guides</h3><ul>${relatedBlogs.map((blog) => `<li><a href="${esc(blog.route)}">${esc(blog.title.replace(/\.$/, ""))}</a></li>`).join("")}</ul>` : ""}</section>`
      : "";
  const body = `<main><article><p><a href="/projects">All projects</a></p><p>${esc(type)}</p><h1>${esc(name)}</h1>${paragraph(description)}<img src="${esc(image)}" alt="${esc(name)} project preview" /><h2>Project overview</h2>${paragraph(strip(project.problems) || `${name} is a project in Deepak Sharma's CodeNirmata portfolio.`)}<h2>Implementation</h2>${paragraph(strip(project.solutions) || `The recorded project type is ${type}.`)}${project.results ? `<h2>Outcome</h2>${paragraph(strip(project.results))}` : ""}<dl><dt>Project type</dt><dd>${esc(type)}</dd>${project.tags?.length ? `<dt>Technologies and tags</dt><dd>${esc(project.tags.join(", "))}</dd>` : ""}</dl>${crossLinks}<p><a href="/projects">Explore more projects</a></p></article></main>`;
  await output(
    path,
    withBody(
      metadata(template, {
        title,
        description,
        path,
        image,
        type: "article",
        schema,
        project,
      }),
      body,
    ),
  );
  record(path, project.updated_at);
}

const validBlogs = blogEntries.filter((entry) =>
  slugPattern.test(entry.slug || ""),
);
const blogSsr = sharedSsr;
const { default: MainBlog } = await blogSsr.ssrLoadModule(
  "/src/pages/main-blog.tsx",
);
const { default: AllBlogsPage } = await blogSsr.ssrLoadModule(
  "/src/pages/all-blogs.tsx",
);
const referenceStylesheet = (await readdir(join(DIST, "assets"))).find((file) =>
  /^ReferenceBlogArticle-.*\.css$/.test(file),
);
if (!referenceStylesheet)
  throw new Error(
    "The shared article stylesheet was not emitted by the production build.",
  );
const articleTemplate = template.replace(
  "</head>",
  `  <link rel="stylesheet" href="/assets/${referenceStylesheet}" />\n  </head>`,
);
const renderBlogPage = (Component, path) =>
  renderToStaticMarkup(
    createElement(StaticRouter, { location: path }, createElement(Component)),
  );
const renderArchivePage = (path) =>
  renderToStaticMarkup(
    createElement(
      StaticRouter,
      { location: path },
      createElement(
        Routes,
        null,
        createElement(Route, {
          path: "/all-blogs",
          element: createElement(AllBlogsPage),
        }),
        createElement(Route, {
          path: "/all-blogs/page/:page",
          element: createElement(AllBlogsPage),
        }),
      ),
    ),
  );
const blogListingTitle =
  "Shopify Development, Design & Migration Guides | Deepak Sharma";
const blogListingDescription =
  "Practical Shopify guides on store migrations, custom app and theme development, storefront design, and ongoing developer support.";
const blogListingSchema = siteGraph({
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/blogs#collection`,
  url: `${SITE_URL}/blogs`,
  name: blogListingTitle,
  description: blogListingDescription,
});
await output(
  "blogs",
  withReactBody(
    metadata(template, {
      title: blogListingTitle,
      description: blogListingDescription,
      path: "/blogs",
      schema: blogListingSchema,
    }),
    renderBlogPage(MainBlog, "/blogs"),
  ),
);
record("/blogs");

const archivePageSize = 18;
const archivePageCount = Math.max(
  1,
  Math.ceil(validBlogs.length / archivePageSize),
);
const archiveDescription =
  "Explore every practical article and guide from Deepak Sharma, covering Shopify, ecommerce, design, development, migration, and store growth.";
for (let page = 1; page <= archivePageCount; page += 1) {
  const canonicalPath =
    page === 1 ? "/all-blogs?page=1" : `/all-blogs/page/${page}`;
  const title =
    page === 1
      ? "All Shopify Articles & Guides | Deepak Sharma"
      : `All Shopify Articles & Guides, Page ${page} | Deepak Sharma`;
  const pageUrl = new URL(canonicalPath, SITE_URL).href;
  const archiveSchema = siteGraph(
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      url: pageUrl,
      name: title,
      description: archiveDescription,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Articles",
          item: `${SITE_URL}/blogs`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `All Articles, page ${page}`,
          item: pageUrl,
        },
      ],
    },
  );
  const filePath = page === 1 ? "all-blogs" : `all-blogs/page/${page}`;
  await output(
    filePath,
    withReactBody(
      metadata(template, {
        title,
        description: archiveDescription,
        path: canonicalPath,
        schema: archiveSchema,
      }),
      renderArchivePage(canonicalPath),
    ),
  );
  record(canonicalPath);
}

for (const entry of blogEntries) {
  if (!slugPattern.test(entry.slug || "")) continue;
  const path = `/blogs/${entry.slug}`;
  record(path);
  const { default: ArticleComponent } = await blogSsr.ssrLoadModule(
    `/src/content/blogs/${entry.slug}.tsx`,
  );
  const articleBody = renderToStaticMarkup(
    createElement(
      StaticRouter,
      { location: path },
      createElement(ArticleComponent),
    ),
  );
  const title = entry.seoTitle || entry.title || entry.slug;
  const headline = entry.title || entry.slug;
  const description =
    entry.seoDescription ||
    entry.description ||
    "Shopify development guidance by Deepak Sharma.";
  if (!topicDocument.articles[entry.slug])
    throw new Error(`Missing topic taxonomy for ${entry.slug}`);
  const schema = siteGraph({
    "@type": "BlogPosting",
    "@id": `${SITE_URL}${path}#article`,
    headline,
    description,
    url: new URL(path, SITE_URL).href,
    author: { "@id": `${SITE_URL}/#person`, name: "Deepak Sharma" },
    mainEntityOfPage: new URL(path, SITE_URL).href,
  });
  const resourceLink =
    entry.slug === "shopify-custom-theme-development"
      ? {
          href: "/resources/shopify-liquid-sections",
          label: "View the original Shopify Liquid section examples",
          note: "Includes responsive image-and-text, FAQ and feature-grid source with a browser-only preview.",
        }
      : entry.slug === "shopify-themes-dawn-design-mobile-ux-guide"
        ? {
            href: "/resources/shopify-liquid-sections",
            label: "Explore the Liquid section examples",
            note: "Review responsive layout and accessible disclosure patterns in the example source.",
          }
        : entry.slug === "woocommerce-to-shopify-migration"
          ? {
              href: "/resources/shopify-redirect-validator",
              label: "Check redirect mappings with the local CSV tool",
              note: "The analyzer checks supplied mappings only. It does not request URLs or verify live HTTP responses.",
            }
          : undefined;
  const resourcePanel = resourceLink
    ? `<section><h2>Related developer resource</h2><p>${esc(resourceLink.note)}</p><p><a href="${esc(resourceLink.href)}">${esc(resourceLink.label)}</a></p></section>`
    : "";
  await output(
    path.slice(1),
    withBody(
      metadata(articleTemplate, {
        title,
        description,
        path,
        type: "article",
        schema,
      }),
      `<main>${articleBody}</main>${resourcePanel}<footer><a href="/contact">Discuss a project</a><a href="/projects">Selected work</a></footer>`,
    ),
  );
}

const { default: ResourcesPage } = await blogSsr.ssrLoadModule(
  "/src/resources/ResourcesPage.tsx",
);
const { default: ResourceCategoryPage } = await blogSsr.ssrLoadModule(
  "/src/resources/CategoryPage.tsx",
);
const resourceRoutes = [
  ["/resources", createElement(ResourcesPage)],
  [
    "/resources/free-code",
    createElement(ResourceCategoryPage, { categoryId: "free-code" }),
  ],
  [
    "/resources/guides",
    createElement(ResourceCategoryPage, { categoryId: "guides" }),
  ],
  [
    "/resources/tools",
    createElement(ResourceCategoryPage, { categoryId: "tools" }),
  ],
  [
    "/resources/instructions",
    createElement(ResourceCategoryPage, { categoryId: "instructions" }),
  ],
  [
    "/resources/guides/install-shopify-liquid-sections",
    createElement(
      (
        await blogSsr.ssrLoadModule(
          "/src/resources/InstallShopifyLiquidSectionsGuide.tsx",
        )
      ).default,
    ),
  ],
  [
    "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
    createElement(
      (await blogSsr.ssrLoadModule("/src/resources/WishlistGuidePage.tsx"))
        .default,
    ),
  ],
  [
    "/resources/free-code/wishlist-app",
    createElement(
      (await blogSsr.ssrLoadModule("/src/resources/WishlistAppResourcePage.tsx"))
        .default,
    ),
  ],
];
for (const [path, element] of resourceRoutes) {
  const body = renderToStaticMarkup(
    createElement(StaticRouter, { location: path }, element),
  );
  const snapshot = resolveRouteSeo(path);
  await output(
    path.slice(1),
    withReactBody(
      metadata(template, {
        title: snapshot.title,
        description: snapshot.description,
        path,
        schema: snapshot.structuredData,
      }),
      body,
    ),
  );
  record(path);
}

const { default: ShopifyLiquidSectionsPage } = await blogSsr.ssrLoadModule(
  "/src/pages/ShopifyLiquidSectionsPage.tsx",
);
const { default: ShopifyRedirectValidatorPage } = await blogSsr.ssrLoadModule(
  "/src/pages/ShopifyRedirectValidatorPage.tsx",
);
for (const [path, Component] of [
  ["/resources/shopify-liquid-sections", ShopifyLiquidSectionsPage],
  ["/resources/shopify-redirect-validator", ShopifyRedirectValidatorPage],
]) {
  const body = renderToStaticMarkup(
    createElement(StaticRouter, { location: path }, createElement(Component)),
  );
  const snapshot = resolveRouteSeo(path);
  await output(
    path.slice(1),
    withReactBody(
      metadata(template, {
        title: snapshot.title,
        description: snapshot.description,
        path,
        schema: snapshot.structuredData,
      }),
      body,
    ),
  );
  record(path);
}
await blogSsr.close();

const downloadableAssets = [
  [
    "src/resources/LICENSE-MIT.md",
    "resources/shopify-liquid-sections/LICENSE-MIT.md",
  ],
  [
    "src/resources/LICENSE-MIT.md",
    "resources/shopify-redirect-validator/LICENSE-MIT.md",
  ],
  [
    "src/resources/liquid/responsive-image-text.liquid",
    "resources/shopify-liquid-sections/responsive-image-text.liquid",
  ],
  [
    "src/resources/liquid/faq-accordion.liquid",
    "resources/shopify-liquid-sections/faq-accordion.liquid",
  ],
  [
    "src/resources/liquid/feature-grid.liquid",
    "resources/shopify-liquid-sections/feature-grid.liquid",
  ],
  [
    "src/resources/redirect-validator/blank-shopify-redirects.csv",
    "resources/shopify-redirect-validator/blank-shopify-redirects.csv",
  ],
  [
    "src/resources/redirect-validator/clean-sample.csv",
    "resources/shopify-redirect-validator/clean-sample.csv",
  ],
  [
    "src/resources/redirect-validator/qa-sample.csv",
    "resources/shopify-redirect-validator/qa-sample.csv",
  ],
  [
    "src/resources/redirect-validator/destination-inventory-example.csv",
    "resources/shopify-redirect-validator/destination-inventory-example.csv",
  ],
  [
    "src/resources/redirect-validator/qa-sample-report.json",
    "resources/shopify-redirect-validator/qa-sample-report.json",
  ],
];
for (const [source, destination] of downloadableAssets) {
  const target = join(DIST, destination);
  await mkdir(dirname(target), { recursive: true });
  await cp(join(ROOT, source), target);
}
await cp(
  join(ROOT, "src/resources/wishlist/source"),
  join(DIST, "resources/guides/how-to-add-wishlist-in-shopify-for-free/source"),
  { recursive: true },
);
await cp(
  join(ROOT, "src/resources/wishlist-app/examples"),
  join(DIST, "resources/free-code/wishlist-app/examples"),
  { recursive: true },
);

const notFound = metadata(template, {
  title: "Page Not Found | Deepak Sharma",
  description: "This page could not be found.",
  path: "/404",
  schema: false,
  robots: "noindex, follow",
}).replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, "");
await writeFile(
  join(DIST, "404.html"),
  withBody(
    notFound,
    '<main><h1>Page not found</h1><p>This page could not be found.</p><p><a href="/">Return to the homepage</a></p></main>',
  ),
);

const urlEntries = [...sitemap]
  .map(
    ([path, lastmod]) =>
      `  <url><loc>${esc(new URL(path, SITE_URL).href)}</loc>${lastmod ? `<lastmod>${esc(lastmod)}</lastmod>` : ""}</url>`,
  )
  .join("\n");
await writeFile(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
);
console.log(
  `[seo] Prerendered homepage, projects, contact, blog listing, ${blogEntries.length} blog pages, ${projectRows.length} project pages, and ${resourceRoutes.length + 2} developer resources; sitemap has ${sitemap.size} URLs.`,
);
