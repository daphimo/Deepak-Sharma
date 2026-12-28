import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import { usePageSeo } from "../lib/seo";
import { WishlistAppArchitecture } from "./animations/WishlistAppArchitecture";
import { ResourceLink, ResourceShell } from "./shared/ResourceShell";

const resource = DEVELOPER_RESOURCES.wishlistApp;
const RESOURCE_PATH = resource.path;
const SOURCE_FILES = import.meta.glob("./wishlist-app/examples/**/*", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;
const examples = Object.fromEntries(
  Object.entries(SOURCE_FILES).map(([path, source]) => [
    path.replace(/^\.\/wishlist-app\/examples\//, ""),
    source,
  ]),
);
const getResponse = JSON.parse(examples["get-response.json"]);
const postRequest = JSON.parse(examples["post-request.json"]);
const conflictResponse = JSON.parse(examples["conflict.json"]);

const contents = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "requirements", label: "Requirements" },
  { id: "local-setup", label: "Local setup" },
  { id: "configuration", label: "Configuration" },
  { id: "api-reference", label: "API reference" },
  { id: "security", label: "Security" },
  { id: "deployment", label: "Deployment" },
  { id: "quality-checks", label: "Quality checks" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "related-resources", label: "Related resources" },
];

type ApiCaseId = "read" | "write" | "conflict" | "guest";
const apiCases: Record<
  ApiCaseId,
  { label: string; method: string; request: unknown; response: unknown; status: string }
> = {
  read: {
    label: "Read",
    method: "GET /apps/wishlist",
    request: null,
    response: getResponse,
    status: "200 OK · Synthetic customer",
  },
  write: {
    label: "Write",
    method: "POST /apps/wishlist",
    request: postRequest,
    response: {
      success: true,
      authenticated: true,
      wishlist: ["linen-shirt", "canvas-bag"],
      revision: "new-example-digest",
    },
    status: "200 OK · Synthetic write",
  },
  conflict: {
    label: "Conflict",
    method: "POST /apps/wishlist",
    request: {
      wishlist: ["canvas-bag"],
      revision: "stale-example-digest",
    },
    response: conflictResponse,
    status: "409 Conflict · Synthetic stale revision",
  },
  guest: {
    label: "Guest",
    method: "POST /apps/wishlist",
    request: { wishlist: ["linen-shirt"] },
    response: {
      success: false,
      error: {
        code: "AUTHENTICATION_REQUIRED",
        message: "Customer authentication is required.",
      },
    },
    status: "401 Unauthorized · Synthetic guest",
  },
};

function exampleDownloadPath(filename: string) {
  return `${RESOURCE_PATH}/examples/${filename}`;
}

function CodeSample({
  title,
  source,
  download,
}: {
  title: string;
  source: string;
  download?: string;
}) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(source);
      } else {
        const field = document.createElement("textarea");
        field.value = source;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      setMessage("Copied.");
    } catch {
      setMessage("Copy was unavailable. Select the code below or download the file.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#343830] bg-[#11120f]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#343830] px-4 py-2">
        <span className="break-all font-mono text-xs text-white/55">{title}</span>
        <div className="flex items-center gap-3">
          {download && (
            <a
              href={exampleDownloadPath(download)}
              download
              className="min-h-10 inline-flex items-center text-xs text-[#c6ff3d] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
            >
              Download
            </a>
          )}
          <button
            type="button"
            onClick={() => void copy()}
            className="min-h-10 rounded-md border border-[#343830] px-3 text-xs text-[#c6ff3d] hover:border-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
          >
            Copy
          </button>
        </div>
      </div>
      <pre className="max-h-[30rem] overflow-auto p-4 text-xs leading-6 text-[#e6f9ae] sm:text-sm"><code>{source}</code></pre>
      <p role="status" aria-live="polite" className="min-h-5 px-4 pb-2 text-xs text-white/55">{message}</p>
    </div>
  );
}

