import { readFile, access, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const site = "https://www.codenirmata.com";
const blogs = JSON.parse(
  await readFile(join(root, "src/data/blogs.json"), "utf8"),
);
const topics = JSON.parse(
  await readFile(join(root, "src/data/blog-topics.json"), "utf8"),
);
const vercel = JSON.parse(await readFile(join(root, "vercel.json"), "utf8"));
const llmsText = await readFile(join(root, "public/llms.txt"), "utf8");
const builtLlmsText = await readFile(join(dist, "llms.txt"), "utf8");
if (llmsText !== builtLlmsText)
  throw new Error(
    "The deployed llms.txt asset does not match its public source file.",
  );
if (
  !llmsText.startsWith("# CodeNirmata") ||
  !llmsText.includes("https://www.codenirmata.com/contact")
)
  throw new Error("llms.txt is missing its site identity or contact URL.");
const sitemapText = await readFile(join(dist, "sitemap.xml"), "utf8");
const sitemap = new JSDOM(sitemapText, { contentType: "text/xml" }).window
  .document;
const urls = [...sitemap.querySelectorAll("url > loc")].map(
  (node) => node.textContent,
);
const urlSet = new Set(urls);
const routePaths = new Set(urls.map((url) => new URL(url).pathname));
if (urls.length !== urlSet.size)
  throw new Error("Sitemap contains duplicate URLs.");
if (urls.some((url) => !url.startsWith(`${site}/`) && url !== `${site}/`))
  throw new Error("Sitemap contains a noncanonical origin.");
const rewriteSources = new Set(
  (vercel.rewrites ?? []).map((rewrite) => rewrite.source),
);
const resourceMimeHeaders = (vercel.headers ?? []).flatMap((entry) =>
  entry.headers.map(
    (header) => `${entry.source}:${header.key}:${header.value}`,
  ),
);
if (
  !resourceMimeHeaders.includes(
    "/llms.txt:Content-Type:text/plain; charset=utf-8",
  )
)
  throw new Error(
    "Vercel is missing the plain-text MIME configuration for /llms.txt.",
  );
for (const expected of [
  "/resources/shopify-liquid-sections/(.*).liquid:Content-Type:text/plain; charset=utf-8",
  "/resources/shopify-redirect-validator/(.*).csv:Content-Type:text/csv; charset=utf-8",
  "/resources/shopify-redirect-validator/(.*).json:Content-Type:application/json; charset=utf-8",
  "/resources/shopify-liquid-sections/LICENSE-MIT.md:Content-Type:text/markdown; charset=utf-8",
  "/resources/shopify-redirect-validator/LICENSE-MIT.md:Content-Type:text/markdown; charset=utf-8",
]) {
  if (!resourceMimeHeaders.includes(expected))
    throw new Error(
      `Vercel download MIME configuration is missing ${expected}.`,
    );
}
for (const source of [
  "/blogs",
  "/blogs/:slug",
  "/all-blogs",
  "/all-blogs/page/:page",
  "/about",
  "/services/:slug",
  "/projects/:slug",
  "/resources",
  "/resources/free-code",
  "/resources/guides",
  "/resources/tools",
  "/resources/instructions",
  "/resources/guides/install-shopify-liquid-sections",
  "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
  "/resources/free-code/wishlist-app",
  "/resources/shopify-liquid-sections",
  "/resources/shopify-redirect-validator",
]) {
  if (!rewriteSources.has(source))
    throw new Error(`Vercel is missing the prerender rewrite for ${source}.`);
}
if (
  !(vercel.redirects ?? []).some(
    (redirect) =>
      redirect.source === "/all-blogs" &&
      redirect.destination.startsWith("/all-blogs/page/2"),
  )
)
  throw new Error(
    "The old page-two archive URL must redirect to its stable page route.",
  );
if (
  !urlSet.has(`${site}/all-blogs/page/2`) ||
  urlSet.has(`${site}/all-blogs?page=2`)
)
  throw new Error("The sitemap must use the stable page-two archive URL.");
const notFound = new JSDOM(await readFile(join(dist, "404.html"), "utf8"))
  .window.document;
if (notFound.querySelector("main h1")?.textContent?.trim() !== "Page not found")
  throw new Error(
    "The static unknown-route 404 document is missing its not-found heading.",
  );
if (notFound.querySelectorAll("[data-public-site-footer]").length !== 1)
  throw new Error("The static 404 document must include exactly one public oversized footer.");

for (const url of urls) {
  const parsedUrl = new URL(url);
  const pathParts = parsedUrl.pathname.split("/").filter(Boolean);
  const file = join(dist, ...pathParts, "index.html");
  const bytes = await readFile(file);
  const document = new JSDOM(bytes.toString("utf8")).window.document;
  const expectsPublicFooter = !["/", "/contact"].includes(parsedUrl.pathname);
  const footerCount = document.querySelectorAll("[data-public-site-footer]").length;
  if (footerCount !== (expectsPublicFooter ? 1 : 0))
    throw new Error(
      `Expected ${expectsPublicFooter ? "one" : "no"} oversized footer in prerendered ${parsedUrl.pathname}, found ${footerCount}.`,
    );
  const snapshotNode = document.getElementById("prerender-route-seo");
  const snapshot = snapshotNode?.textContent
    ? JSON.parse(snapshotNode.textContent)
    : null;
  const canonicalLinks = [
    ...document.querySelectorAll('link[rel="canonical"]'),
  ];
  const description = document.querySelector(
    'meta[name="description"]',
  )?.content;
  const schemaNode = document.getElementById("page-structured-data");
  if (
    !snapshot ||
    (snapshot.path !== `${parsedUrl.pathname}${parsedUrl.search}` &&
      snapshot.path !== parsedUrl.pathname)
  )
    throw new Error(`Route SEO snapshot is missing or mismatched for ${url}.`);
  if (
    !document.title ||
    document.title !== snapshot.title ||
    !description ||
    description !== snapshot.description
  )
    throw new Error(
      `Prerender title or description mismatches the shared resolver for ${url}.`,
    );
  if (canonicalLinks.length !== 1 || canonicalLinks[0].href !== url)
    throw new Error(
      `Prerender canonical is missing, duplicated or mismatched for ${url}.`,
    );
  for (const [key, value] of [
    ["og:title", snapshot.socialTitle || snapshot.title],
    ["og:description", snapshot.socialDescription || snapshot.description],
    ["og:url", url],
    ["og:image", snapshot.socialImage || snapshot.image],
  ]) {
    if (document.querySelector(`meta[property="${key}"]`)?.content !== value)
      throw new Error(
        `Open Graph ${key} mismatches the shared resolver for ${url}.`,
      );
  }
  if (!schemaNode) throw new Error(`Structured data is missing from ${url}.`);
  let graph;
  try {
    graph = JSON.parse(schemaNode.textContent || "{}");
  } catch {
    throw new Error(`Structured data is invalid JSON on ${url}.`);
  }
  if (JSON.stringify(graph) !== JSON.stringify(snapshot.structuredData))
    throw new Error(
      `Structured data mismatches the shared resolver for ${url}.`,
    );
  for (const anchor of document.querySelectorAll("a[href]")) {
    const href = anchor.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      /^(mailto:|tel:|javascript:)/i.test(href)
    )
      continue;
    const target = new URL(href, site);
    if (
      target.origin !== site ||
      /\.(?:png|jpe?g|webp|svg|ico|pdf|css|js|woff2?|liquid|csv|json|md|toml|sh|example)$/i.test(
        target.pathname,
      ) ||
      target.pathname.startsWith("/_vercel/")
    )
      continue;
    if (!routePaths.has(target.pathname))
      throw new Error(`Broken internal link ${href} found on ${url}.`);
  }
}

