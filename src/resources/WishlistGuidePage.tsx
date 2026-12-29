import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { usePageSeo } from "../lib/seo";
import { AccountWishlistWorkflow } from "./animations/AccountWishlistWorkflow";
import { LocalWishlistWorkflow } from "./animations/LocalWishlistWorkflow";
import { ResourceLink, ResourceShell } from "./shared/ResourceShell";
import { ResourceDisclosure } from "./shared/ResourceDisclosure";

const GUIDE_PATH = "/resources/guides/how-to-add-wishlist-in-shopify-for-free";
const SOURCE_FILES = import.meta.glob("./wishlist/source/**/*", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;
const files = Object.entries(SOURCE_FILES)
  .map(([modulePath, content]) => ({
    path: modulePath.replace(/^\.\/wishlist\/source\//, ""),
    content,
  }))
  .sort((left, right) => left.path.localeCompare(right.path));

const toc = [
  { id: "overview", label: "Overview" },
  { id: "storage-mode", label: "Choose a storage mode" },
  { id: "prerequisites", label: "Prerequisites" },
  { id: "installation", label: "Install the theme files" },
  { id: "source-files", label: "Copy source files" },
  { id: "account-sync", label: "Connect the app" },
  { id: "verification", label: "Verification" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "related", label: "Related code" },
];
const checklistItems = [
  "Heart state and count update when adding and removing.",
  "Wishlist page renders saved products after reload.",
  "Add all uses available variant IDs and opens the cart.",
  "Signed-in list appears in a second browser when sync is enabled.",
  "Logout and account switching do not expose another customer’s list.",
];

function storageDownloadPath(filePath: string) {
  return `${GUIDE_PATH}/source/${filePath}`;
}

export default function WishlistGuidePage() {
  const [mode, setMode] = useState<"local" | "account">("local");
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState<boolean[]>(() =>
    checklistItems.map(() => false),
  );
  const [activeSection, setActiveSection] = useState(toc[0].id);
  const [copyStatus, setCopyStatus] = useState<Record<string, string>>({});
  const prefersReducedMotion = useReducedMotion();

  usePageSeo({
    path: GUIDE_PATH,
    title: "How to Add a Free Wishlist to Shopify | CodeNirmata",
    description:
      "Add a browser-only Shopify wishlist with Liquid and JavaScript, then optionally connect a signed app proxy for customer account sync.",
  });

  const filteredFiles = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return normalized
      ? files.filter((file) =>
          file.path.toLocaleLowerCase().includes(normalized),
        )
      : files;
  }, [query]);

  useEffect(() => {
    const targets = toc
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          )[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const copyFile = async (path: string, value: string) => {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(value);
      setCopyStatus((current) => ({
        ...current,
        [path]: "Copied full file contents.",
      }));
    } catch {
      setCopyStatus((current) => ({
        ...current,
        [path]:
          "Copy was unavailable. Select the code below or download the file.",
      }));
    }
  };

  const description =
    mode === "local"
      ? "The theme stores comma-separated product handles in localStorage under shopify-wishlist. Saved items stay in that browser profile and can disappear when site data is cleared."
      : "The maintained sync layer sends same-origin requests to /apps/wishlist. Shopify signs the app-proxy query; the server derives customer identity and stores handles in the custom.wishlist JSON metafield.";
  const motionStopped = Boolean(prefersReducedMotion) || paused;

  return (
    <ResourceShell
      crumbs={[
        { label: "Resources", to: "/resources" },
        { label: "Guides", to: "/resources/guides" },
        { label: "Shopify Wishlist" },
      ]}
    >
      <article className="mx-auto max-w-6xl">
        <header className="max-w-4xl pb-9">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">
            Developer guide · Shopify themes
          </p>
          <h1 className="mt-5 text-4xl leading-[1.04] font-medium tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            How to Add a Free Wishlist to Shopify
          </h1>
          <p className="mt-6 max-w-[70ch] text-lg leading-8 text-white/70">
            Build a browser-based wishlist with Liquid and JavaScript, then
            connect an optional Shopify app when customers need their saved
            products across devices.
          </p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            <span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">
              Liquid
            </span>
            <span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">
              JavaScript
            </span>
            <span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">
              App proxy
            </span>
            <span className="rounded-full border border-[#343830] px-3 py-1.5 text-xs text-white/70">
              Theme integration
            </span>
          </div>
          <p className="mt-5 max-w-[70ch] text-sm leading-6 text-white/55">
            “Free” describes the code approach. A Shopify plan, domain, hosting
            and operation of the optional app may still have costs.
          </p>
        </header>

        <div className="grid items-start gap-9 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <aside
            aria-label="On this page"
            className="top-20 border-t border-[#343830] pt-3 lg:sticky"
          >
            <p className="text-xs tracking-[0.12em] text-white/55 uppercase">
              On this page
            </p>
            <nav
              className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-1"
              aria-label="Guide contents"
            >
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                  onClick={() => setActiveSection(item.id)}
                  className="min-h-9 rounded-sm py-1 text-sm text-white/60 underline decoration-transparent underline-offset-4 hover:text-[#c6ff3d] hover:decoration-[#c6ff3d] aria-[current=location]:text-[#c6ff3d] aria-[current=location]:decoration-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              aria-pressed={motionStopped}
              disabled={Boolean(prefersReducedMotion)}
              onClick={() => setPaused((value) => !value)}
              className="mt-4 min-h-10 text-xs text-white/65 underline underline-offset-4 hover:text-[#c6ff3d] disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]"
            >
              {prefersReducedMotion
                ? "Motion reduced"
                : paused
                  ? "Resume motion"
                  : "Pause motion"}
            </button>
          </aside>

          <div className="min-w-0 max-w-[78ch] space-y-12 text-base leading-7 text-white/75">
            <section id="overview" className="scroll-mt-28">
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                What you will build
              </h2>
              <p className="mt-4">
                Customers can save products from a heart button, see a count and
                revisit a wishlist page. The theme stores product handles in the
                browser under{" "}
                <code className="break-all rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#e6f9ae]">
                  shopify-wishlist
                </code>
                . A handle is the URL-friendly product identifier, such as{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#e6f9ae]">
                  linen-shirt
                </code>
                .
              </p>
              <p className="mt-3">
                Browser storage works without the app. For signed-in access on
                another device, the optional app stores the customer’s list in a
                Shopify customer metafield.
              </p>
            </section>

            <section
              id="storage-mode"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Choose a storage mode
              </h2>
              <div className="mt-5 rounded-xl border border-[#343830] bg-[#151713] p-4 sm:p-5">
                <div
                  role="group"
                  aria-label="Storage mode"
                  className="flex flex-wrap gap-2"
                >
                  <button
                    type="button"
                    aria-pressed={mode === "local"}
                    onClick={() => setMode("local")}
                    className="min-h-11 rounded-lg border border-[#343830] px-4 text-sm text-white/75 aria-pressed:border-[#c6ff3d] aria-pressed:bg-[#c6ff3d] aria-pressed:text-[#0b0c0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                  >
                    Browser only
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "account"}
                    onClick={() => setMode("account")}
                    className="min-h-11 rounded-lg border border-[#343830] px-4 text-sm text-white/75 aria-pressed:border-[#c6ff3d] aria-pressed:bg-[#c6ff3d] aria-pressed:text-[#0b0c0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                  >
                    Customer account
                  </button>
                </div>
                <div className="mt-4 overflow-hidden rounded-lg border border-[#343830] bg-[#11140e]">
                  {mode === "local" ? (
                    <LocalWishlistWorkflow paused={motionStopped} />
                  ) : (
                    <AccountWishlistWorkflow paused={motionStopped} />
                  )}
                </div>
                <p
                  aria-live="polite"
                  className="mt-3 min-h-14 text-sm leading-6 text-white/65"
                >
                  {description}
                </p>
              </div>
              <p className="mt-4">
                Switch modes to compare the data flow. Account synchronization
                requires the app and a signed Shopify app-proxy request.
              </p>
            </section>

            <section
              id="prerequisites"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Prerequisites
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  A duplicate Shopify theme and access to its code editor.
                </li>
                <li>
                  A product template or card with a Liquid{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    product
                  </code>{" "}
                  object.
                </li>
                <li>
                  For account sync, an installed wishlist app with required
                  customer access and app-proxy configuration.
                </li>
              </ul>
              <div className="mt-5 rounded-lg border border-[#343830] border-l-[3px] border-l-[#c6ff3d] bg-[#151713] p-5">
                <h3 className="font-semibold text-[#f1efe8]">
                  Theme compatibility
                </h3>
                <p className="mt-2">
                  The supplied source files come from the Cocopoco theme.
                  Classes such as{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    page-width
                  </code>
                  ,{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    button
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    visually-hidden
                  </code>{" "}
                  depend on theme styles. Adapt those styles and review the
                  included{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    section-brand-colors
                  </code>{" "}
                  helper before using another theme. These examples do not claim
                  universal theme compatibility.
                </p>
              </div>
            </section>

            <section
              id="installation"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Install the theme files
              </h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6">
                <li>
                  Duplicate your theme. Work on the duplicate and keep the
                  original available for rollback.
                </li>
                <li>
                  Create the files listed in the source library using the exact
                  paths. Copy each complete file into the matching theme
                  directory.
                </li>
                <li>
                  For browser-only mode, insert{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    integration/theme-head.liquid
                  </code>{" "}
                  before{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    &lt;/head&gt;
                  </code>{" "}
                  in{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    layout/theme.liquid
                  </code>
                  . Load each asset once.
                </li>
                <li>
                  Render{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    integration/product-button.liquid
                  </code>{" "}
                  inside the product card or product section. Pass the correct
                  product object, for example{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    card_product
                  </code>{" "}
                  where that variable is used.
                </li>
                <li>
                  Create a Shopify page with handle{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    wishlist
                  </code>{" "}
                  and assign the{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    page.wishlist
                  </code>{" "}
                  template. Add the header link fragment where appropriate.
                </li>
                <li>
                  Preview the duplicate theme. Save and remove a product, reload
                  the page, then open the wishlist page.
                </li>
              </ol>
              <p className="mt-4">
                The integration fragments are insertion examples. Place them in
                the existing layout or section at the described location. The
                remaining files are complete theme files.
              </p>
            </section>

            <section
              id="source-files"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Copy the source files
              </h2>
              <p className="mt-3">
                Expand a file to inspect its complete contents, copy or download
                it. The archived theme files implement browser-only storage. The
                account mode entries below are from the maintained theme
                checkout and its current Shopify app configuration.
              </p>
              <label className="mt-5 grid max-w-sm gap-2 text-sm text-white/70">
                Find a file by path
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter file paths"
                  className="min-h-11 rounded-lg border border-[#343830] bg-[#151713] px-3 text-[#f1efe8] placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                />
              </label>
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-sm text-white/55"
              >
                {filteredFiles.length}{" "}
                {filteredFiles.length === 1 ? "file" : "files"}
              </p>
              <div className="mt-3 divide-y divide-[#343830] border-t border-[#343830]">
                {filteredFiles.map((file) => (
                  <ResourceDisclosure
                    key={file.path}
                    title={file.path}
                    defaultOpen
                    region={false}
                    className="min-w-0 py-3"
                    titleClassName="break-all font-mono text-sm text-[#f1efe8]"
                    panelClassName="min-w-0 pt-3"
                  >
                    <div className="mt-3">
                      <p className="text-xs text-white/50">
                        {file.path === "integration/app-proxy.toml" ||
                        file.path === "integration/app-access-scopes.toml"
                          ? "App configuration"
                          : file.path.startsWith("integration/")
                            ? "Insertion fragment"
                            : "Complete source file"}
                      </p>
                      <div className="my-2 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => void copyFile(file.path, file.content)}
                          className="min-h-10 rounded-lg border border-[#343830] px-3 text-sm text-[#c6ff3d] hover:border-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                        >
                          Copy full file
                        </button>
                        <a
                          className="inline-flex min-h-10 items-center text-sm text-[#c6ff3d] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                          href={storageDownloadPath(file.path)}
                          download
                        >
                          Download file
                        </a>
                      </div>
                      <p
                        role="status"
                        aria-live="polite"
                        className="min-h-5 text-xs text-white/60"
                      >
                        {copyStatus[file.path] || ""}
                      </p>
                      <pre data-lenis-prevent className="max-h-[32rem] w-full min-w-0 max-w-full overscroll-contain overflow-auto rounded-lg border border-[#343830] bg-[#11140e] p-4 text-xs leading-6 text-[#f1efe8] sm:text-sm">
                        <code className="block w-max min-w-full">{file.content}</code>
                      </pre>
                    </div>
                  </ResourceDisclosure>
                ))}
              </div>
              {filteredFiles.length === 0 && (
                <p className="mt-5 rounded-lg border border-[#343830] bg-[#151713] p-5 text-sm text-white/65">
                  No files match. Clear the search to see all files.
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="ml-2 min-h-11 text-[#c6ff3d] underline underline-offset-4"
                  >
                    Clear search
                  </button>
                </p>
              )}
            </section>

            <section
              id="account-sync"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Connect the optional wishlist app
              </h2>
              <p className="mt-4">
                The separate app receives requests at{" "}
                <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                  /apps/wishlist
                </code>
                , which Shopify forwards to{" "}
                <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                  /api/wishlist
                </code>
                . The server verifies the app-proxy signature, then derives the
                customer identity from Shopify’s signed query and reads or
                writes{" "}
                <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                  custom.wishlist
                </code>{" "}
                as JSON. A customer ID in browser JSON is not used for
                authorization.
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>
                  Install and configure the app for the target store. The
                  checked-in local app config has an example application URL, so
                  set the real hosted HTTPS URL and use durable session storage
                  before deployment.
                  The app reads <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">SHOPIFY_API_KEY</code>, <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">SHOPIFY_API_SECRET</code>, <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">SHOPIFY_APP_URL</code> and <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">SCOPES</code> on the server. The checked-in Prisma schema uses <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">file:dev.sqlite</code>; use persistent production session storage or an appropriate session-store change before deployment.
                </li>
                <li>
                  Keep the Admin API token and all app secrets on the app
                  server. Never put them in theme code.
                </li>
                <li>
                  Replace the existing wishlist head integration with{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    integration/account-sync-theme-head.liquid
                  </code>
                  . It loads{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    wishlist.js
                  </code>{" "}
                  before the maintained{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    wishlist-sync.js
                  </code>{" "}
                  and exposes a Liquid customer value only as a local cache
                  boundary.
                </li>
                <li>
                  Keep the proxy path aligned with the app TOML fragment. The
                  app uses{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    read_customers
                  </code>
                  ,{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    write_customers
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-white/10 px-1 text-sm text-[#e6f9ae]">
                    write_app_proxy
                  </code>
                  ; its checked-in TOML also declares product/metaobject
                  template scopes that should be reviewed. Customer
                  protected-data access and applicable privacy/webhook
                  requirements must be addressed for the store.
                </li>
                <li>
                  Test first login, account reload, offline changes, sign out
                  and switching to a different customer. Same-customer data can
                  be fetched on another device after sign-in; browser-only guest
                  items remain in their original browser profile.
                </li>
              </ol>
              <div className="mt-5 rounded-lg border border-[#343830] border-l-[3px] border-l-[#c6ff3d] bg-[#151713] p-5">
                <h3 className="font-semibold text-[#f1efe8]">
                  How the maintained sync layer behaves
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>
                    It migrates an unowned guest list only on the first verified
                    login in that browser.
                  </li>
                  <li>
                    Later loads treat the server list as authoritative, except
                    for a same-customer pending delta.
                  </li>
                  <li>
                    Offline additions/removals are recorded against a
                    customer-scoped baseline and reconciled after reload.
                  </li>
                  <li>
                    Logout and account switching clear the prior customer’s
                    local list, baseline and pending changes. Compare-digest
                    conflicts return current server state for reconciliation;
                    the theme retries bounded work rather than trusting a stale
                    local array.
                  </li>
                </ul>
              </div>
              <p className="mt-4">
                The local Phase 2 integration harness exercised the current
                theme asset with the real backend request handler and mocked
                Shopify authentication/Admin GraphQL. It did not perform the
                live-store checks. You have separately confirmed those checks
                for this phase; this page and its local source package do not
                independently establish an installation or production
                deployment.
              </p>
              <p className="mt-4">
                The current repository has no license grant for the wishlist
                app, and this guide does not assign one. Review repository terms
                before redistribution.
              </p>
              <ResourceLink
                className="mt-3"
                to="https://github.com/daphimo/wishlist-app"
              >
                Wishlist app repository
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </ResourceLink>
            </section>

            <section
              id="verification"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Verification checklist
              </h2>
              <p className="mt-3">
                Use these checks on a duplicate theme before publishing. Your
                selections stay in this page and are not saved.
              </p>
              <fieldset className="mt-4 grid gap-3 rounded-xl border border-[#343830] bg-[#151713] p-5">
                <legend className="px-2 text-sm text-white/65">
                  Theme checks
                </legend>
                {checklistItems.map((item, index) => (
                  <label
                    key={item}
                    className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-white/75"
                  >
                    <input
                      type="checkbox"
                      checked={checked[index]}
                      onChange={(event) =>
                        setChecked((current) =>
                          current.map((value, itemIndex) =>
                            itemIndex === index ? event.target.checked : value,
                          ),
                        )
                      }
                      className="mt-1 size-4 shrink-0 accent-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
                    />
                    {item}
                  </label>
                ))}
              </fieldset>
            </section>

            <section
              id="troubleshooting"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Troubleshooting
              </h2>
              <div className="mt-4 divide-y divide-[#343830] border-y border-[#343830]">
                {[
                  [
                    "My wishlist page is empty",
                    "Check the page template assignment, the alternate product template and the handle in the saved list. Confirm the product is available to the storefront.",
                  ],
                  [
                    "The heart does not respond",
                    "Check that the button has button-wishlist and data-product-handle, and that the JavaScript asset loads once without errors.",
                  ],
                  [
                    "My account list does not sync",
                    "Check the installed app, proxy path, customer session and server logs. Confirm customer scopes and the metafield definition. Keep local-only use available while investigating.",
                  ],
                  [
                    "How do I roll back?",
                    "Remove the added render calls and asset includes from the duplicate theme. Restore the original theme if needed. Review app data retention before uninstalling the app.",
                  ],
                ].map(([question, answer]) => (
                  <ResourceDisclosure key={question} title={question} className="py-4" titleClassName="font-medium text-[#f1efe8]" panelClassName="pt-3">
                    <p className="text-sm leading-6 text-white/65">
                      {answer}
                    </p>
                  </ResourceDisclosure>
                ))}
              </div>
            </section>

            <section
              id="related"
              className="scroll-mt-28 border-t border-[#343830] pt-7"
            >
              <h2 className="text-3xl font-medium tracking-tight text-[#f1efe8]">
                Related code
              </h2>
              <p className="mt-3">
                Browse the theme and optional backend repositories. Review
                applicable terms before redistributing their code.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <ResourceLink to="https://github.com/daphimo/Cocopoco">
                  Cocopoco theme
                  <span aria-hidden="true" className="ml-2">
                    ↗
                  </span>
                </ResourceLink>
                <ResourceLink to="https://github.com/daphimo/wishlist-app">
                  Wishlist app
                  <span aria-hidden="true" className="ml-2">
                    ↗
                  </span>
                </ResourceLink>
                <ResourceLink to="/resources/free-code/wishlist-app">
                  Backend app setup and API reference
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </ResourceLink>
                <ResourceLink to="/resources/free-code">
                  Other free code resources
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </ResourceLink>
              </div>
            </section>
          </div>
        </div>
      </article>
    </ResourceShell>
  );
}