export default function WishlistAppResourcePage() {
  const [activeCase, setActiveCase] = useState<ApiCaseId>("read");
  const [motionPaused, setMotionPaused] = useState(false);
  const [activeSection, setActiveSection] = useState(contents[0].id);
  const prefersReducedMotion = useReducedMotion();
  const apiExample = apiCases[activeCase];
  const motionStopped = motionPaused || Boolean(prefersReducedMotion);

  usePageSeo({
    path: RESOURCE_PATH,
    title: resource.title,
    description: resource.description,
  });

  const requestText = useMemo(
    () => apiExample.request === null ? "No request body" : JSON.stringify(apiExample.request, null, 2),
    [apiExample],
  );
  const responseText = useMemo(
    () => JSON.stringify(apiExample.response, null, 2),
    [apiExample],
  );

  useEffect(() => {
    const targets = contents
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => Boolean(target));
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-100px 0px -60% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <ResourceShell crumbs={[
      { label: "Resources", to: "/resources" },
      { label: "Free Code", to: "/resources/free-code" },
      { label: "Wishlist App" },
    ]}>
      <article className="mx-auto max-w-6xl">
        <header className="grid items-start gap-8 pb-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">Free Code · Shopify app</p>
            <h1 className="mt-4 text-5xl leading-[0.98] font-medium tracking-[-0.055em] sm:text-6xl lg:text-7xl">Wishlist App</h1>
            <p className="mt-6 max-w-[66ch] text-lg leading-8 text-white/70">A Shopify backend for saving signed-in customers’ wishlists in a customer metafield. Connect it to a storefront through a signed app proxy to retrieve saved products across devices.</p>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies"><span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">TypeScript</span><span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">React Router</span><span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">Prisma</span><span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">Admin GraphQL</span></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={resource.repository} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-[#c6ff3d] px-4 text-sm font-semibold text-[#0b0c0b] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]">View GitHub repository <span aria-hidden="true" className="ml-2">↗</span></a>
              <a href="#local-setup" className="inline-flex min-h-11 items-center rounded-lg border border-[#343830] px-4 text-sm text-[#f1efe8] hover:border-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]">Start setup <span aria-hidden="true" className="ml-2">↓</span></a>
            </div>
          </div>
          <aside aria-label="Resource details" className="rounded-xl border border-[#343830] bg-[#151713] p-5 lg:mt-1">
            <p className="text-xs tracking-[0.14em] text-white/55 uppercase">Resource details</p>
            <dl className="mt-2 divide-y divide-[#343830] text-sm">
              {[["Type", resource.kind], ["Storage", resource.storage], ["Proxy", resource.proxy], ["Runtime", resource.runtime]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3"><dt className="text-white/55">{label}</dt><dd className="m-0 text-right text-[#f1efe8]">{value}</dd></div>)}
            </dl>
          </aside>
        </header>

        <div className="grid items-start gap-9 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <aside aria-label="On this page" className="top-20 border-t border-[#343830] pt-3 lg:sticky">
            <p className="text-xs tracking-[0.12em] text-white/55 uppercase">On this page</p>
            <nav aria-label="Resource contents" className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-1">{contents.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined} className="min-h-9 rounded-sm py-1 text-sm text-white/60 underline decoration-transparent underline-offset-4 hover:text-[#c6ff3d] hover:decoration-[#c6ff3d] aria-[current=location]:text-[#c6ff3d] aria-[current=location]:decoration-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">{item.label}</a>)}</nav>
            <button type="button" aria-pressed={motionStopped} disabled={Boolean(prefersReducedMotion)} onClick={() => setMotionPaused((paused) => !paused)} className="mt-4 min-h-10 text-xs text-white/65 underline underline-offset-4 hover:text-[#c6ff3d] disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]">{prefersReducedMotion ? "Motion reduced" : motionPaused ? "Resume motion" : "Pause motion"}</button>
          </aside>

          <div className="min-w-0 max-w-[78ch] space-y-12 text-base leading-7 text-white/75">
            <section id="overview" className="scroll-mt-28"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">What the app does</h2><p className="mt-4">The app accepts wishlist requests from a Shopify storefront and stores product handles in the signed-in customer’s <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">custom.wishlist</code> JSON metafield. The storefront owns the heart buttons, product cards and browser UI.</p><p className="mt-3">A browser-only wishlist can work without this backend. Install the app when signed-in customers need account-linked persistence across browsers and devices. This page covers backend setup and the request contract; the <Link to="/resources/guides/how-to-add-wishlist-in-shopify-for-free" className="text-[#c6ff3d] underline underline-offset-4 hover:decoration-[#c6ff3d]">storefront wishlist guide</Link> covers Liquid placement and synchronization. Hosting and Shopify plans may have costs.</p></section>

            <section id="architecture" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Architecture</h2><figure className="mt-4 overflow-hidden rounded-xl border border-[#343830] bg-[#151713]"><div className="bg-[#11140e] p-3"><WishlistAppArchitecture paused={motionStopped} /></div><figcaption className="border-t border-[#343830] px-4 py-3 text-sm text-white/55">Figure 01 · The storefront calls Shopify’s app proxy. The backend reads and writes through Admin GraphQL.</figcaption></figure><ol className="mt-4 list-decimal space-y-2 pl-6"><li>The theme requests <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">/apps/wishlist</code> on the storefront origin.</li><li>Shopify forwards the request to <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">/api/wishlist</code> with signed proxy parameters.</li><li>The app authenticates the proxy and derives the customer from signed <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">logged_in_customer_id</code>.</li><li>Admin GraphQL reads or writes the customer’s <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">custom.wishlist</code> JSON value.</li></ol><p className="mt-3">Prisma’s SQLite session table stores app sessions. Wishlist items live in Shopify customer metafields.</p></section>

            <section id="requirements" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Requirements</h2><ul className="mt-4 list-disc space-y-2 pl-6"><li>Node.js 22.12 or newer and npm.</li><li>Shopify CLI, the configuration associated with your app and access to a development store.</li><li>Permission to install the app and access customer data as Shopify requires.</li><li>A persistent session database for production and an HTTPS app host.</li></ul></section>

            <section id="local-setup" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Local setup</h2><p className="mt-3">Clone the repository and enter its directory. Use the app configuration associated with your Shopify app, not a copied app identifier.</p><CodeSample title="Terminal" source={'git clone https://github.com/daphimo/wishlist-app.git\ncd wishlist-app'} /><div className="mt-5 divide-y divide-[#343830] border-y border-[#343830]">{[
              ["01 · Install and initialize", "Install locked dependencies, generate the Prisma client and apply local session migrations. Start the Shopify development workflow.", "setup.sh"],
              ["02 · Connect the development app", "Follow the Shopify CLI prompts to select the correct app and development store. If this checkout is not linked, use the project configuration link command and review the generated configuration.", "npm run config:link"],
              ["03 · Connect the storefront", "Use the maintained theme sync script and configuration from the companion storefront guide. Confirm that the app proxy path matches the app configuration.", "guide"],
            ].map(([title, description, command]) => <details key={title} className="py-4"><summary className="cursor-pointer font-semibold text-[#f1efe8] marker:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">{title}</summary><p className="mt-3 text-sm leading-6 text-white/65">{description}</p>{command === "setup.sh" ? <div className="mt-3"><CodeSample title="setup.sh" source={examples["setup.sh"]} download="setup.sh" /></div> : command === "guide" ? <ResourceLink className="mt-2" to="/resources/guides/how-to-add-wishlist-in-shopify-for-free">Open storefront wishlist guide<span aria-hidden="true" className="ml-2">→</span></ResourceLink> : <div className="mt-3"><CodeSample title="Terminal" source={command} /></div>}</details>)}</div></section>

            <section id="configuration" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Configuration</h2><p className="mt-3">Configure the server environment variables. Values in this file are placeholders; keep secrets in the host’s secret store and out of source control. The Shopify CLI can supply development values.</p><CodeSample title="server.env.example" source={examples["server.env.example"]} download="server.env.example" /><p className="mt-3 text-sm leading-6 text-white/60">Current server code reads <code className="text-[#e6f9ae]">SHOPIFY_API_KEY</code>, <code className="text-[#e6f9ae]">SHOPIFY_API_SECRET</code>, <code className="text-[#e6f9ae]">SHOPIFY_APP_URL</code> and <code className="text-[#e6f9ae]">SCOPES</code>; <code className="text-[#e6f9ae]">SHOP_CUSTOM_DOMAIN</code> is optional.</p><p className="mt-3 text-sm leading-6 text-white/60">The checked-in app config includes template scopes in addition to <code className="text-[#e6f9ae]">read_customers</code>, <code className="text-[#e6f9ae]">write_customers</code> and <code className="text-[#e6f9ae]">write_app_proxy</code>, which the wishlist integration needs. Review and narrow the actual scope list to the installed app’s requirements. Customer access and protected-data approval depend on Shopify and the target app.</p><h3 className="mt-6 text-xl font-medium text-[#f1efe8]">Proxy and metafield</h3><p className="mt-2">Merge these exact current app settings into the existing TOML configuration; don’t duplicate tables.</p><div className="mt-3"><CodeSample title="proxy-config.toml" source={examples["proxy-config.toml"]} download="proxy-config.toml" /></div><p className="mt-3 text-sm leading-6 text-white/60">Deploy the app configuration and customer metafield definition through the Shopify app workflow. Replace the example app host and credentials for your own environment.</p></section>

            <section id="api-reference" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">API reference</h2><p className="mt-3">These examples illustrate the storefront proxy contract. They use synthetic handles and revisions, update locally, and never call Shopify or a real store.</p><div className="mt-4 rounded-xl border border-[#343830] bg-[#151713] p-4 sm:p-5"><div role="group" aria-label="API example" className="flex flex-wrap gap-2">{(Object.keys(apiCases) as ApiCaseId[]).map((caseId) => <button key={caseId} type="button" aria-pressed={activeCase === caseId} onClick={() => setActiveCase(caseId)} className="min-h-11 rounded-lg border border-[#343830] px-4 text-sm text-white/75 aria-pressed:border-[#c6ff3d] aria-pressed:bg-[#c6ff3d] aria-pressed:text-[#0b0c0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">{apiCases[caseId].label}</button>)}</div><p aria-live="polite" className="mt-4 font-mono text-sm font-semibold text-[#c6ff3d]">{apiExample.method}</p><div className="mt-3 grid gap-3"><CodeSample title="Request body" source={requestText} /><CodeSample title={`Response · ${apiExample.status}`} source={responseText} /></div></div><h3 className="mt-6 text-xl font-medium text-[#f1efe8]">Request fields</h3><div className="mt-3 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr><th className="border-b border-[#343830] p-3 text-[#f1efe8]">Field</th><th className="border-b border-[#343830] p-3 text-[#f1efe8]">Meaning</th></tr></thead><tbody><tr><td className="border-b border-[#343830] p-3 font-mono text-[#e6f9ae]">wishlist</td><td className="border-b border-[#343830] p-3 text-white/60">Array of product handles. The app validates and deduplicates up to 250 entries.</td></tr><tr><td className="border-b border-[#343830] p-3 font-mono text-[#e6f9ae]">revision</td><td className="border-b border-[#343830] p-3 text-white/60">Optional compare digest or null. Send the latest revision to detect stale writes.</td></tr><tr><td className="border-b border-[#343830] p-3 font-mono text-[#e6f9ae]">mode</td><td className="border-b border-[#343830] p-3 text-white/60">Optional <code>replace</code> or <code>merge</code>; replace is the default.</td></tr></tbody></table></div><p className="mt-4 text-sm leading-6 text-white/65">Authenticated GET returns the account state, handles and revision. Guest GET returns HTTP 200 with <code className="text-[#e6f9ae]">authenticated: false</code> and an empty list. Guest POST returns 401. A stale revision or compare-digest race can return 409 with the latest list and revision. The merge mode unions additions and the backend retries one compare-and-swap conflict.</p><p className="mt-3 text-sm leading-6 text-white/65">Bodies are limited to 16 KiB. Handles are product handles, not variant IDs or GIDs. Implemented errors include <code className="text-[#e6f9ae]">AUTHENTICATION_REQUIRED</code>, <code className="text-[#e6f9ae]">FORBIDDEN</code>, <code className="text-[#e6f9ae]">CUSTOMER_NOT_FOUND</code>, validation errors, <code className="text-[#e6f9ae]">PAYLOAD_TOO_LARGE</code>, <code className="text-[#e6f9ae]">WISHLIST_CONFLICT</code>, <code className="text-[#e6f9ae]">METAFIELD_WRITE_FAILED</code>, <code className="text-[#e6f9ae]">SHOPIFY_API_ERROR</code> and <code className="text-[#e6f9ae]">APP_NOT_INSTALLED</code>.</p><div className="mt-4"><CodeSample title="post-request.json" source={examples["post-request.json"]} download="post-request.json" /></div><details className="mt-4 rounded-lg border border-[#343830] p-4"><summary className="cursor-pointer font-medium text-[#f1efe8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Illustrative storefront client</summary><p className="mt-3 text-sm leading-6 text-white/60">This short example illustrates individual same-origin requests only. It does not implement offline reconciliation, stale-cache protection or account switching. Use the maintained sync layer from the storefront guide in production.</p><div className="mt-3"><CodeSample title="storefront-client.js · illustrative only" source={examples["storefront-client.js"]} download="storefront-client.js" /></div></details></section>

            <section id="security" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Security and permissions</h2><ul className="mt-4 list-disc space-y-2 pl-6"><li>Shopify’s app-proxy authentication runs before the handler reads the signed customer ID. A browser-supplied ID is not proof of identity.</li><li>Keep Shopify API secrets and Admin API tokens on the server. Never put them in theme code.</li><li>Review access scopes and protected customer data approval for the target app. Reauthorize when scopes change.</li><li>Validate handles, request size and item count. This implementation limits bodies to 16 KiB and lists to 250 unique handles.</li><li>Use compare-digest revisions for concurrent writes. A write that cannot be safely applied returns a conflict state.</li><li>Review customer-data retention, deletion and required privacy webhooks for the intended distribution.</li></ul><div className="mt-5 rounded-lg border border-[#343830] border-l-[3px] border-l-[#c6ff3d] bg-[#151713] p-5"><h3 className="font-semibold text-[#f1efe8]">Customer data</h3><p className="mt-2">Wishlist values are stored on Shopify customer records. Prisma session storage and customer wishlist data have separate lifecycles.</p></div></section>

            <section id="deployment" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Deployment</h2><p className="mt-3">Run the React Router app on an HTTPS host with the server environment configured. Set the app URL and authentication redirects for that host. Shopify app-configuration deployment and hosting the web service are separate steps.</p><CodeSample title="Build and start" source={'npm run build\nnpm run setup\nnpm run start'} /><p className="mt-3 text-sm leading-6 text-white/60">Run migrations against the intended session database before starting. The checked-in Prisma schema uses SQLite at <code className="text-[#e6f9ae]">file:dev.sqlite</code>. Use persistent storage for a single instance or move to a supported shared session store before scaling.</p><p className="mt-3 text-sm leading-6 text-white/60">Review the supplied Dockerfile before using it: it runs <code className="text-[#e6f9ae]">npm ci --omit=dev</code> before <code className="text-[#e6f9ae]">npm run build</code>, while build tooling such as Vite and React Router development packages are in <code className="text-[#e6f9ae]">devDependencies</code>. This container command was not verified and may lack build tools. Build dependencies must be available in the build stage; keep runtime dependencies and persistent session storage in the final deployment.</p><p className="mt-3 text-sm leading-6 text-white/60">The current local TOML still has an example app URL. Replace it, verify redirect and proxy configuration, deploy the Shopify app config, then deploy the web service and install/reauthorize the app in the target store.</p></section>

            <section id="quality-checks" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Quality checks</h2><p className="mt-3">Run the repository’s checks before release. Unit tests use mocked services and do not establish a live Shopify connection.</p><div className="mt-4"><CodeSample title="checks.sh" source={examples["checks.sh"]} download="checks.sh" /></div><ul className="mt-4 list-disc space-y-2 pl-6"><li>Confirm the proxy and customer metafield configuration match the installed app.</li><li>Check authenticated read/write, guest behavior and a concurrent update in an authorized store.</li><li>Review logs without exposing tokens, signatures or customer data.</li></ul></section>

            <section id="troubleshooting" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Troubleshooting</h2><div className="mt-4 divide-y divide-[#343830] border-y border-[#343830]">{[
              ["403 or customer access denied", "Check app-proxy authentication, app installation, granted customer scopes and protected customer-data access. Inspect server logs without exposing secrets."],
              ["409 wishlist conflict", "Read the latest wishlist and revision from the response. Reconcile the intended changes before retrying."],
              ["503 app not installed", "Confirm the app is installed for the shop and the authenticated proxy context has an Admin API client."],
              ["Session data disappears after restart", "Check the SQLite file location and persistent volume. Multiple instances need an appropriate shared session storage design."],
            ].map(([question, answer]) => <details key={question} className="py-4"><summary className="cursor-pointer font-medium text-[#f1efe8] marker:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">{question}</summary><p className="mt-3 text-sm leading-6 text-white/65">{answer}</p></details>)}</div></section>

            <section id="related-resources" className="scroll-mt-28 border-t border-[#343830] pt-7"><h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">Related resources</h2><div className="mt-4 flex flex-wrap gap-x-6 gap-y-2"><a href={resource.repository} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[#c6ff3d] underline decoration-white/30 underline-offset-4 hover:decoration-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Wishlist app repository<span aria-hidden="true" className="ml-2">↗</span></a><ResourceLink to="/resources/guides/how-to-add-wishlist-in-shopify-for-free">Storefront wishlist guide<span aria-hidden="true" className="ml-2">→</span></ResourceLink><ResourceLink to="/resources/free-code">Browse Free Code<span aria-hidden="true" className="ml-2">→</span></ResourceLink></div><p className="mt-3 text-sm text-white/55">Review repository terms before redistributing source. This resource does not grant a license.</p></section>
          </div>
        </div>
      </article>
    </ResourceShell>
  );
}
