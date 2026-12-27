/* Copyright (c) 2026 Deepak Sharma (CodeNirmata). SPDX-License-Identifier: MIT. See src/resources/LICENSE-MIT.md for scope and terms. */
export type RedirectIssueCode =
  | "EMPTY_SOURCE" | "EMPTY_TARGET" | "INVALID_SOURCE" | "INVALID_TARGET"
  | "UNSAFE_SCHEME" | "CREDENTIALS_PRESENT" | "MALFORMED_ENCODING"
  | "AMBIGUOUS_HEADER" | "MALFORMED_CSV" | "FIELD_TOO_LONG"
  | "DUPLICATE_MAPPING" | "CONFLICTING_SOURCE" | "SELF_REDIRECT"
  | "REDIRECT_LOOP" | "REDIRECT_PATH_TO_LOOP" | "REDIRECT_CHAIN"
  | "EXTERNAL_TARGET" | "ABSOLUTE_URL_REVIEW" | "QUERY_OR_FRAGMENT_REVIEW"
  | "SHOPIFY_REDIRECT_RESTRICTION" | "INVENTORY_TARGET_MISSING";

export type RedirectIssue = {
  code: RedirectIssueCode;
  severity: "error" | "warning" | "review";
  message: string;
};

export type RedirectRow = {
  rowNumber: number;
  source: string;
  target: string;
  issues: RedirectIssue[];
  mappedFinalTarget?: string;
  mappedHops?: number;
  importEligible: boolean;
};

export type RedirectAnalysis = {
  rows: RedirectRow[];
  parseErrors: Array<{ rowNumber: number; code: RedirectIssueCode; message: string }>;
  header: { source: string; target: string } | null;
  totals: { rows: number; errors: number; warnings: number; valid: number };
  issueCounts: Partial<Record<RedirectIssueCode, number>>;
  networkChecked: false;
};

export type RedirectOptions = {
  oldOrigin?: string;
  newOrigin?: string;
  destinationInventory?: ReadonlySet<string>;
};

type CsvRecord = { values: string[]; rowNumber: number };
type ParsedCsv = { records: CsvRecord[]; errors: RedirectAnalysis["parseErrors"] };
type Endpoint = { key: string; path: string; origin: string; importValue?: string; review: boolean; external: boolean };

export const REDIRECT_LIMITS = { bytes: 5 * 1024 * 1024, rows: 10_000, fieldCharacters: 2_048 } as const;

function utf8Length(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}

function hasUnsafeTextControl(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

function beginsWithSpreadsheetFormula(value: string): boolean {
  return ["=", "+", "-", "@"].includes(value.trimStart()[0] ?? "");
}

function parseCsv(text: string): ParsedCsv {
  const errors: ParsedCsv["errors"] = [];
  if (utf8Length(text) > REDIRECT_LIMITS.bytes) {
    return { records: [], errors: [{ rowNumber: 1, code: "MALFORMED_CSV", message: "Input exceeds the 5 MB limit." }] };
  }
  const input = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const records: CsvRecord[] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  let afterQuote = false;
  let line = 1;
  let rowStart = 1;
  const pushField = () => { row.push(field); field = ""; afterQuote = false; };
  const pushRow = () => {
    pushField();
    if (row.some((cell) => cell.trim() !== "")) records.push({ values: row, rowNumber: rowStart });
    row = [];
    rowStart = line + 1;
  };

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') { field += '"'; index += 1; }
      else if (char === '"') { quoted = false; afterQuote = true; }
      else {
        field += char;
        if (char === "\n") line += 1;
        else if (char === "\r" && input[index + 1] !== "\n") line += 1;
      }
    } else if (char === '"') {
      if (field.length !== 0 || afterQuote) errors.push({ rowNumber: rowStart, code: "MALFORMED_CSV", message: "A quote appeared inside an unquoted field." });
      else quoted = true;
    } else if (char === ",") pushField();
    else if (char === "\n" || char === "\r") {
      pushRow();
      if (char === "\r" && input[index + 1] === "\n") index += 1;
      line += 1;
      rowStart = line;
    } else {
      if (afterQuote && !/\s/.test(char)) errors.push({ rowNumber: rowStart, code: "MALFORMED_CSV", message: "Unexpected text after a quoted field." });
      if (!afterQuote) field += char;
    }
    if (field.length > REDIRECT_LIMITS.fieldCharacters) {
      errors.push({ rowNumber: rowStart, code: "FIELD_TOO_LONG", message: `A field exceeds ${REDIRECT_LIMITS.fieldCharacters} characters.` });
      return { records: [], errors };
    }
    if (records.length > REDIRECT_LIMITS.rows + 1) return { records: [], errors: [{ rowNumber: line, code: "MALFORMED_CSV", message: `Input exceeds ${REDIRECT_LIMITS.rows.toLocaleString()} mapping rows.` }] };
  }
  if (quoted) errors.push({ rowNumber: rowStart, code: "MALFORMED_CSV", message: "The final quoted field was not closed." });
  if (field.length || row.length) pushRow();
  if (records.length > REDIRECT_LIMITS.rows + 1) return { records: [], errors: [{ rowNumber: 1, code: "MALFORMED_CSV", message: `Input exceeds ${REDIRECT_LIMITS.rows.toLocaleString()} mapping rows.` }] };
  return { records, errors };
}

