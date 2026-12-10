import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const api = vi.hoisted(() => ({ results: [] as unknown[], from: vi.fn() }));
vi.mock("../src/lib/supabaseClient", () => ({ supabase: { from: (...args: unknown[]) => api.from(...args) } }));

import ProjectsList from "../src/admin/ProjectsList";
import BlogsList from "../src/admin/BlogsList";

const cases = [
  { name: "projects", Component: ProjectsList, emptyText: "No projects available." },
  { name: "blogs", Component: BlogsList, emptyText: "No blogs available." },
];

function queue(...results: unknown[]) { api.results = [...results]; }
function renderList(Component: typeof ProjectsList | typeof BlogsList) {
  return render(<MemoryRouter><Component /></MemoryRouter>);
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  api.results = [];
  api.from.mockImplementation(() => {
    const builder: Record<string, (...args: unknown[]) => unknown> = {};
    const takeResult = () => api.results.shift() ?? Promise.resolve({ data: [], error: null });
    builder.select = () => builder;
    builder.order = takeResult;
    return builder;
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.clearAllMocks(); });

describe.each(cases)("$name admin list loading", ({ Component, emptyText }) => {
  it("shows a successful empty result separately from loading", async () => {
    queue(Promise.resolve({ data: [], error: null }));
    renderList(Component);
    expect(await screen.findByText(emptyText)).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows a returned error and successfully retries", async () => {
    queue(
      Promise.resolve({ data: null, error: { message: "private provider detail" } }),
      Promise.resolve({ data: [], error: null }),
    );
    renderList(Component);
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByText(emptyText)).toBeTruthy();
    expect(api.from).toHaveBeenCalledTimes(2);
  });

  it("shows a rejected request and successfully retries", async () => {
    queue(
      Promise.reject(new Error("private transport detail")),
      Promise.resolve({ data: [], error: null }),
    );
    renderList(Component);
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByText(emptyText)).toBeTruthy();
    expect(api.from).toHaveBeenCalledTimes(2);
  });
});
