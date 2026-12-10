import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const api = vi.hoisted(() => ({ results: [] as unknown[], inserts: [] as unknown[][], from: vi.fn() }));
vi.mock("../src/lib/supabaseClient", () => ({ supabase: { from: (...args: unknown[]) => api.from(...args) } }));

import ProjectsList from "../src/admin/ProjectsList";

const metrics = [
  { title: "90+", description: "Mobile Performance" },
  { title: "100", description: "SEO Score" },
  { title: "100", description: "GEO Score" },
  { title: "32%", description: "Faster Loading" },
  { title: "2.4s", description: "Average Load Time" },
  { title: "98", description: "Accessibility Score" },
];

function project(overrides: Record<string, unknown> = {}) {
  return {
    id: "project-1", name: "Metrics project", slug: "metrics-project", project_url: "https://example.com",
    image: null, mobile_image: null, desktop_image: null, category: "", subcategory: "", status: "Completed",
    type: "", date: "", designer: "", location: "", seo_title: "", seo_description: "", tags: [],
    problems: null, solutions: null, results: null, metrics, created_at: "2026-01-01T00:00:00Z", ...overrides,
  };
}

function queue(...results: unknown[]) { api.results = [...results]; }
function renderList() { return render(<MemoryRouter><ProjectsList /></MemoryRouter>); }
function csvFile(contents: string) {
  const file = new File([contents], "projects.csv", { type: "text/csv" });
  Object.defineProperty(file, "text", { value: async () => contents });
  return file;
}

beforeEach(() => {
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  api.results = [];
  api.inserts = [];
  api.from.mockImplementation(() => {
    const builder: Record<string, (...args: unknown[]) => unknown> = {};
    const takeResult = () => api.results.shift() ?? Promise.resolve({ data: [], error: null });
    builder.select = () => builder;
    builder.order = takeResult;
    builder.in = takeResult;
    builder.insert = (rows: unknown) => {
      api.inserts.push(rows as unknown[]);
      return Promise.resolve({ error: null });
    };
    return builder;
  });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.clearAllMocks(); });

describe("project metrics in list duplication and CSV", () => {
  it("copies custom metrics when duplicating a project", async () => {
    queue(
      Promise.resolve({ data: [project()], error: null }),
      Promise.resolve({ data: [project()], error: null }),
      Promise.resolve({ data: [], error: null }),
    );
    renderList();
    fireEvent.click(await screen.findByRole("button", { name: "Select" }));
    fireEvent.click(screen.getByRole("button", { name: /Duplicate/ }));
    await waitFor(() => expect(api.inserts).toHaveLength(1));
    expect(api.inserts[0][0]).toMatchObject({ metrics });
  });

  it("exports metrics as a quoted JSON CSV field and imports the values unchanged", async () => {
    const blobs: Blob[] = [];
    vi.stubGlobal("URL", {
      createObjectURL: (blob: Blob) => { blobs.push(blob); return "blob:project-csv"; },
      revokeObjectURL: vi.fn(),
    });
    queue(
      Promise.resolve({ data: [project()], error: null }),
      Promise.resolve({ data: [], error: null }),
      Promise.resolve({ data: [], error: null }),
      Promise.resolve({ data: [], error: null }),
    );
    renderList();
    fireEvent.click(await screen.findByRole("button", { name: "Export CSV" }));
    const csv = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsText(blobs[0]);
    });
    expect(csv.split("\n")[0]).toContain("metrics");
    expect(csv).toContain(JSON.stringify(metrics).replace(/"/g, '""'));

    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [csvFile(csv)] } });
    await waitFor(() => expect(api.inserts).toHaveLength(1));
    expect(api.inserts[0][0]).toMatchObject({ metrics });
  });

  it("accepts a legacy CSV without a metrics column", async () => {
    queue(
      Promise.resolve({ data: [], error: null }),
      Promise.resolve({ data: [], error: null }),
      Promise.resolve({ data: [], error: null }),
    );
    const { container } = renderList();
    await screen.findByText("No projects available.");
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [csvFile('name,slug\nLegacy,legacy-project')] } });
    await waitFor(() => expect(api.inserts).toHaveLength(1));
    expect(api.inserts[0][0]).not.toHaveProperty("metrics");
  });

  it("rejects malformed metrics before issuing a database insert", async () => {
    queue(Promise.resolve({ data: [], error: null }));
    const { container } = renderList();
    await screen.findByText("No projects available.");
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [csvFile('name,slug,metrics\nBroken,broken-project,"[]"')] } });
    expect(await screen.findByText(/Import cancelled: metrics/)).toBeTruthy();
    expect(api.inserts).toHaveLength(0);
  });
});
