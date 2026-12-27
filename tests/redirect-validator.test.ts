import { describe, expect, it } from "vitest";
import { analyzeRedirectCsv, exportQaJson, exportShopifyImportCsv, parseDestinationInventoryCsv } from "../src/lib/redirect-validator";

describe("offline Shopify redirect CSV analyzer", () => {
  it("parses BOM, CRLF, quoted commas, escaped quotes and embedded newlines without split(',')", () => {
    const input = '\uFEFF"Redirect from","Redirect to"\r\n"/old,guide","/new ""guide"""\r\n"/multi","/new\nline"\r\n';
    const result = analyzeRedirectCsv(input);
    expect(result.parseErrors).toEqual([]);
    expect(result.rows).toHaveLength(2);
    expect(result.rows[0]).toMatchObject({ rowNumber: 2, source: "/old,guide", target: '/new "guide"' });
    expect(result.rows[1]).toMatchObject({ rowNumber: 3, source: "/multi" });
    expect(result.rows[1].issues.some((issue) => issue.code === "INVALID_TARGET")).toBe(true);
    expect(result.networkChecked).toBe(false);
  });

  it("reports ambiguous headers and malformed quote syntax rather than guessing", () => {
    const ambiguous = analyzeRedirectCsv("from,to\n/a,/b");
    expect(ambiguous.header).toBeNull();
    expect(ambiguous.parseErrors[0]?.code).toBe("AMBIGUOUS_HEADER");
    const malformed = analyzeRedirectCsv('Redirect from,Redirect to\n/a,"/broken');
    expect(malformed.parseErrors.some((error) => error.code === "MALFORMED_CSV")).toBe(true);
    expect(() => exportShopifyImportCsv(malformed)).toThrow(/Resolve CSV/);
  });

  it("distinguishes duplicate mappings from conflicts, self redirects, cycles and paths entering cycles", () => {
    const result = analyzeRedirectCsv([
      "Redirect from,Redirect to",
      "/duplicate,/final",
      "/duplicate,/final",
      "/conflict,/one",
      "/conflict,/two",
      "/self,/self",
      "/cycle-a,/cycle-b",
      "/cycle-b,/cycle-a",
      "/enter,/cycle-a",
    ].join("\n"));
    expect(result.rows.find((row) => row.rowNumber === 3)?.issues.map((issue) => issue.code)).toContain("DUPLICATE_MAPPING");
    expect(result.rows.filter((row) => row.source === "/conflict").every((row) => row.issues.some((issue) => issue.code === "CONFLICTING_SOURCE"))).toBe(true);
    expect(result.rows.find((row) => row.source === "/self")?.issues.some((issue) => issue.code === "SELF_REDIRECT")).toBe(true);
    expect(result.rows.filter((row) => row.source.startsWith("/cycle")).every((row) => row.issues.some((issue) => issue.code === "REDIRECT_LOOP"))).toBe(true);
    expect(result.rows.find((row) => row.source === "/enter")?.issues.some((issue) => issue.code === "REDIRECT_PATH_TO_LOOP")).toBe(true);
  });

  it("finds mapped chains and terminal destinations while preserving path case and trailing slashes", () => {
    const result = analyzeRedirectCsv("Redirect from,Redirect to\n/old,/middle\n/middle,/final\n/Path,/end\n/path,/end\n/trailing/,/end");
    expect(result.rows[0]).toMatchObject({ mappedFinalTarget: "/final", mappedHops: 2 });
    expect(result.rows[0].issues.some((issue) => issue.code === "REDIRECT_CHAIN")).toBe(true);
    expect(result.rows[2].issues).toEqual([]);
    expect(result.rows[3].issues).toEqual([]);
    expect(result.rows[4].issues).toEqual([]);
  });

  it("handles a 10,000-row mapped chain iteratively", () => {
    const lines = ["Redirect from,Redirect to"];
    for (let index = 0; index < 10_000; index += 1) lines.push(`/path-${index},/path-${index + 1}`);
    const result = analyzeRedirectCsv(lines.join("\n"));
    expect(result.totals.rows).toBe(10_000);
    expect(result.rows[0]?.mappedHops).toBe(10_000);
    expect(result.rows.at(-1)?.mappedHops).toBe(1);
  });

  it("rejects unsafe schemes, credentials, malformed encoding, controls and invalid origins", () => {
    const result = analyzeRedirectCsv([
      "Redirect from,Redirect to",
      "/scheme,javascript:alert(1)",
      "/credentials,https://user:pass@example.test/path",
      "/encoding,/bad%2Gpath",
      "/control,https://example.test/line%0Afeed",
    ].join("\n"));
    expect(result.rows[0]?.issues.some((issue) => issue.code === "UNSAFE_SCHEME")).toBe(true);
    expect(result.rows[1]?.issues.some((issue) => issue.code === "CREDENTIALS_PRESENT")).toBe(true);
    expect(result.rows[2]?.issues.some((issue) => issue.code === "MALFORMED_ENCODING")).toBe(true);
    expect(() => analyzeRedirectCsv("Redirect from,Redirect to\n/a,/b", { oldOrigin: "https://user:pass@example.test" })).toThrow(/credentials/);
    expect(() => analyzeRedirectCsv("Redirect from,Redirect to\n/a,/b", { newOrigin: "https://example.test/path" })).toThrow(/only an origin/);
  });

  it("marks Shopify restricted paths, external targets and query/fragment values for review", () => {
    const result = analyzeRedirectCsv("Redirect from,Redirect to\n/apps/old,/pages/new\n/old,/pages/new?campaign=a#top", { newOrigin: "https://new.example" });
    expect(result.rows[0]?.issues.some((issue) => issue.code === "SHOPIFY_REDIRECT_RESTRICTION")).toBe(true);
    expect(result.rows[1]?.issues.some((issue) => issue.code === "QUERY_OR_FRAGMENT_REVIEW")).toBe(true);
    expect(result.rows[1]?.issues.some((issue) => issue.code === "EXTERNAL_TARGET")).toBe(false);
    const external = analyzeRedirectCsv("Redirect from,Redirect to\n/old,https://elsewhere.example/new", { newOrigin: "https://new.example" });
    expect(external.rows[0]?.issues.some((issue) => issue.code === "EXTERNAL_TARGET")).toBe(true);
    expect(external.rows[0]?.importEligible).toBe(false);
  });

  it("does not silently convert absolute URLs for Shopify import output", () => {
    const result = analyzeRedirectCsv("Redirect from,Redirect to\nhttps://old.example/old,/new", { oldOrigin: "https://old.example" });
    expect(result.rows[0]?.issues.some((issue) => issue.code === "ABSOLUTE_URL_REVIEW")).toBe(true);
    expect(result.rows[0]?.importEligible).toBe(false);
  });

  it("flags absence only against a supplied local inventory and never describes it as a live 404", () => {
    const inventory = parseDestinationInventoryCsv("Destination\n/pages/present");
    const result = analyzeRedirectCsv("Redirect from,Redirect to\n/old,/pages/missing", { destinationInventory: inventory });
    expect(result.rows[0]?.issues.find((issue) => issue.code === "INVENTORY_TARGET_MISSING")?.message).toContain("does not prove a live 404");
    expect(parseDestinationInventoryCsv("path\n/pages/present").has("/pages/present")).toBe(true);
    expect(() => parseDestinationInventoryCsv("name,value\nx,y")).toThrow(/not guessed/);
  });

  it("keeps issue rows out of Shopify import CSV and marks JSON output as offline", () => {
    const result = analyzeRedirectCsv("Redirect from,Redirect to\n/valid,/new\n/invalid,javascript:alert(1)");
    const csv = exportShopifyImportCsv(result);
    expect(csv).toContain("\"/valid\",\"/new\"");
    expect(csv).not.toContain("/invalid");
    expect(JSON.parse(exportQaJson(result))).toMatchObject({ network_checked: false });
  });

  it("enforces byte and field limits", () => {
    const tooLarge = analyzeRedirectCsv("x".repeat(5 * 1024 * 1024 + 1));
    expect(tooLarge.parseErrors[0]?.message).toContain("5 MB");
    const tooLong = analyzeRedirectCsv(`Redirect from,Redirect to\n/${"x".repeat(2_049)},/ok`);
    expect(tooLong.parseErrors.some((error) => error.code === "FIELD_TOO_LONG")).toBe(true);
  });
});
