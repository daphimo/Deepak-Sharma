import { useMemo, useState, type ChangeEvent, type DragEvent } from "react";
import { Link } from "react-router-dom";
import qaSample from "../resources/redirect-validator/qa-sample.csv?raw";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import { analyzeRedirectCsv, exportQaJson, exportShopifyImportCsv, parseDestinationInventoryCsv, type RedirectAnalysis } from "../lib/redirect-validator";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

type Filter = "all" | "errors" | "warnings" | "valid";
const PAGE_SIZE = 50;

function downloadText(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function rowCategory(row: RedirectAnalysis["rows"][number]): Exclude<Filter, "all"> {
  if (row.issues.some((issue) => issue.severity === "error")) return "errors";
  if (row.issues.length) return "warnings";
  return "valid";
}

export default function ShopifyRedirectValidatorPage() {
  const resource = DEVELOPER_RESOURCES.redirectValidator;
  const [csv, setCsv] = useState("");
  const [oldOrigin, setOldOrigin] = useState("");
  const [newOrigin, setNewOrigin] = useState("");
  const [inventoryCsv, setInventoryCsv] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");

  usePageSeo({ title: resource.title, description: resource.description, path: resource.path, structuredData: siteStructuredData({
    "@type": "WebPage", "@id": `${SITE_URL}${resource.path}#page`, url: `${SITE_URL}${resource.path}`, name: resource.title, description: resource.description, author: { "@id": `${SITE_URL}/#person` },
  }) });

  const parsedInput = useMemo(() => {
    if (!csv) return { analysis: null, error: "" };
    try {
      const destinationInventory = inventoryCsv ? parseDestinationInventoryCsv(inventoryCsv, newOrigin || undefined) : undefined;
      return { analysis: analyzeRedirectCsv(csv, { oldOrigin, newOrigin, destinationInventory }), error: "" };
    } catch (error) {
      return { analysis: null, error: error instanceof Error ? error.message : "Check the origin fields and try again." };
    }
  }, [csv, oldOrigin, newOrigin, inventoryCsv]);
  const analysis = parsedInput.analysis;
  const analysisError = parsedInput.error;
  const filteredRows = useMemo(() => (analysis?.rows ?? []).filter((row) => {
    if (filter !== "all" && rowCategory(row) !== filter) return false;
    const term = search.trim().toLocaleLowerCase();
    return !term || `${row.rowNumber} ${row.source} ${row.target} ${row.issues.map((issue) => `${issue.code} ${issue.message}`).join(" ")}`.toLocaleLowerCase().includes(term);
  }), [analysis, filter, search]);
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const visibleRows = filteredRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const readFile = async (file?: File, kind: "redirect" | "inventory" = "redirect") => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setNotice("This file is larger than the 5 MB limit. Nothing was sent or saved."); return; }
    const text = await file.text();
    if (kind === "inventory") {
      setInventoryCsv(text);
      setNotice("Loaded the local destination inventory into this page's memory. No URL was fetched or saved.");
      return;
    }
    setCsv(text);
    setPage(1);
    setSearch("");
    setFilter("all");
    setNotice(`Loaded ${file.name} into this page's memory. It is not uploaded or saved.`);
  };
  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    void readFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  };
  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    void readFile(event.dataTransfer.files[0]);
  };
  const useSample = () => { setCsv(qaSample); setPage(1); setFilter("all"); setSearch(""); setNotice("Loaded the synthetic QA sample. These findings are mapping-only, not live HTTP results."); };
  const reset = () => { setCsv(""); setInventoryCsv(""); setOldOrigin(""); setNewOrigin(""); setFilter("all"); setSearch(""); setPage(1); setNotice("Input cleared from this page's memory."); };
  const exportImport = () => {
    if (!analysis) return;
    try {
      const content = exportShopifyImportCsv(analysis);
      downloadText("shopify-redirects-reviewed.csv", content, "text/csv;charset=utf-8");
      setNotice("Downloaded only rows with no reported issues. Review the export before importing it into Shopify.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Import export was not created."); }
  };

  return <main className="min-h-dvh bg-[#0b0c0b] px-5 pb-20 pt-24 text-[#f1efe8] sm:px-8">
    <article className="mx-auto max-w-6xl">
      <p className="text-xs uppercase tracking-[0.22em] text-[#c6ff3d]">Developer resource · Version {resource.version}</p>
      <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-[-0.045em] sm:text-6xl">Shopify Migration Redirect Validator</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">Inspect a redirect CSV for empty or malformed paths, duplicate mappings, conflicting destinations, chains and loops. Analysis runs in this browser tab using the input you provide.</p>
      <p className="mt-3 text-sm text-white/55">Reviewed {resource.reviewedOn} · Version {resource.version}. This tool checks mapping structure only. It does not fetch URLs, test HTTP status, or guarantee that a Shopify redirect can be imported or will work.</p>
      <p className="mt-2 text-sm text-white/55">Prepared by <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" to="/about">Deepak Sharma</Link> at CodeNirmata.</p>
      <nav aria-label="Developer resource pages" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm"><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-liquid-sections">Shopify Liquid section library</Link><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-redirect-validator">Shopify redirect CSV validator</Link></nav>

      <section aria-labelledby="privacy-contract" className="mt-8 rounded-2xl border border-[#c6ff3d]/25 bg-[#c6ff3d]/[0.035] p-5">
        <h2 className="text-lg font-semibold" id="privacy-contract">Local-only input</h2>
        <p className="mt-2 max-w-3xl leading-7 text-white/70">The CSV is read into page memory for analysis. This page makes no request containing your mapping data, does not write it to browser storage, and does not send it to analytics. Avoid uploading credentials, customer records or order exports; this tool needs only redirect paths.</p>
      </section>

      <section aria-labelledby="validator-input" className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
        <h2 className="text-2xl font-medium" id="validator-input">Choose mapping input</h2>
        <p className="mt-2 max-w-3xl leading-7 text-white/65">Use Shopify&apos;s <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">Redirect from</code> and <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">Redirect to</code> columns. This page also accepts explicit <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">old_url</code>/<code className="rounded bg-white/10 px-1.5 py-0.5 text-white">new_url</code> aliases. Other header names are not guessed.</p>
        <label className="mt-5 flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/25 bg-[#11120f] p-4 text-center focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#c6ff3d]" onDragOver={(event) => event.preventDefault()} onDrop={handleDrop}>
          <span className="font-medium">Choose a CSV file or drop it here</span>
          <span className="mt-1 text-sm text-white/55">UTF-8 CSV · maximum 5 MB · processed locally</span>
          <input accept=".csv,text/csv" className="sr-only" onChange={handleFileInput} type="file" />
        </label>
        <label className="mt-5 grid gap-2 text-sm font-medium text-white/75" htmlFor="redirect-csv">Or paste CSV text
          <textarea className="min-h-40 resize-y rounded-xl border border-white/20 bg-[#080908] p-3 font-mono text-xs leading-6 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" id="redirect-csv" maxLength={5 * 1024 * 1024} onChange={(event) => { setCsv(event.target.value); setPage(1); }} placeholder={'Redirect from,Redirect to\n/old-path,/new-path'} value={csv} />
        </label>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-white/70">Old store origin · optional
            <input autoComplete="url" className="min-h-11 rounded-lg border border-white/20 bg-[#11120f] px-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onChange={(event) => setOldOrigin(event.target.value)} placeholder="https://old-store.example" type="url" value={oldOrigin} />
          </label>
          <label className="grid gap-2 text-sm text-white/70">New store origin · optional
            <input autoComplete="url" className="min-h-11 rounded-lg border border-white/20 bg-[#11120f] px-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onChange={(event) => setNewOrigin(event.target.value)} placeholder="https://new-store.example" type="url" value={newOrigin} />
          </label>
        </div>
        <label className="mt-5 grid gap-2 text-sm text-white/70">Optional local destination inventory CSV
          <input accept=".csv,text/csv" className="block min-h-11 w-full rounded-lg border border-white/20 bg-[#11120f] p-2 text-sm text-white file:mr-3 file:rounded file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onChange={(event) => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ""; if (file) void readFile(file, "inventory"); }} type="file" />
        </label>
        <p className="mt-2 text-xs leading-5 text-white/50">It needs one Destination, path or URL column. A missing item is only absent from your supplied list, not proof of a live 404.</p>
        <p className="mt-2 text-xs leading-5 text-white/50">Origins are used only to compare mapping endpoints. They are not contacted. Enter an origin only, without a path, query or fragment.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="rounded-lg bg-[#c6ff3d] px-4 py-2.5 text-sm font-semibold text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" onClick={useSample} type="button">Load synthetic QA sample</button>
          <button className="rounded-lg border border-white/20 px-4 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={reset} type="button">Clear input</button>
        </div>
        <p aria-live="polite" className="mt-4 text-sm text-white/65">{notice}</p>
        {analysisError && <p className="mt-2 text-sm text-rose-300" role="alert">{analysisError}</p>}
      </section>

      {analysis && <section aria-labelledby="analysis-results" className="mt-10" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="text-2xl font-medium" id="analysis-results">Mapping analysis</h2><p className="mt-2 text-sm text-white/55">No network requests were made · network_checked=false</p></div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:border-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={() => downloadText("redirect-qa-report.json", exportQaJson(analysis), "application/json;charset=utf-8")} type="button">Download QA JSON</button>
            <button className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:border-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={exportImport} type="button">Download issue-free Shopify CSV</button>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["Rows", analysis.totals.rows], ["Error rows", analysis.totals.errors], ["Warning/review rows", analysis.totals.warnings], ["No reported issues", analysis.totals.valid]].map(([label, count]) => <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4" key={label}><dt className="text-sm text-white/55">{label}</dt><dd className="mt-1 text-2xl font-semibold">{count}</dd></div>)}
        </dl>
        {analysis.parseErrors.length > 0 && <div className="mt-4 rounded-xl border border-rose-300/30 p-4"><h3 className="font-semibold text-rose-200">Input issues</h3><ul className="mt-2 grid gap-2 text-sm text-white/70">{analysis.parseErrors.map((error, index) => <li key={`${error.rowNumber}-${error.code}-${index}`}>Row {error.rowNumber}: {error.message} ({error.code})</li>)}</ul></div>}
        <div className="mt-5 flex flex-wrap items-end gap-4">
          <fieldset className="flex flex-wrap gap-2"><legend className="mb-2 text-sm text-white/60">Show rows</legend>{(["all", "errors", "warnings", "valid"] as const).map((value) => <button aria-pressed={filter === value} className="rounded-lg border border-white/20 px-3 py-2 text-sm aria-pressed:border-[#c6ff3d] aria-pressed:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" key={value} onClick={() => { setFilter(value); setPage(1); }} type="button">{value === "all" ? "All" : value === "valid" ? "No issues" : value === "errors" ? "Errors" : "Warnings / review"}</button>)}</fieldset>
          <label className="grid gap-2 text-sm text-white/60">Search rows
            <input className="min-h-10 rounded-lg border border-white/20 bg-[#11120f] px-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onChange={(event) => { setSearch(event.target.value); setPage(1); }} type="search" value={search} />
          </label>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
            <caption className="sr-only">Redirect mapping findings. Row values are displayed as text and are not clickable.</caption>
            <thead className="bg-white/[0.05] text-white/65"><tr><th className="p-3" scope="col">CSV row</th><th className="p-3" scope="col">Redirect from</th><th className="p-3" scope="col">Redirect to</th><th className="p-3" scope="col">Status and findings</th></tr></thead>
            <tbody>{visibleRows.map((row) => <tr className="border-t border-white/10 align-top" key={`${row.rowNumber}-${row.source}-${row.target}`}><th className="p-3 font-medium" scope="row">{row.rowNumber}</th><td className="max-w-xs break-all p-3 font-mono text-xs">{row.source || "(empty)"}</td><td className="max-w-xs break-all p-3 font-mono text-xs">{row.target || "(empty)"}</td><td className="p-3"><span className="font-medium">{rowCategory(row) === "errors" ? "Error" : rowCategory(row) === "warnings" ? "Review" : "No reported issues"}</span>{row.issues.length > 0 && <ul className="mt-2 grid gap-2 text-white/65">{row.issues.map((issue) => <li key={issue.code}><span className="font-mono text-xs text-[#c6ff3d]">{issue.code}</span><br />{issue.message}</li>)}</ul>}{row.mappedHops && row.mappedHops > 0 && <p className="mt-2 text-xs text-white/55">Supplied-map terminus: {row.mappedFinalTarget} · mapped hops: {row.mappedHops}; not an HTTP result.</p>}</td></tr>)}</tbody>
          </table>
          {visibleRows.length === 0 && <p className="p-5 text-sm text-white/60">No rows match this view.</p>}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white/60"><p>Showing {filteredRows.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filteredRows.length)} of {filteredRows.length} matching rows</p><div className="flex gap-2"><button className="rounded border border-white/20 px-3 py-2 disabled:opacity-40" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} type="button">Previous</button><button className="rounded border border-white/20 px-3 py-2 disabled:opacity-40" disabled={page >= pageCount} onClick={() => setPage((value) => value + 1)} type="button">Next</button></div></div>
      </section>}

      <section className="mt-14 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Downloads and use</h2>
        <p className="mt-3 max-w-3xl leading-7 text-white/70">You can download the blank mapping template and synthetic examples without JavaScript. The interactive tool is a convenience; the static files remain available for no-JavaScript use.</p>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" download href="/resources/shopify-redirect-validator/blank-shopify-redirects.csv">Blank Shopify redirect CSV template</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" download href="/resources/shopify-redirect-validator/clean-sample.csv">Clean synthetic CSV sample</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" download href="/resources/shopify-redirect-validator/qa-sample.csv">QA sample with synthetic issues</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" download href="/resources/shopify-redirect-validator/destination-inventory-example.csv">Optional destination inventory example</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" download href="/resources/shopify-redirect-validator/qa-sample-report.json">Example QA report · network_checked=false</a></li>
        </ul>
        <ol className="mt-6 grid gap-3 leading-7 text-white/70"><li>1. Back up the current redirect list before preparing changes.</li><li>2. Review every conflict, path restriction and warning against current Shopify docs and the actual store.</li><li>3. The optional import CSV export includes only rows with no reported structural issues; it is not an import command and has not been tested in a store.</li><li>4. Import manually only after checking current Shopify requirements, then verify the destination and behavior in the store.</li></ol>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-white/55">Shopify documents that some source prefixes and fixed paths cannot be redirected, and that a redirect source must be broken. The analyzer can flag some path patterns, but it cannot know whether a URL currently resolves. Query strings and special characters may also need manual review.</p>
        <p className="mt-3 text-sm"><a className="text-[#c6ff3d] underline underline-offset-4" href="https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" rel="noreferrer" target="_blank">Shopify Help: creating, importing and managing URL redirects</a></p>
        <p className="mt-3 text-sm text-white/50">The offline CLI and its analyzer dependency are attributed to Deepak Sharma, CodeNirmata, and licensed under MIT. This scope does not cover the website or validator page UI. The CLI remains offline-only; live HTTP checking is not implemented. <a className="text-[#c6ff3d] underline underline-offset-4" download href="/resources/shopify-redirect-validator/LICENSE-MIT.md">Download the scoped MIT license</a>.</p>
      </section>
      <section className="mt-12 border-t border-white/15 pt-8"><h2 className="text-2xl font-medium">Related reading</h2><ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3"><li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/blogs/woocommerce-to-shopify-migration">WooCommerce to Shopify migration guide</Link></li><li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/services/shopify-migration">Shopify migration service</Link></li></ul></section>
      <div className="mt-10 border-t border-white/15 pt-7"><Link className="inline-flex rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/contact">Discuss a migration plan</Link></div>
    </article>
  </main>;
}