const resourcePaths = [
  "/resources/shopify-liquid-sections",
  "/resources/shopify-redirect-validator",
];
for (const path of resourcePaths)
  if (!routePaths.has(path))
    throw new Error(`The resource route ${path} is missing from the sitemap.`);
if (urls.length !== 64)
  throw new Error(
    `Expected the 54-route baseline plus ten resource routes, found ${urls.length} sitemap URLs.`,
  );
for (const path of [
  "/resources",
  "/resources/free-code",
  "/resources/guides",
  "/resources/tools",
  "/resources/instructions",
  "/resources/guides/install-shopify-liquid-sections",
  "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
  "/resources/free-code/wishlist-app",
]) {
  if (!routePaths.has(path))
    throw new Error(`The Resources route ${path} is missing from the sitemap.`);
  const document = new JSDOM(
    await readFile(join(dist, path.slice(1), "index.html"), "utf8"),
  ).window.document;
  if (!document.querySelector("main h1")?.textContent?.trim())
    throw new Error(
      `The Resources route ${path} is missing a prerendered heading.`,
    );
}
async function listFiles(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(
    entries.map(async (entry) => {
      const nextRelative = relative ? `${relative}/${entry.name}` : entry.name;
      return entry.isDirectory()
        ? listFiles(join(directory, entry.name), nextRelative)
        : [nextRelative];
    }),
  );
  return paths.flat();
}
const wishlistAppSourceRoot = join(root, "src/resources/wishlist-app/examples");
const wishlistAppDownloadRoot = join(dist, "resources/free-code/wishlist-app/examples");
const wishlistAppFiles = (await listFiles(wishlistAppSourceRoot)).sort();
if (wishlistAppFiles.length !== 8)
  throw new Error(`Expected 8 wishlist app examples, found ${wishlistAppFiles.length}.`);
