import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const api = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
  update: vi.fn(),
  projectToLoad: null as Record<string, unknown> | null,
}));

vi.mock("../src/lib/supabaseClient", () => ({ supabase: { from: api.from } }));
vi.mock("../src/admin/useRequireAuth", () => ({ useRequireAuth: () => false }));
vi.mock("../src/components/QuillEditor", () => ({
  QuillEditor: ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
    <label>{label}<textarea value={value} onChange={(event) => onChange(event.target.value)} /></label>
  ),
}));
vi.mock("../src/components/SupabaseImageUpload", () => ({
  SupabaseImageUpload: ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
    <label>{label}<input value={value} onChange={(event) => onChange(event.target.value)} /></label>
  ),
}));

import ProjectEditor from "../src/admin/ProjectEditor";

const exampleMetrics = [
  { title: "90+", description: "Mobile Performance" },
  { title: "100", description: "SEO Score" },
  { title: "100", description: "GEO Score" },
  { title: "32%", description: "Faster Loading" },
  { title: "2.4s", description: "Average Load Time" },
  { title: "98", description: "Accessibility Score" },
];

function configureSupabase() {
  api.from.mockImplementation(() => ({
    select: () => ({ eq: () => ({ single: async () => ({ data: api.projectToLoad, error: null }) }) }),
    insert: (rows: unknown[]) => {
      api.insert(rows);
      return { select: () => ({ single: async () => ({ data: { id: "new-project" }, error: null }) }) };
    },
    update: (payload: unknown) => {
      api.update(payload);
      return { eq: (id: string) => ({ select: () => ({ maybeSingle: async () => ({ data: { id }, error: null }) }) }) };
    },
  }));
}

function renderEditor(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><Routes><Route path="/admin/projects/project-editor" element={<ProjectEditor />} /></Routes></MemoryRouter>);
}

function enterProjectBasics() {
  fireEvent.change(screen.getByPlaceholderText("Enter project name..."), { target: { value: "Metrics Test" } });
  fireEvent.change(screen.getByPlaceholderText("Enter live/demo/project URL..."), { target: { value: "https://example.com" } });
}

async function waitForLoadedMetric(title: string) {
  await waitFor(() => expect((document.getElementById("project-metric-0-title") as HTMLInputElement).value).toBe(title));
}

afterEach(() => {
  cleanup();
  api.from.mockReset();
  api.insert.mockReset();
  api.update.mockReset();
  api.projectToLoad = null;
});

beforeEach(() => {
  Object.defineProperty(window, "scrollTo", { configurable: true, value: vi.fn() });
});

describe("Project Metrics editor persistence", () => {
  it("prepopulates qualitative defaults for new and metric-less projects", async () => {
    configureSupabase();
    const { unmount } = renderEditor("/admin/projects/project-editor");
    expect((document.getElementById("project-metric-0-title") as HTMLInputElement).value).toBe("Custom");
    expect((document.getElementById("project-metric-5-description") as HTMLInputElement).value).toBe("Seamless Functionality");
    unmount();

    api.projectToLoad = {
      id: "project-legacy", name: "Legacy", slug: "legacy", project_url: "https://example.com",
      image: null, mobile_image: null, desktop_image: null, category: "", subcategory: "", status: "Completed",
      type: "", date: "", designer: "", location: "", seo_title: "", seo_description: "", tags: [],
      problems: null, solutions: null, results: null, metrics: null,
    };
    renderEditor("/admin/projects/project-editor?id=project-legacy");
    await waitForLoadedMetric("Custom");
    expect((document.getElementById("project-metric-5-title") as HTMLInputElement).value).toBe("Integrated");
    expect(api.update).not.toHaveBeenCalled();
  });

  it("creates a project with six editable metrics, including +, %, and s values", async () => {
    configureSupabase();
    renderEditor("/admin/projects/project-editor");
    enterProjectBasics();

    exampleMetrics.forEach((metric, index) => {
      fireEvent.change(document.getElementById(`project-metric-${index}-title`)!, { target: { value: metric.title } });
      fireEvent.change(document.getElementById(`project-metric-${index}-description`)!, { target: { value: metric.description } });
    });
    fireEvent.click(screen.getByRole("button", { name: /Add Project/ }));

    await waitFor(() => expect(api.insert).toHaveBeenCalledTimes(1));
    const inserted = (api.insert.mock.calls[0][0] as Array<Record<string, unknown>>)[0];
    expect(inserted.metrics).toEqual(exampleMetrics);
    expect(await screen.findByText("Project added successfully!")).toBeTruthy();
  });

  it("reloads all six saved values in edit mode and persists a subsequent update", async () => {
    configureSupabase();
    api.projectToLoad = {
      id: "project-1", name: "Metrics Test", slug: "metrics-test", project_url: "https://example.com",
      image: null, mobile_image: null, desktop_image: null, category: "", subcategory: "", status: "Completed",
      type: "", date: "", designer: "", location: "", seo_title: "", seo_description: "", tags: [],
      problems: null, solutions: null, results: null, metrics: exampleMetrics,
    };
    renderEditor("/admin/projects/project-editor?id=project-1");

    await waitForLoadedMetric("90+");
    expect((document.getElementById("project-metric-5-title") as HTMLInputElement).value).toBe("98");
    fireEvent.change(document.getElementById("project-metric-0-title")!, { target: { value: "95+" } });
    fireEvent.click(screen.getByRole("button", { name: /Update Project/ }));

    await waitFor(() => expect(api.update).toHaveBeenCalledTimes(1));
    const updated = api.update.mock.calls[0][0] as { metrics: typeof exampleMetrics };
    expect(updated.metrics).toHaveLength(6);
    expect(updated.metrics[0]).toEqual({ title: "95+", description: "Mobile Performance" });
    expect(await screen.findByText("Project updated successfully!")).toBeTruthy();
  });
});