function normalizeOrigin(value: string | undefined, label: string): string | undefined {
  if (!value?.trim()) return undefined;
  const raw = value.trim();
  let parsed: URL;
  try { parsed = new URL(raw); } catch { throw new Error(`${label} must be a complete HTTP or HTTPS origin.`); }
  if (!/^https?:$/.test(parsed.protocol)) throw new Error(`${label} must use HTTP or HTTPS.`);
  if (parsed.username || parsed.password) throw new Error(`${label} cannot contain credentials.`);
  if (parsed.pathname !== "/" || parsed.search || parsed.hash) throw new Error(`${label} must contain only an origin, without a path, query or fragment.`);
  return parsed.origin;
}

function endpoint(value: string, kind: "source" | "target", expectedOrigin?: string): { endpoint?: Endpoint; issue?: RedirectIssue } {
  const raw = value.trim();
  if (!raw) return { issue: { code: kind === "source" ? "EMPTY_SOURCE" : "EMPTY_TARGET", severity: "error", message: `The redirect ${kind} is empty.` } };
  if (hasUnsafeTextControl(raw) || raw.includes("\\")) return { issue: { code: kind === "source" ? "INVALID_SOURCE" : "INVALID_TARGET", severity: "error", message: `The redirect ${kind} contains a control character or backslash.` } };
  if (/%(?![0-9a-f]{2})/i.test(raw)) return { issue: { code: "MALFORMED_ENCODING", severity: "error", message: `The redirect ${kind} contains malformed percent encoding.` } };

  const absolute = /^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//");
  let parsed: URL | undefined;
  if (absolute) {
    try { parsed = new URL(raw); } catch { return { issue: { code: kind === "source" ? "INVALID_SOURCE" : "INVALID_TARGET", severity: "error", message: `The redirect ${kind} is not a valid URL.` } }; }
    if (!/^https?:$/.test(parsed.protocol)) return { issue: { code: "UNSAFE_SCHEME", severity: "error", message: "Only HTTP and HTTPS URLs are supported." } };
    if (parsed.username || parsed.password) return { issue: { code: "CREDENTIALS_PRESENT", severity: "error", message: "URLs containing credentials are not allowed." } };
    if (raw.startsWith("//")) return { issue: { code: kind === "source" ? "INVALID_SOURCE" : "INVALID_TARGET", severity: "error", message: "Protocol-relative URLs are not accepted." } };
  } else if (!raw.startsWith("/") || raw.startsWith("//")) {
    return { issue: { code: kind === "source" ? "INVALID_SOURCE" : "INVALID_TARGET", severity: "error", message: `Use a root-relative path beginning with “/” or a complete HTTP(S) URL for the redirect ${kind}.` } };
  }
  if (parsed) {
    try { decodeURI(parsed.pathname); } catch { return { issue: { code: "MALFORMED_ENCODING", severity: "error", message: `The redirect ${kind} contains malformed percent encoding.` } }; }
  } else {
    try { decodeURI(raw.split(/[?#]/, 1)[0]); } catch { return { issue: { code: "MALFORMED_ENCODING", severity: "error", message: `The redirect ${kind} contains malformed percent encoding.` } }; }
  }

  const actualOrigin = parsed?.origin || expectedOrigin || "https://relative.invalid";
  const path = parsed ? `${parsed.pathname}${parsed.search}${parsed.hash}` : raw;
  const external = Boolean(parsed && expectedOrigin && parsed.origin !== expectedOrigin);
  const queryOrFragment = path.includes("?") || path.includes("#");
  const shopifyReserved = kind === "source" && (/^\/(?:apps|application|cart|carts|orders|services|shop)(?:\/|$)/i.test(path)
    || /^\/(?:products|collections)$/i.test(path)
    || /^\/collections\/(?:all|vendors|types)(?:\/|$)/i.test(path));
  const issues: RedirectIssue[] = [];
  if (queryOrFragment) issues.push({ code: "QUERY_OR_FRAGMENT_REVIEW", severity: "review", message: "Query strings or fragments can behave differently in Shopify redirects; review this mapping manually." });
  if (external) issues.push({ code: "EXTERNAL_TARGET", severity: "review", message: "This URL uses a different origin. Confirm cross-domain redirect intent before importing." });
  if (shopifyReserved) issues.push({ code: "SHOPIFY_REDIRECT_RESTRICTION", severity: "error", message: "Shopify documents restrictions for this Redirect from path; it is not marked import-eligible." });
  const key = parsed ? `${actualOrigin}${path}` : path;
  const importValue = !parsed && !queryOrFragment && !shopifyReserved ? raw : undefined;
  return { endpoint: { key, path, origin: actualOrigin, importValue, review: queryOrFragment || external, external }, ...(issues[0] ? { issue: issues[0] } : {}) };
}

function parseHeader(records: CsvRecord[]): { header: { source: string; target: string } | null; data: CsvRecord[]; errors: ParsedCsv["errors"] } {
  const [first, ...rest] = records;
  if (!first) return { header: null, data: [], errors: [] };
  const clean = (value: string) => value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
  const values = first.values.map(clean);
  const sourceAliases = ["redirect from", "old_url", "old url"];
  const targetAliases = ["redirect to", "new_url", "new url"];
  const sourceIndexes = values.flatMap((value, index) => sourceAliases.includes(value) ? [index] : []);
  const targetIndexes = values.flatMap((value, index) => targetAliases.includes(value) ? [index] : []);
  if (sourceIndexes.length !== 1 || targetIndexes.length !== 1 || sourceIndexes[0] === targetIndexes[0]) {
    return { header: null, data: [], errors: [{ rowNumber: first.rowNumber, code: "AMBIGUOUS_HEADER", message: "Expected one Redirect from and one Redirect to column. Other header formats need explicit mapping." }] };
  }
  const source = first.values[sourceIndexes[0]].trim();
  const target = first.values[targetIndexes[0]].trim();
  return { header: { source, target }, data: rest.map((record) => ({ rowNumber: record.rowNumber, values: [record.values[sourceIndexes[0]] ?? "", record.values[targetIndexes[0]] ?? ""] })), errors: [] };
}

function addIssue(row: RedirectRow, issue: RedirectIssue) {
  if (!row.issues.some((entry) => entry.code === issue.code)) row.issues.push(issue);
  if (issue.severity === "error") row.importEligible = false;
}

function graphIssues(rows: RedirectRow[], sources: Array<Endpoint | undefined>, targets: Array<Endpoint | undefined>) {
  const bySource = new Map<string, number[]>();
  rows.forEach((row, index) => {
    const source = sources[index];
    const target = targets[index];
    if (!source || !target || row.issues.some((issue) => issue.severity === "error")) return;
    const indexes = bySource.get(source.key) ?? [];
    indexes.push(index);
    bySource.set(source.key, indexes);
  });
  const edge = new Map<string, { target: string; rowIndex: number }>();
  for (const [sourceKey, indexes] of bySource) {
    const uniqueTargets = new Set(indexes.map((index) => targets[index]?.key));
    if (uniqueTargets.size > 1) {
      for (const index of indexes) addIssue(rows[index], { code: "CONFLICTING_SOURCE", severity: "error", message: "This source has more than one destination. Resolve the conflict manually; no edge was selected." });
      continue;
    }
    if (indexes.length > 1) for (const index of indexes.slice(1)) addIssue(rows[index], { code: "DUPLICATE_MAPPING", severity: "warning", message: "This source and destination mapping appears more than once." });
    const first = indexes[0];
    const destination = targets[first];
    if (!destination) continue;
    if (sourceKey === destination.key) {
      addIssue(rows[first], { code: "SELF_REDIRECT", severity: "error", message: "The source and destination resolve to the same URL." });
      continue;
    }
    edge.set(sourceKey, { target: destination.key, rowIndex: first });
  }

  const cycleNodes = new Set<string>();
  const finished = new Set<string>();
  for (const start of edge.keys()) {
    if (finished.has(start)) continue;
    const path: string[] = [];
    const position = new Map<string, number>();
    let node: string | undefined = start;
    while (node && edge.has(node) && !finished.has(node)) {
      const repeatedAt = position.get(node);
      if (repeatedAt !== undefined) {
        for (const cycleNode of path.slice(repeatedAt)) cycleNodes.add(cycleNode);
        break;
      }
      position.set(node, path.length);
      path.push(node);
      node = edge.get(node)?.target;
    }
    path.forEach((item) => finished.add(item));
  }

  for (const cycleNode of cycleNodes) {
    const edgeItem = edge.get(cycleNode);
    if (edgeItem) addIssue(rows[edgeItem.rowIndex], { code: "REDIRECT_LOOP", severity: "error", message: "This mapping is part of a redirect loop in the supplied CSV." });
  }

  const memo = new Map<string, { terminal?: string; hops?: number; loop: boolean }>();
  for (const start of edge.keys()) {
    if (memo.has(start)) continue;
    const path: string[] = [];
    const position = new Set<string>();
    let node: string | undefined = start;
    let result: { terminal?: string; hops?: number; loop: boolean } = { loop: false };
    while (node && edge.has(node)) {
      if (cycleNodes.has(node) || position.has(node)) { result = { loop: true }; break; }
      const known = memo.get(node);
      if (known) { result = known; break; }
      position.add(node);
      path.push(node);
      node = edge.get(node)?.target;
    }
    if (!result.loop && !result.terminal) result = { terminal: node, hops: 0, loop: false };
    for (let index = path.length - 1; index >= 0; index -= 1) {
      const current = path[index];
      const item = edge.get(current);
      if (!item) continue;
      if (result.loop) {
        addIssue(rows[item.rowIndex], { code: cycleNodes.has(current) ? "REDIRECT_LOOP" : "REDIRECT_PATH_TO_LOOP", severity: "error", message: cycleNodes.has(current) ? "This mapping is part of a redirect loop in the supplied CSV." : "This mapping eventually enters a redirect loop in the supplied CSV." });
      } else {
        const hops = (result.hops ?? 0) + 1;
        rows[item.rowIndex].mappedFinalTarget = result.terminal;
        rows[item.rowIndex].mappedHops = hops;
        if (hops > 1) addIssue(rows[item.rowIndex], { code: "REDIRECT_CHAIN", severity: "warning", message: `The supplied mappings form a chain of ${hops} redirects. This is a mapping-only observation, not a live HTTP check.` });
        result = { terminal: result.terminal, hops, loop: false };
      }
    }
    path.forEach((item) => {
      const row = edge.get(item);
      if (row) memo.set(item, result.loop
        ? { loop: true }
        : { terminal: rows[row.rowIndex].mappedFinalTarget, hops: rows[row.rowIndex].mappedHops, loop: false });
    });
  }
}

export function analyzeRedirectCsv(text: string, options: RedirectOptions = {}): RedirectAnalysis {
  const oldOrigin = normalizeOrigin(options.oldOrigin, "Old origin");
  const newOrigin = normalizeOrigin(options.newOrigin, "New origin");
  const parsed = parseCsv(text);
  const headed = parseHeader(parsed.records);
  const parseErrors = [...parsed.errors, ...headed.errors];
  const rows: RedirectRow[] = [];
  const sources: Array<Endpoint | undefined> = [];
  const targets: Array<Endpoint | undefined> = [];

  headed.data.forEach((record) => {
    const [sourceValue = "", targetValue = ""] = record.values;
    const row: RedirectRow = { rowNumber: record.rowNumber, source: sourceValue, target: targetValue, issues: [], importEligible: true };
    const sourceResult = endpoint(sourceValue, "source", oldOrigin);
    const targetResult = endpoint(targetValue, "target", newOrigin || oldOrigin);
    if (sourceResult.issue) addIssue(row, sourceResult.issue);
    if (targetResult.issue) addIssue(row, targetResult.issue);
    sources.push(sourceResult.endpoint);
    targets.push(targetResult.endpoint);
    if (sourceResult.endpoint?.review || targetResult.endpoint?.review) row.importEligible = false;
    if ((sourceResult.endpoint && !sourceResult.endpoint.importValue) || (targetResult.endpoint && !targetResult.endpoint.importValue)) {
      row.importEligible = false;
      if ((!sourceResult.endpoint?.importValue && /^https?:\/\//i.test(sourceValue.trim())) || (!targetResult.endpoint?.importValue && /^https?:\/\//i.test(targetValue.trim()))) {
        addIssue(row, { code: "ABSOLUTE_URL_REVIEW", severity: "review", message: "Shopify redirect imports use path values. This absolute URL is analyzed as supplied and is not silently converted for import." });
      }
    }
    if (sourceResult.endpoint?.external) addIssue(row, { code: "EXTERNAL_TARGET", severity: "review", message: "This source uses a different origin; review it before treating it as an in-store Shopify redirect." });
    if (targetResult.endpoint?.external) addIssue(row, { code: "EXTERNAL_TARGET", severity: "review", message: "This URL uses a different origin. Confirm cross-domain redirect intent before importing." });
    if (sourceResult.endpoint && targetResult.endpoint && options.destinationInventory && !options.destinationInventory.has(targetResult.endpoint.key) && !options.destinationInventory.has(targetResult.endpoint.path)) {
      addIssue(row, { code: "INVENTORY_TARGET_MISSING", severity: "review", message: "This target was not found in the supplied local inventory. This does not prove a live 404." });
    }
    rows.push(row);
  });

  graphIssues(rows, sources, targets);
  const issueCounts: RedirectAnalysis["issueCounts"] = {};
  for (const row of rows) for (const issue of row.issues) issueCounts[issue.code] = (issueCounts[issue.code] ?? 0) + 1;
  const errors = rows.filter((row) => row.issues.some((issue) => issue.severity === "error")).length;
  const warnings = rows.filter((row) => !row.issues.some((issue) => issue.severity === "error") && row.issues.length > 0).length;
  return { rows, parseErrors, header: headed.header, totals: { rows: rows.length, errors, warnings, valid: rows.length - errors - warnings }, issueCounts, networkChecked: false };
}

export function parseDestinationInventoryCsv(text: string, origin?: string): ReadonlySet<string> {
  const parsed = parseCsv(text);
  if (parsed.errors.length) throw new Error(parsed.errors[0].message);
  const [header, ...records] = parsed.records;
  if (!header) throw new Error("The destination inventory is empty.");
  const accepted = ["destination", "path", "url"];
  const indexes = header.values.flatMap((value, index) => accepted.includes(value.trim().toLocaleLowerCase()) ? [index] : []);
  if (indexes.length !== 1) throw new Error("Inventory CSV needs one Destination, path or URL column; other formats are not guessed.");
  const destinations = new Set<string>();
  for (const record of records) {
    const value = record.values[indexes[0]] ?? "";
    if (value.trim().length > REDIRECT_LIMITS.fieldCharacters) throw new Error(`Inventory row ${record.rowNumber} exceeds the field limit.`);
    const result = endpoint(value, "target", origin);
    if (result.endpoint && !result.issue) {
      destinations.add(result.endpoint.key);
      destinations.add(result.endpoint.path);
    }
  }
  return destinations;
}

export function exportShopifyImportCsv(analysis: RedirectAnalysis): string {
  if (!analysis.header) throw new Error("A Shopify Redirect from / Redirect to header pair is required.");
  if (analysis.parseErrors.length) throw new Error("Resolve CSV parsing or header errors before creating an import file.");
  const eligible = analysis.rows.filter((row) => row.importEligible && row.issues.length === 0);
  const unsafe = eligible.find((row) => [row.source, row.target].some(beginsWithSpreadsheetFormula));
  if (unsafe) throw new Error(`Row ${unsafe.rowNumber} starts with a spreadsheet formula character; inspect it before exporting.`);
  const quote = (value: string) => `"${value.replaceAll('"', '""')}"`;
  return `${quote(analysis.header.source)},${quote(analysis.header.target)}\r\n${eligible.map((row) => `${quote(row.source)},${quote(row.target)}`).join("\r\n")}${eligible.length ? "\r\n" : ""}`;
}

export function exportQaJson(analysis: RedirectAnalysis): string {
  const rows = analysis.rows.map((row) => ({
    ...row,
    issueCodes: row.issues.map((issue) => issue.code),
    suggestedAction: row.issues.length ? "Review the listed findings manually. No mapping was changed automatically." : "No structural issue was found in this supplied mapping; the destination was not checked over HTTP.",
    network_checked: false,
  }));
  return `${JSON.stringify({ checkedAt: new Date().toISOString(), totals: analysis.totals, issueCounts: analysis.issueCounts, parseErrors: analysis.parseErrors, rows, network_checked: false }, null, 2)}\n`;
}
