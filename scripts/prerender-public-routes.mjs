import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://www.codenirmata.com";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "dist");
const PROJECTS_DIR = join(DIST, "projects");
const PROFILE_IMAGE = `${SITE_URL}/files/my_profile.png`;

function html(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeJson(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e").replaceAll("&", "\\u0026");
}

function updateMeta(document, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tagPattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*>`, "i");
  const tag = document.match(tagPattern)?.[0];
  if (tag) {
    document = document.replace(tagPattern, tag.replace(/content="[^"]*"/i, `content="${html(value)}"`));
  } else {
    document = document.replace("</head>", `  <meta ${attribute}="${html(key)}" content="${html(value)}" />\n  </head>`);
  }
  return document;
}

function updateLink(document, rel, href) {
  const pattern = new RegExp(`<link\\s+rel="${rel}"[^>]*>`, "i");
  const tag = document.match(pattern)?.[0];
  if (tag) return document.replace(pattern, tag.replace(/href="[^"]*"/i, `href="${html(href)}"`));
  return document.replace("</head>", `  <link rel="${html(rel)}" href="${html(href)}" />\n  </head>`);
}

function applyMetadata(template, { title, description, path, image = PROFILE_IMAGE, type = "website", schema }) {
  const url = new URL(path, SITE_URL).href;
  let document = template.replace(/<title>[^<]*<\/title>/i, `<title>${html(title)}</title>`);
  document = updateMeta(document, "name", "title", title);
  document = updateMeta(document, "name", "description", description);
  document = updateMeta(document, "property", "og:type", type);
  document = updateMeta(document, "property", "og:title", title);
  document = updateMeta(document, "property", "og:description", description);
  document = updateMeta(document, "property", "og:url", url);
  document = updateMeta(document, "property", "og:image", image);
  document = updateMeta(document, "property", "og:image:alt", "Deepak Sharma, Shopify and web developer");
  document = updateMeta(document, "name", "twitter:card", "summary_large_image");
  document = updateMeta(document, "name", "twitter:title", title);
  document = updateMeta(document, "name", "twitter:description", description);
  document = updateMeta(document, "name", "twitter:url", url);
  document = updateMeta(document, "name", "twitter:image", image);
  document = updateLink(document, "canonical", url);
  if (schema) {
    const jsonLd = `<script id="page-structured-data" type="application/ld+json">${safeJson(schema)}</script>`;
    if (document.includes('id="page-structured-data"')) {
      document = document.replace(/<script id="page-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, jsonLd);
    } else {
      document = document.replace("</head>", `  ${jsonLd}\n  </head>`);
    }
  }
  return document;
}

function readEnvValue(source, key) {
  const processValue = process.env[key];
  if (processValue) return processValue;
  const match = source.match(new RegExp(`^${key}=(.*)$`, "m"));
  return match?.[1]?.trim().replace(/^['"]|['"]$/g, "") || "";
}

async function loadProjects() {
  let localEnv = "";
  try { localEnv = await readFile(join(ROOT, ".env"), "utf8"); } catch { /* CI uses environment variables. */ }
  const supabaseUrl = readEnvValue(localEnv, "VITE_SUPABASE_URL").replace(/\/$/, "");
  const anonKey = readEnvValue(localEnv, "VITE_SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey) {
    console.warn("[seo] Sitemap includes public routes only: Supabase build credentials are unavailable.");
    return [];
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/project?select=slug,name,seo_title,seo_description,image,desktop_image,mobile_image&order=created_at.desc&limit=1000`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`Supabase returned ${response.status}`);
    const projects = await response.json();
    return Array.isArray(projects) ? projects : [];
  } catch (error) {
    console.warn(`[seo] Could not load project routes for the sitemap: ${error instanceof Error ? error.message : "request failed"}`);
    return [];
  }
}

const template = await readFile(join(DIST, "index.html"), "utf8");
const routes = [
  {
    path: "/projects",
    title: "Shopify & Web Development Projects | Deepak Sharma",
    description: "Explore real Shopify and web development projects by Deepak Sharma, featuring ecommerce builds, design decisions, and delivered work.",
  },
  {
    path: "/contact",
    title: "Hire Deepak Sharma | Get in Touch",
    description: "Ready to discuss a website or Shopify project? Contact Deepak Sharma to share your goals, timeline, and what you need built.",
  },
];

const sitemapPaths = ["/", ...routes.map(({ path }) => path)];
for (const route of routes) {
  const output = join(DIST, route.path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, applyMetadata(template, route));
}

const projects = await loadProjects();
let prerenderedProjects = 0;
for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(project.slug || "")) continue;
  const path = `/projects/${project.slug}`;
  const title = project.seo_title || `${project.name} | Project by Deepak Sharma`;
  const description = project.seo_description || `Explore ${project.name}: the project brief, approach, and work delivered by Deepak Sharma across website and ecommerce development.`;
  const projectImage = project.desktop_image || project.image || project.mobile_image;
  let image = PROFILE_IMAGE;
  try { if (projectImage) image = new URL(projectImage, SITE_URL).href; } catch { /* Keep the profile image fallback. */ }
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.name,
        url: new URL(path, SITE_URL).href,
        description,
        image,
        author: { "@type": "Person", name: "Deepak Sharma", url: SITE_URL, image: PROFILE_IMAGE },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: new URL(path, SITE_URL).href },
        ],
      },
    ],
  };
  const output = join(PROJECTS_DIR, project.slug, "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, applyMetadata(template, { title, description, path, image, type: "article", schema }));
  sitemapPaths.push(path);
  prerenderedProjects += 1;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((path) => `  <url><loc>${html(new URL(path, SITE_URL).href)}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(join(DIST, "sitemap.xml"), sitemap);
console.log(`[seo] Wrote sitemap with ${sitemapPaths.length} URLs and prerendered ${prerenderedProjects} project pages.`);
