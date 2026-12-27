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
const paths = [...sitemap.querySelectorAll("url > loc")].map((node) => { const url = new URL(node.textContent); return `${url.pathname}${url.search}`; });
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
  const browserErrors = [];
  await page.route("**/_vercel/speed-insights/script.js", (route) => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400) browserErrors.push(`${response.status()} ${response.url()}`); });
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
  if (browserErrors.length) throw new Error(`Browser errors during hydrated route checks: ${browserErrors.slice(0, 10).join(" | ")}`);
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  const mobilePaths = ["/", "/services/shopify-development", "/services/shopify-theme-development", "/services/shopify-app-development", "/services/shopify-payment-integration", "/services/shopify-migration", "/blogs/custom-shopify-app-development", "/blogs/shopify-custom-theme-development", "/blogs/shopify-custom-payment-gateway-integration", "/blogs/woocommerce-to-shopify-migration"];
  for (const path of mobilePaths) {
    await mobilePage.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded" });
    await mobilePage.waitForFunction(() => Boolean(document.querySelector("main h1")), { timeout: 10000 });
    const width = await mobilePage.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
    if (width.document > width.viewport + 1) throw new Error(`Mobile layout overflows by ${width.document - width.viewport}px at ${path}.`);
  }
  const noJsContext = await browser.newContext({ javaScriptEnabled: false, serviceWorkers: "block", viewport: { width: 1280, height: 800 } });
  const noJsPage = await noJsContext.newPage();
  for (const path of ["/", ...mobilePaths.slice(1)]) {
    const response = await noJsPage.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded" });
    if (!response?.ok() || !await noJsPage.locator("main h1").count()) throw new Error(`Primary content is not present without JavaScript on ${path}.`);
  }
  await noJsContext.close();
  console.log(`[seo] Hydrated metadata matches all ${paths.length} sitemap routes; mobile layout and JavaScript-disabled primary content pass on ${mobilePaths.length} representative routes.`);
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
