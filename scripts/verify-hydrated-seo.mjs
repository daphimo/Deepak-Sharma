import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { chromium } from "playwright";
import { preview } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const origin = "http://127.0.0.1";
const sitemap = new JSDOM(await readFile(join(dist, "sitemap.xml"), "utf8"), {
  contentType: "text/xml",
}).window.document;
const paths = [...sitemap.querySelectorAll("url > loc")].map((node) => {
  const url = new URL(node.textContent);
  return `${url.pathname}${url.search}`;
});
const previewPath = (path) => {
  const url = new URL(path, "http://127.0.0.1");
  if (url.pathname !== "/" && !url.pathname.endsWith("/"))
    url.pathname += "/";
  return `${url.pathname}${url.search}`;
};
const waitForPublicLayout = (page) =>
  page.waitForFunction(
    () =>
      document.querySelectorAll("[data-public-site-layout]").length === 1 &&
      document.querySelectorAll("[data-public-site-footer]").length === 1,
    undefined,
    { timeout: 10000 },
  );
const server = await preview({
  configFile: join(root, "vite.config.ts"),
  preview: { host: "127.0.0.1", port: 0, strictPort: false },
});
const address = server.httpServer.address();
const baseUrl = `${origin}:${address.port}`;
let browser;

function metadata(document) {
  return {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    ogDescription: document.querySelector('meta[property="og:description"]')
      ?.content,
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
  await page.route("**/_vercel/speed-insights/script.js", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "",
    }),
  );
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400)
      browserErrors.push(`${response.status()} ${response.url()}`);
  });
  for (const path of paths) {
    const response = await page.goto(`${baseUrl}${previewPath(path)}`, {
      waitUntil: "domcontentloaded",
    });
    if (!response?.ok())
      throw new Error(
        `Browser navigation failed (${response?.status() ?? "no response"}) for ${path}.`,
      );
    const staticHtml = await response.text();
    const before = metadata(
      new JSDOM(staticHtml, { url: `${baseUrl}${path}` }).window.document,
    );
    await page.waitForFunction(
      () => Boolean(document.querySelector("main h1")),
      { timeout: 10000 },
    );
    const pathname = new URL(path, baseUrl).pathname;
    const expectsPublicLayout = !["/", "/contact"].includes(pathname);
    await page.waitForFunction(
      (expected) =>
        document.querySelectorAll("[data-public-site-layout]").length ===
          (expected ? 1 : 0) &&
        document.querySelectorAll("[data-public-site-footer]").length ===
          (expected ? 1 : 0),
      expectsPublicLayout,
      { timeout: 10000 },
    );
    await page.waitForTimeout(150);
    const after = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      ogTitle: document.querySelector('meta[property="og:title"]')?.content,
      ogDescription: document.querySelector('meta[property="og:description"]')
        ?.content,
      ogUrl: document.querySelector('meta[property="og:url"]')?.content,
      ogImage: document.querySelector('meta[property="og:image"]')?.content,
      schema: document.getElementById("page-structured-data")?.textContent,
      h1Count: document.querySelectorAll("h1").length,
      publicLayoutCount: document.querySelectorAll("[data-public-site-layout]").length,
      publicFooterCount: document.querySelectorAll("[data-public-site-footer]").length,
    }));
    for (const key of Object.keys(before)) {
      const differs =
        key === "schema"
          ? JSON.stringify(JSON.parse(before[key] || "null")) !==
            JSON.stringify(JSON.parse(after[key] || "null"))
          : before[key] !== after[key];
      if (differs)
        throw new Error(`Metadata hydration mismatch for ${path}: ${key}.`);
    }
    if (!after.title || !after.description || !after.canonical || !after.schema)
      throw new Error(`Hydrated metadata is incomplete for ${path}.`);
    if (after.h1Count !== 1)
      throw new Error(
        `Hydration changed the page to ${after.h1Count} H1 elements for ${path}.`,
      );
    if (
      after.publicLayoutCount !== (expectsPublicLayout ? 1 : 0) ||
      after.publicFooterCount !== (expectsPublicLayout ? 1 : 0)
    )
      throw new Error(
        `Public layout or footer count is wrong on ${path}: layout=${after.publicLayoutCount}, footer=${after.publicFooterCount}.`,
      );
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${baseUrl}${previewPath("/resources")}`, {
    waitUntil: "domcontentloaded",
  });
  await waitForPublicLayout(page);
  const activeResourcesLink = page.getByRole("link", {
    name: "Resources",
    exact: true,
  }).first();
  const hoveredWorkLink = page.getByRole("link", {
    name: "Work",
    exact: true,
  }).first();
  const pseudoState = (locator) =>
    locator.evaluate((element) => {
      const style = getComputedStyle(element, "::after");
      const scale = style.scale === "none" ? 1 : Number.parseFloat(style.scale);
      const originX = Number.parseFloat(style.transformOrigin);
      return {
        scale,
        originAtRight: originX >= element.getBoundingClientRect().width * 0.9,
      };
    });
  if ((await pseudoState(activeResourcesLink)).scale < 0.99)
    throw new Error("The active navigation underline is not permanently visible.");
  await hoveredWorkLink.hover();
  await page.waitForTimeout(360);
  if ((await pseudoState(hoveredWorkLink)).scale < 0.99)
    throw new Error("The hovered navigation underline did not grow to full width.");
  if ((await pseudoState(activeResourcesLink)).scale < 0.99)
    throw new Error("Hovering another item hid the active navigation underline.");
  await page.mouse.move(1240, 700);
  await page.waitForTimeout(70);
  const leavingUnderline = await pseudoState(hoveredWorkLink);
  if (leavingUnderline.scale >= 0.99 || !leavingUnderline.originAtRight)
    throw new Error("The navigation underline did not begin retracting from its right edge.");
  await page.waitForTimeout(300);
  if ((await pseudoState(activeResourcesLink)).scale < 0.99)
    throw new Error("The active navigation underline disappeared after another item was hovered.");

  if (browserErrors.length)
    throw new Error(
      `Browser errors during hydrated route checks: ${browserErrors.slice(0, 10).join(" | ")}`,
    );
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  const resourceHubPaths = [
    "/resources",
    "/resources/free-code",
    "/resources/guides",
    "/resources/tools",
    "/resources/instructions",
    "/resources/guides/install-shopify-liquid-sections",
    "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
    "/resources/free-code/wishlist-app",
  ];
  const mobilePaths = [
    "/",
    "/services/shopify-development",
    "/services/shopify-theme-development",
    "/services/shopify-app-development",
    "/services/shopify-payment-integration",
    "/services/shopify-migration",
    "/blogs/custom-shopify-app-development",
    "/blogs/shopify-custom-theme-development",
    "/blogs/shopify-custom-payment-gateway-integration",
    "/blogs/woocommerce-to-shopify-migration",
    ...resourceHubPaths,
    "/resources/shopify-liquid-sections",
    "/resources/shopify-redirect-validator",
  ];
  for (const path of mobilePaths) {
    await mobilePage.goto(`${baseUrl}${previewPath(path)}`, {
      waitUntil: "domcontentloaded",
    });
    await mobilePage.waitForFunction(
      () => Boolean(document.querySelector("main h1")),
      { timeout: 10000 },
    );
    const width = await mobilePage.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    if (width.document > width.viewport + 1)
      throw new Error(
        `Mobile layout overflows by ${width.document - width.viewport}px at ${path}.`,
      );
  }
  const noJsContext = await browser.newContext({
    javaScriptEnabled: false,
    serviceWorkers: "block",
    viewport: { width: 1280, height: 800 },
  });
  const noJsPage = await noJsContext.newPage();
  for (const path of ["/", ...mobilePaths.slice(1)]) {
    const response = await noJsPage.goto(`${baseUrl}${previewPath(path)}`, {
      waitUntil: "domcontentloaded",
    });
    if (!response?.ok() || !(await noJsPage.locator("main h1").count()))
      throw new Error(
        `Primary content is not present without JavaScript on ${path}.`,
      );
  }
  await noJsContext.close();

  for (const width of [320, 375, 768, 1280]) {
    await mobilePage.setViewportSize({ width, height: 900 });
    for (const path of [
      ...resourceHubPaths,
      "/resources/shopify-liquid-sections",
      "/resources/shopify-redirect-validator",
    ]) {
      await mobilePage.goto(`${baseUrl}${previewPath(path)}`, {
        waitUntil: "domcontentloaded",
      });
      const dimensions = await mobilePage.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      if (dimensions.document > dimensions.viewport + 1)
        throw new Error(`Resource layout overflows at ${width}px on ${path}.`);
    }
  }
  await mobilePage.goto(`${baseUrl}${previewPath("/resources/shopify-liquid-sections")}`, {
    waitUntil: "domcontentloaded",
  });
  await waitForPublicLayout(mobilePage);
  const faqSummary = mobilePage
    .locator("summary")
    .filter({ hasText: "How does this pattern open?" });
  await faqSummary.focus();
  await mobilePage.keyboard.press("Space");
  if (!(await faqSummary.locator("..").evaluate((element) => element.open)))
    throw new Error("FAQ preview did not open from the keyboard.");
  await mobilePage.emulateMedia({ reducedMotion: "reduce" });

  const liquidAsset = await page.request.get(
    `${baseUrl}/resources/shopify-liquid-sections/responsive-image-text.liquid`,
  );
  if (
    !liquidAsset.ok() ||
    (await liquidAsset.text()).trim() !==
      (
        await readFile(
          join(root, "src/resources/liquid/responsive-image-text.liquid"),
          "utf8",
        )
      ).trim()
  )
    throw new Error(
      "Liquid source download is missing or differs from source in the local preview.",
    );
  const validatorAsset = await page.request.get(
    `${baseUrl}/resources/shopify-redirect-validator/blank-shopify-redirects.csv`,
  );
  if (
    !validatorAsset.ok() ||
    (await validatorAsset.text()).trim() !==
      (
        await readFile(
          join(
            root,
            "src/resources/redirect-validator/blank-shopify-redirects.csv",
          ),
          "utf8",
        )
      ).trim()
  )
    throw new Error(
      "CSV template download is missing or differs from source in the local preview.",
    );
  const scopedLicense = await page.request.get(
    `${baseUrl}/resources/shopify-liquid-sections/LICENSE-MIT.md`,
  );
  if (
    !scopedLicense.ok() ||
    (await scopedLicense.text()).trim() !==
      (
        await readFile(join(root, "src/resources/LICENSE-MIT.md"), "utf8")
      ).trim()
  )
    throw new Error(
      "The scoped MIT license download is missing or differs from its source.",
    );

  await page.goto(`${baseUrl}${previewPath("/resources/shopify-liquid-sections")}`, {
    waitUntil: "domcontentloaded",
  });
  await waitForPublicLayout(page);
  await page.locator("details").first().locator("summary").click();
  const liquidDownloadPromise = page.waitForEvent("download", {
    timeout: 10000,
  });
  await page.getByRole("link", { name: "Download .liquid" }).first().click();
  const liquidDownload = await liquidDownloadPromise;
  if (liquidDownload.suggestedFilename() !== "responsive-image-text.liquid")
    throw new Error(
      "The Liquid download link did not provide its expected filename.",
    );
  const downloadedLiquid = await liquidDownload.path();
  if (
    !downloadedLiquid ||
    !(await readFile(downloadedLiquid)).equals(
      await readFile(
        join(root, "src/resources/liquid/responsive-image-text.liquid"),
      ),
    )
  )
    throw new Error(
      "The browser-downloaded Liquid file differs from the original source.",
    );
  try {
    await context.grantPermissions(["clipboard-read", "clipboard-write"], {
      origin: baseUrl,
    });
  } catch {
    // The UI fallback is checked below if this browser cannot grant clipboard access.
  }
  await page.getByRole("button", { name: "Copy source" }).first().click();
  await page.waitForFunction(
    () =>
      document.body.textContent?.includes("Responsive image with text source copied.") ||
      document.body.textContent?.includes("Clipboard access was unavailable. Use the download link below the source."),
  );
  const copyFallbackVisible = await page
    .getByText("Clipboard access was unavailable. Use the download link below the source.")
    .count();
  if (!copyFallbackVisible) {
    const copiedSource = await page.evaluate(() =>
      navigator.clipboard.readText(),
    );
    const normalizeLines = (value) => value.trim().replace(/\r\n?/g, "\n");
    const expectedSource = await readFile(
      join(root, "src/resources/liquid/responsive-image-text.liquid"),
      "utf8",
    );
    if (normalizeLines(copiedSource) !== normalizeLines(expectedSource))
      throw new Error(
        "The copied Liquid source differs from the original source after normalizing line endings.",
      );
  }

  const wishlistGuidePath =
    "/resources/guides/how-to-add-wishlist-in-shopify-for-free";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(`${baseUrl}${previewPath(wishlistGuidePath)}`, {
    waitUntil: "domcontentloaded",
  });
  await waitForPublicLayout(page);
  const accountMode = page.getByRole("button", { name: "Customer account" });
  await accountMode.click();
  if ((await accountMode.getAttribute("aria-pressed")) !== "true")
    throw new Error(
      "The wishlist account mode button did not update aria-pressed.",
    );
  const accountArt = page.locator("svg.wishlist-account-art");
  if (!(await accountArt.count()))
    throw new Error("The account mode workflow drawing did not render.");
  await page.getByRole("button", { name: "Pause motion" }).click();
  if ((await accountArt.getAttribute("data-paused")) !== "true")
    throw new Error(
      "The wishlist workflow pause control did not pause its drawing.",
    );
  await page.emulateMedia({ reducedMotion: "reduce" });
  if (
    (await accountArt
      .locator(".wishlist-account-flow")
      .evaluate((element) => getComputedStyle(element).animationName)) !==
    "none"
  )
    throw new Error(
      "The account workflow animation did not respect reduced motion.",
    );
  await page.emulateMedia({ reducedMotion: "no-preference" });

  await page
    .getByRole("searchbox", { name: "Find a file by path" })
    .fill("assets/wishlist-sync.js");
  if ((await page.getByText("1 file", { exact: true }).count()) !== 1)
    throw new Error(
      "Wishlist source search did not return exactly one matching file.",
    );
  const syncDisclosure = page
    .locator("details")
    .filter({ hasText: "assets/wishlist-sync.js" });
  const syncSummary = syncDisclosure.locator("summary");
  await syncSummary.focus();
  await page.keyboard.press("Space");
  if (!(await syncDisclosure.evaluate((element) => element.open)))
    throw new Error(
      "The maintained wishlist sync source did not open from the keyboard.",
    );
  const syncSourcePath = join(
    root,
    "src/resources/wishlist/source/assets/wishlist-sync.js",
  );
  const syncSource = await readFile(syncSourcePath, "utf8");
  if ((await syncDisclosure.locator("pre code").textContent()) !== syncSource)
    throw new Error(
      "The displayed wishlist sync source differs from the maintained source file.",
    );
  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: baseUrl,
  });
  await syncDisclosure.getByRole("button", { name: "Copy full file" }).click();
  const copiedWishlistSource = await page.evaluate(() =>
    navigator.clipboard.readText(),
  );
  const normalizeWishlistLines = (value) =>
    value.trim().replace(/\r\n?/g, "\n");
  if (
    normalizeWishlistLines(copiedWishlistSource) !==
    normalizeWishlistLines(syncSource)
  )
    throw new Error(
      "The wishlist source copy control returned different file contents.",
    );
  const syncDownloadPromise = page.waitForEvent("download", { timeout: 10000 });
  await syncDisclosure.getByRole("link", { name: "Download file" }).click();
  const syncDownload = await syncDownloadPromise;
  const syncDownloadPath = await syncDownload.path();
  if (
    syncDownload.suggestedFilename() !== "wishlist-sync.js" ||
    !syncDownloadPath ||
    !(await readFile(syncDownloadPath)).equals(await readFile(syncSourcePath))
  )
    throw new Error(
      "The maintained wishlist sync download differs from its source file.",
    );
  await page
    .getByRole("searchbox", { name: "Find a file by path" })
    .fill("no-such-file");
  if (
    !(await page
      .getByText("No files match. Clear the search to see all files.")
      .count())
  )
    throw new Error("Wishlist source search did not show its empty state.");
  const checklist = page.getByRole("checkbox", {
    name: /Heart state and count update/,
  });
  await checklist.check();
  if (!(await checklist.isChecked()))
    throw new Error(
      "The local wishlist verification checklist did not respond.",
    );
  const accountProxyLink = page.getByRole("link", {
    name: "Wishlist app repository",
  });
  if (
    (await accountProxyLink.getAttribute("href")) !==
    "https://github.com/daphimo/wishlist-app"
  )
    throw new Error("The wishlist guide repository link is incorrect.");
  if (
    (await page
      .locator("a[href^='https://github.com/daphimo/Cocopoco']")
      .count()) !== 1
  )
    throw new Error("The Cocopoco theme repository link is missing.");

  const wishlistAppPath = "/resources/free-code/wishlist-app";
  const wishlistRequests = [];
  const captureWishlistRequest = (request) => {
    if (request.url().includes("/apps/wishlist")) wishlistRequests.push(request.url());
  };
  page.on("request", captureWishlistRequest);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(`${baseUrl}${previewPath(wishlistAppPath)}`, { waitUntil: "domcontentloaded" });
  await waitForPublicLayout(page);
  const apiGroup = page.getByRole("group", { name: "API example" });
  for (const [label, response] of [
    ["Read", /200 OK · Synthetic customer/],
    ["Write", /200 OK · Synthetic write/],
    ["Conflict", /409 Conflict · Synthetic stale revision/],
    ["Guest", /401 Unauthorized · Synthetic guest/],
  ]) {
    const example = apiGroup.getByRole("button", { name: label });
    await example.click();
    if ((await example.getAttribute("aria-pressed")) !== "true" || !(await page.getByText(response).count()))
      throw new Error(`Wishlist API explorer did not show the local synthetic ${label.toLowerCase()} response.`);
  }
  const architecture = page.locator("svg.wishlist-app-architecture");
  if (!(await architecture.count())) throw new Error("Wishlist app architecture diagram did not render.");
  await page.getByRole("button", { name: "Pause motion" }).click();
  if (!(await architecture.evaluate((element) => element.classList.contains("is-paused"))))
    throw new Error("Wishlist app architecture pause control did not pause animation.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  if ((await architecture.locator(".request-path").first().evaluate((element) => getComputedStyle(element).animationName)) !== "none")
    throw new Error("Wishlist app architecture did not respect reduced motion.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("#local-setup details").first().locator("summary").click();
  const setupDownloadPromise = page.waitForEvent("download", { timeout: 10000 });
  await page.locator("#local-setup").getByRole("link", { name: "Download" }).click();
  const setupDownload = await setupDownloadPromise;
  const setupDownloadPath = await setupDownload.path();
  if (setupDownload.suggestedFilename() !== "setup.sh" || !setupDownloadPath || !(await readFile(setupDownloadPath)).equals(await readFile(join(root, "src/resources/wishlist-app/examples/setup.sh"))))
    throw new Error("Wishlist app setup download differs from the reference example.");
  page.off("request", captureWishlistRequest);
  if (wishlistRequests.length) throw new Error("Wishlist API explorer made a request to the app proxy.");

  await page.goto(`${baseUrl}${previewPath("/resources/shopify-redirect-validator")}`, {
    waitUntil: "domcontentloaded",
  });
  await waitForPublicLayout(page);
  await page.getByRole("button", { name: "Load synthetic QA sample" }).click();
  await page.getByText("REDIRECT_LOOP", { exact: true }).first().waitFor();
  await page.getByRole("button", { name: "Errors", exact: true }).click();
  if ((await page.locator("tbody tr").count()) !== 6)
    throw new Error(
      "The Errors filter did not show the six synthetic error rows.",
    );
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByLabel("Search rows").fill("bad-target");
  if ((await page.locator("tbody tr").count()) !== 1)
    throw new Error("The row search did not narrow the synthetic sample.");
  await page.getByLabel("Search rows").clear();
  const submittedDataRequests = [];
  page.on("request", (request) => {
    if (
      `${request.url()} ${request.postData() || ""}`.includes(
        "/private-mapping",
      )
    )
      submittedDataRequests.push(request.url());
  });
  await page
    .getByLabel("Or paste CSV text")
    .fill("Redirect from,Redirect to\n/private-mapping,/private-target");
  if (submittedDataRequests.length)
    throw new Error("Redirect mapping input was sent in an HTTP request.");

  const serviceWorkerContext = await browser.newContext({
    serviceWorkers: "allow",
  });
  const serviceWorkerPage = await serviceWorkerContext.newPage();
  await serviceWorkerPage.goto(
    `${baseUrl}${previewPath("/resources/shopify-redirect-validator")}`,
    { waitUntil: "domcontentloaded" },
  );
  await waitForPublicLayout(serviceWorkerPage);
  await serviceWorkerPage.waitForFunction(
    () => Boolean(navigator.serviceWorker?.controller),
    { timeout: 10000 },
  );
  const workerStatus = await serviceWorkerPage.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    return {
      controlled: Boolean(navigator.serviceWorker.controller),
      active: Boolean(registration.active),
      script: registration.active?.scriptURL,
    };
  });
  if (
    !workerStatus.controlled ||
    !workerStatus.active ||
    !workerStatus.script?.endsWith("/sw.js")
  )
    throw new Error(
      "The production service worker did not activate and control the resource route in the local build.",
    );
  const cachedNavigation = await serviceWorkerPage.reload({
    waitUntil: "domcontentloaded",
  });
  if (
    !cachedNavigation?.ok() ||
    !(await serviceWorkerPage.locator("main h1").count())
  )
    throw new Error(
      "The resource route did not remain available after service-worker-controlled navigation.",
    );
  await serviceWorkerContext.close();

  console.log(
    `[seo] Hydrated metadata matches all ${paths.length} sitemap routes; mobile layout and JavaScript-disabled primary content pass on ${mobilePaths.length} representative routes. Service worker activated and controlled a second navigation.`,
  );
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
