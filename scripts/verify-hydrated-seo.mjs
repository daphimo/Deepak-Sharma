import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { chromium } from "playwright";
import { preview } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const origin = "http://127.0.0.1";
const sitemap = new JSDOM(await readFile(join(dist, "sitemap.xml"), "utf8"), { contentType: "text/xml" }).window.document;
const paths = [...sitemap.querySelectorAll("url > loc")].map((node) => new URL(node.textContent).pathname);
const server = await preview({ configFile: join(root, "vite.config.ts"), preview: { host: "127.0.0.1", port: 0, strictPort: false } });
const address = server.httpServer.address();
const baseUrl = `${origin}:${address.port}`;
let browser;

function metadata(document) {
  return {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    ogDescription: document.querySelector('meta[property="og:description"]')?.content,
    ogUrl: document.querySelector('meta[property="og:url"]')?.content,
    ogImage: document.querySelector('meta[property="og:image"]')?.content,
    schema: document.getElementById("page-structured-data")?.textContent,
  };
}

try {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ serviceWorkers: "block" });
  const page = await context.newPage();
  for (const path of paths) {
    const response = await page.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw new Error(`Browser navigation failed (${response?.status() ?? "no response"}) for ${path}.`);
    const staticHtml = await response.text();
    const before = metadata(new JSDOM(staticHtml, { url: `${baseUrl}${path}` }).window.document);
    await page.waitForFunction(() => Boolean(document.querySelector("main h1")), { timeout: 10000 });
    await page.waitForTimeout(150);
    const after = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      ogTitle: document.querySelector('meta[property="og:title"]')?.content,
      ogDescription: document.querySelector('meta[property="og:description"]')?.content,
      ogUrl: document.querySelector('meta[property="og:url"]')?.content,
      ogImage: document.querySelector('meta[property="og:image"]')?.content,
      schema: document.getElementById("page-structured-data")?.textContent,
      h1Count: document.querySelectorAll("h1").length,
    }));
    for (const key of Object.keys(before)) {
      if (before[key] !== after[key]) throw new Error(`Metadata hydration mismatch for ${path}: ${key}.`);
    }
    if (!after.title || !after.description || !after.canonical || !after.schema) throw new Error(`Hydrated metadata is incomplete for ${path}.`);
    if (after.h1Count !== 1) throw new Error(`Hydration changed the page to ${after.h1Count} H1 elements for ${path}.`);
  }
  console.log(`[seo] Hydrated metadata matches prerendered HTML on all ${paths.length} sitemap routes.`);
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