for (const relativePath of wishlistAppFiles) {
  const expected = await readFile(join(wishlistAppSourceRoot, relativePath));
  const actual = await readFile(join(wishlistAppDownloadRoot, relativePath));
  if (!expected.equals(actual))
    throw new Error(`Wishlist app example differs from packaged source: ${relativePath}.`);
}
const wishlistSourceRoot = join(root, "src/resources/wishlist/source");
const wishlistDownloadRoot = join(
  dist,
  "resources/guides/how-to-add-wishlist-in-shopify-for-free/source",
);
const wishlistSourceFiles = (await listFiles(wishlistSourceRoot)).sort();
if (wishlistSourceFiles.length !== 17)
  throw new Error(
    `Expected 17 wishlist theme and integration files, found ${wishlistSourceFiles.length}.`,
  );
for (const relativePath of wishlistSourceFiles) {
  const expected = await readFile(join(wishlistSourceRoot, relativePath));
  const actual = await readFile(join(wishlistDownloadRoot, relativePath));
  if (!expected.equals(actual))
    throw new Error(
      `Wishlist source download differs from packaged source: ${relativePath}.`,
    );
}
if (routePaths.has("/resources/shopify-liquid-sections/responsive-image-text"))
  throw new Error("A thin section detail route was added unexpectedly.");

for (const [source, download] of [
  [
    "src/resources/liquid/responsive-image-text.liquid",
    "resources/shopify-liquid-sections/responsive-image-text.liquid",
  ],
  [
    "src/resources/LICENSE-MIT.md",
    "resources/shopify-liquid-sections/LICENSE-MIT.md",
  ],
  [
    "src/resources/LICENSE-MIT.md",
    "resources/shopify-redirect-validator/LICENSE-MIT.md",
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
]) {
  const expected = await readFile(join(root, source));
  const actual = await readFile(join(dist, download));
  if (!expected.equals(actual))
    throw new Error(`Static resource bytes differ from source: ${download}.`);
}

for (const [path, heading, downloadCount] of [
  ["/resources/shopify-liquid-sections", "Free Shopify Liquid Sections", 4],
  [
    "/resources/shopify-redirect-validator",
    "Shopify Migration Redirect Validator",
    6,
  ],
]) {
  const document = new JSDOM(
    await readFile(join(dist, path.slice(1), "index.html"), "utf8"),
  ).window.document;
  if (document.querySelector("main h1")?.textContent?.trim() !== heading)
    throw new Error(`Prerendered resource heading is missing for ${path}.`);
  if (document.querySelectorAll("main a[download]").length !== downloadCount)
    throw new Error(`Static downloads are missing for ${path}.`);
  if (
    !document
      .querySelector('main a[href="/about"]')
      ?.textContent?.includes("Deepak Sharma")
  )
    throw new Error(
      `Visible resource author attribution is missing for ${path}.`,
    );
  const resourceSchema = JSON.parse(
    document.getElementById("page-structured-data")?.textContent || "{}",
  );
  if (
    !resourceSchema["@graph"]?.some(
      (entity) =>
        entity["@type"] === "WebPage" &&
        entity.author?.["@id"] === `${site}/#person`,
    )
  )
    throw new Error(
      `Resource author identity is missing from structured data for ${path}.`,
    );
  if (path === "/resources/shopify-liquid-sections") {
    for (const [source, title] of [
      [
        "src/resources/liquid/responsive-image-text.liquid",
        "Responsive image with text",
      ],
      ["src/resources/liquid/faq-accordion.liquid", "Accessible FAQ accordion"],
      [
        "src/resources/liquid/feature-grid.liquid",
        "Benefits and features grid",
      ],
    ]) {
      const normalizeLines = (value) => value.trim().replace(/\r\n?/g, "\n");
      const expectedSource = await readFile(join(root, source), "utf8");
      const renderedSource = [...document.querySelectorAll("main details")]
        .find((details) =>
          details.querySelector("summary")?.textContent?.includes(title),
        )
        ?.querySelector("pre code")?.textContent;
      if (
        !renderedSource ||
        normalizeLines(renderedSource) !== normalizeLines(expectedSource)
      )
        throw new Error(
          `Prerendered source preview differs from ${source} after normalizing line endings.`,
        );
    }
  }
}

for (const blog of blogs) {
  const file = join(dist, "blogs", blog.slug, "index.html");
  const bytes = await readFile(file);
  new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const document = new JSDOM(bytes.toString("utf8")).window.document;
  const entry = topics.articles[blog.slug];
  const canonical = [...document.querySelectorAll('link[rel="canonical"]')];
  const topicSection = document.querySelector(
    "section[aria-labelledby^='article-topics-']",
  );
  const topicHeading = topicSection?.querySelector("h2");
  const list = topicSection?.querySelector("ul[aria-labelledby]");
  if (!entry || !urlSet.has(`${site}${blog.route}`))
    throw new Error(`Missing sitemap or topic mapping for ${blog.slug}.`);
  if (canonical.length !== 1 || canonical[0].href !== `${site}${blog.route}`)
    throw new Error(`Invalid canonical for ${blog.slug}.`);
  if (
    !document.querySelector("main") ||
    document.querySelectorAll("h1").length !== 1
  )
    throw new Error(`Missing article landmark or unique H1 for ${blog.slug}.`);
  if (topicHeading?.textContent?.trim() !== "Topics covered in this article")
    throw new Error(`Visible topic section is missing for ${blog.slug}.`);
  if ((list?.querySelectorAll("li").length ?? 0) !== entry.topics.length)
    throw new Error(
      `Topic list did not render all candidates for ${blog.slug}.`,
    );
  if (
    !document.querySelector(
      'nav[aria-label="Related reading, services, and author"]',
    )
  )
    throw new Error(`Related navigation is missing for ${blog.slug}.`);
  const schema = JSON.parse(
    document.getElementById("page-structured-data")?.textContent || "{}",
  );
  const posting = schema["@graph"]?.find(
    (entity) => entity["@type"] === "BlogPosting",
  );
  const canonicalUrl = `${site}${blog.route}`;
  if (
    !posting ||
    posting.mainEntityOfPage?.["@id"] !== canonicalUrl ||
    posting.author?.["@id"] !== `${site}/#person` ||
    posting.author?.url !== `${site}/about`
  )
    throw new Error(
      `BlogPosting author or canonical identity is inconsistent for ${blog.slug}.`,
    );
  if (
    posting.publisher?.["@id"] !== `${site}/#organization` ||
    posting.publisher?.name !== "CodeNirmata"
  )
    throw new Error(`BlogPosting publisher is missing for ${blog.slug}.`);
  if (blog.datePublished && posting.datePublished !== blog.datePublished)
    throw new Error(
      `BlogPosting publication date is mismatched for ${blog.slug}.`,
    );
  if (blog.dateModified && posting.dateModified !== blog.dateModified)
    throw new Error(
      `BlogPosting modification date is mismatched for ${blog.slug}.`,
    );
  if (blog.representativeImage && posting.image !== blog.representativeImage)
    throw new Error(
      `BlogPosting representative image is mismatched for ${blog.slug}.`,
    );
  const servicePath = topics.articles[blog.slug].servicePath;
  const serviceFile = join(dist, servicePath.slice(1), "index.html");
  const serviceDocument = new JSDOM(await readFile(serviceFile, "utf8")).window
    .document;
  const mappedProjects = [
    ...serviceDocument.querySelectorAll('a[href^="/projects/"]'),
  ].map((anchor) => anchor.getAttribute("href"));
  if (
    mappedProjects.some(
      (href) =>
        ![...document.querySelectorAll("a[href]")].some(
          (anchor) => anchor.getAttribute("href") === href,
        ),
    )
  )
    throw new Error(`Related project links are missing from ${blog.slug}.`);
  if (bytes.byteLength < 15000)
    throw new Error(
      `Article initial HTML appears incomplete for ${blog.slug}.`,
    );
  const text = document.body.textContent ?? "";
  if (/Ã¢|Ã‚|â€™|â€”|Â·/.test(text))
    throw new Error(`Mojibake detected in rendered article ${blog.slug}.`);
}
const servicePages = urls.filter((url) =>
  new URL(url).pathname.startsWith("/services/"),
);
if (servicePages.length !== 7)
  throw new Error(
    `Expected seven service landing pages, found ${servicePages.length}.`,
  );
for (const url of servicePages) {
  const parsedUrl = new URL(url);
  const document = new JSDOM(
    await readFile(
      join(
        dist,
        ...parsedUrl.pathname.split("/").filter(Boolean),
        "index.html",
      ),
      "utf8",
    ),
  ).window.document;
  const headings = [...document.querySelectorAll("h2")].map((heading) =>
    heading.textContent?.trim(),
  );
  for (const heading of [
    "Potential deliverables",
    "Scope, handover and quote factors",
    "Technical focus",
    "Related portfolio work",
    "Related guides",
    "Frequently asked questions",
  ]) {
    if (!headings.includes(heading))
      throw new Error(
        `Service page ${parsedUrl.pathname} is missing the ${heading} section.`,
      );
  }
  if (
    !document.querySelector("main h1") ||
    !document.querySelectorAll("details summary").length ||
    !document.querySelector('a[href="/contact"]')
  )
    throw new Error(
      `Service page ${parsedUrl.pathname} is missing its FAQ, contact CTA or H1.`,
    );
  if (
    !document.querySelector("section h2") ||
    ![...document.querySelectorAll('a[href^="/blogs/"]')].length
  )
    throw new Error(
      `Service page ${parsedUrl.pathname} is missing relevant article links.`,
    );
  const serviceSlug = parsedUrl.pathname.split("/").at(-1);
  const projectHrefs = [
    ...document.querySelectorAll('a[href^="/projects/"]'),
  ].map((anchor) => anchor.getAttribute("href"));
  const expectedArticles = Object.entries(topics.articles)
    .filter(([, entry]) => entry.servicePath === parsedUrl.pathname)
    .map(([slug]) => `/blogs/${slug}`);
  if (
    expectedArticles.some(
      (href) =>
        ![...document.querySelectorAll("a[href]")].some(
          (anchor) => anchor.getAttribute("href") === href,
        ),
    )
  )
    throw new Error(
      `Service page ${parsedUrl.pathname} is missing a taxonomy-linked article.`,
    );
  if (!projectHrefs.length)
    throw new Error(
      `Service page ${parsedUrl.pathname} is missing a mapped portfolio case study.`,
    );
  for (const projectHref of new Set(projectHrefs)) {
    const projectSlug = projectHref.split("/").at(-1);
    const projectDocument = new JSDOM(
      await readFile(join(dist, "projects", projectSlug, "index.html"), "utf8"),
    ).window.document;
    if (
      ![...projectDocument.querySelectorAll("a[href]")].some(
        (anchor) => anchor.getAttribute("href") === `/services/${serviceSlug}`,
      )
    )
      throw new Error(
        `Portfolio project ${projectSlug} does not link back to ${parsedUrl.pathname}.`,
      );
  }
}
const editorialChecks = [
  {
    slug: "custom-shopify-app-development",
    phrases: [
      "When to build a custom Shopify app",
      "distribution model",
      "public distribution requires Shopify review",
    ],
    links: ["https://shopify.dev/docs/apps/launch/distribution"],
  },
  {
    slug: "shopify-custom-theme-development",
    phrases: [
      "custom Shopify theme vs premium theme",
      "Online Store 2.0",
      "sections, blocks and JSON templates",
    ],
    links: ["https://shopify.dev/docs/storefronts/themes/architecture"],
  },
  {
    slug: "shopify-custom-payment-gateway-integration",
    phrases: [
      "Can you add a custom payment gateway to Shopify?",
      "approved Payments Partners",
      "eligible Shopify Plus merchants",
      "applications are paused until March 1, 2027",
      "not a guaranteed reopening date",
      "invitation-only",
      "28 December 2026",
      "merchant eligibility and provider availability",
    ],
    links: [
      "https://shopify.dev/docs/apps/build/payments",
      "https://shopify.dev/docs/apps/build/payments/payments-extension-review",
      "https://shopify.dev/docs/api/functions/2026-04/payment-customization",
      "https://help.shopify.com/en/manual/payments/manual-payments/",
    ],
  },
  {
    slug: "woocommerce-to-shopify-migration",
    phrases: [
      "WooCommerce to Shopify migration checklist",
      "customer passwords cannot be migrated",
      "historical orders cannot be imported with a CSV file",
    ],
    links: [
      "https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce/",
      "https://help.shopify.com/en/manual/customers/customer-accounts",
    ],
  },
];
for (const check of editorialChecks) {
  const document = new JSDOM(
    await readFile(join(dist, "blogs", check.slug, "index.html"), "utf8"),
  ).window.document;
  if (
    check.slug === "shopify-custom-payment-gateway-integration" &&
    !document.querySelector('a[href="/services/shopify-payment-integration"]')
  )
    throw new Error(
      "The payment article is missing its internal service link.",
    );
  const bodyText = (document.querySelector("main")?.textContent ?? "")
    .replace(/\s+/g, " ")
    .toLowerCase();
  for (const phrase of check.phrases)
    if (!bodyText.includes(phrase.toLowerCase()))
      throw new Error(
        `P0 article ${check.slug} is missing verified content: ${phrase}.`,
      );
  if (/claim free website audit|\b[56]\+ years of experience/i.test(bodyText))
    throw new Error(
      `Article ${check.slug} contains an unverified experience claim or free-audit offer.`,
    );
  for (const href of check.links)
    if (
      ![...document.querySelectorAll("a[href]")].some(
        (anchor) => anchor.href === href,
      )
    )
      throw new Error(
        `P0 article ${check.slug} is missing its official source link: ${href}.`,
      );
  const schema = JSON.parse(
    document.getElementById("page-structured-data")?.textContent || "{}",
  );
  if (schema["@graph"]?.some((entity) => entity["@type"] === "FAQPage"))
    throw new Error(
      `P0 article ${check.slug} incorrectly advertises FAQ rich-result structured data.`,
    );
}
for (const url of [
  "/services/shopify-development",
  "/services/shopify-theme-development",
  "/services/shopify-app-development",
  "/services/shopify-payment-integration",
  "/services/shopify-migration",
]) {
  const document = new JSDOM(
    await readFile(join(dist, url.slice(1), "index.html"), "utf8"),
  ).window.document;
  if (!document.querySelector('a[href="/contact"]'))
    throw new Error(`P0 service page ${url} is missing a contact CTA.`);
}
const paymentService = new JSDOM(
  await readFile(
    join(dist, "services/shopify-payment-integration/index.html"),
    "utf8",
  ),
).window.document.body.textContent.toLowerCase();
for (const phrase of [
  "new payments partner applications are paused until march 1, 2027",
  "not a guaranteed reopening",
  "invitation-only",
  "28 december 2026",
  "eligible shopify plus merchants",
  "provider availability",
])
  if (!paymentService.includes(phrase))
    throw new Error(
      `Payment service is missing current eligibility information: ${phrase}.`,
    );
const home = new JSDOM(await readFile(join(dist, "index.html"), "utf8")).window
  .document;
if (
  !home
    .querySelector("h1")
    ?.textContent?.toLowerCase()
    .includes("freelance shopify") ||
  !home.querySelector('a[href="/services/shopify-development"]')
)
  throw new Error(
    "Homepage is missing its freelance Shopify positioning or service link.",
  );
if (
  new Set(blogs.map((blog) => blog.seoTitle || blog.title)).size !==
  blogs.length
)
  throw new Error("Article titles are not unique.");
if (
  blogs.some((blog) =>
    `${blog.title} ${blog.description} ${blog.seoDescription}`.includes(
      "6+ years of experience",
    ),
  )
)
  throw new Error(
    "An unverified years-of-experience claim remains in blog metadata.",
  );
if (
  blogs.some((blog) =>
    /A practical guide by Deepak Sharma|Claim Free Website Audit|[56]\+ years of experience/i.test(
      `${blog.description} ${blog.seoDescription}`,
    ),
  )
)
  throw new Error(
    "Repeated author boilerplate or unsupported experience/audit language remains in article metadata.",
  );
if (
  blogs.some((blog) => (blog.seoDescription || blog.description).length > 160)
)
  throw new Error("An article search description exceeds 160 characters.");

const serviceUrls = Object.values(topics.articles).map(
  (entry) => `${site}${entry.servicePath}`,
);
if (!urlSet.has(`${site}/about`))
  throw new Error("About page is missing from the sitemap.");
const aboutDocument = new JSDOM(
  await readFile(join(dist, "about/index.html"), "utf8"),
).window.document;
if (
  !aboutDocument.querySelector("main h1") ||
  aboutDocument.querySelectorAll('link[rel="canonical"]').length !== 1
)
  throw new Error("About page initial HTML is incomplete.");
const archivePageTwo = new JSDOM(
  await readFile(join(dist, "all-blogs/page/2/index.html"), "utf8"),
  { url: `${site}/all-blogs/page/2` },
).window.document;
if (
  archivePageTwo.querySelector('link[rel="canonical"]')?.href !==
    `${site}/all-blogs/page/2` ||
  archivePageTwo.querySelectorAll("article").length < 1
)
  throw new Error(
    "Page-two archive HTML is incomplete or canonicalized incorrectly.",
  );
for (const url of new Set(serviceUrls)) {
  if (!urlSet.has(url))
    throw new Error(`Service route missing from sitemap: ${url}`);
  const path = new URL(url).pathname;
  const document = new JSDOM(
    await readFile(join(dist, path.slice(1), "index.html"), "utf8"),
  ).window.document;
  if (
    !document.querySelector("main h1") ||
    document.querySelectorAll('link[rel="canonical"]').length !== 1
  )
    throw new Error(`Service initial HTML is incomplete: ${path}`);
  if (
    document.querySelector('meta[name="robots"]')?.content.includes("noindex")
  )
    throw new Error(`Service route unexpectedly noindexed: ${path}`);
}

const snapshot = JSON.parse(
  await readFile(join(dist, "project-snapshot.json"), "utf8"),
);
const projectsHtml = new JSDOM(
  await readFile(join(dist, "projects/index.html"), "utf8"),
).window.document;
if (
  !projectsHtml.querySelector("main") ||
  projectsHtml.querySelectorAll('a[href^="/projects/"]').length <
    snapshot.length
)
  throw new Error("Project archive initial HTML is missing project links.");
await access(join(dist, "404.html"));
const robots = await readFile(join(dist, "robots.txt"), "utf8");
if (!robots.includes(`${site}/sitemap.xml`))
  throw new Error("Robots file does not point to the generated sitemap.");
console.log(
  `[seo] Verified ${blogs.length} initial article documents, ${new Set(serviceUrls).size} service pages, ${snapshot.length} project records and ${urls.length} unique sitemap URLs.`,
);
