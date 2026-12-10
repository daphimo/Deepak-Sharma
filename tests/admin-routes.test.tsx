import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, useLocation } from "react-router-dom";

const authState = vi.hoisted(() => ({ session: null as { user: { email: string; app_metadata: { role: string } } } | null }));
vi.mock("../src/lib/supabaseClient", () => ({
  supabase: { auth: {
    getSession: vi.fn(async () => ({ data: { session: authState.session } })),
    onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
    refreshSession: vi.fn(async () => ({ data: { session: authState.session } })),
    getUser: vi.fn(async () => ({ data: { user: authState.session?.user ?? null } })),
    signOut: vi.fn(async () => ({})),
  } },
}));
vi.mock("../src/admin/Login", () => ({ default: () => <p>admin login route</p> }));
vi.mock("../src/admin/Dashboard", () => ({ default: () => <p>admin dashboard route</p> }));
vi.mock("../src/admin/BlogsList", () => ({ default: () => <p>admin blogs route</p> }));
vi.mock("../src/admin/BlogEditor", () => ({ default: () => <p>admin blog editor route</p> }));
vi.mock("../src/admin/ProjectsList", () => ({ default: () => <p>admin projects route</p> }));
vi.mock("../src/admin/ProjectEditor", () => ({ default: () => <p>admin project editor route</p> }));
vi.mock("../src/admin/ContentEditor", () => ({ default: () => <p>admin content route</p> }));

import AdminRoutes from "../src/routes/AdminRoutes";

function LocationProbe() { return <output data-testid="current-path">{useLocation().pathname}</output>; }

beforeEach(() => {
  authState.session = null;
  HTMLElement.prototype.scrollTo = vi.fn();
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("admin catch-all route", () => {
  it("keeps unknown admin paths inside authentication protection", async () => {
    render(<MemoryRouter initialEntries={["/admin/unknown"]}><AdminRoutes /><LocationProbe /></MemoryRouter>);
    await waitFor(() => expect(screen.getByTestId("current-path").textContent).toBe("/login"));
    expect(await screen.findByText("admin login route")).toBeTruthy();
  });

  it("shows the admin fallback for authenticated users while preserving valid routes", async () => {
    authState.session = { user: { email: "admin@example.com", app_metadata: { role: "admin" } } };
    render(<MemoryRouter initialEntries={["/admin/unknown"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByRole("heading", { name: "This admin page doesn't exist." })).toBeTruthy();

    cleanup();
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByText("admin dashboard route")).toBeTruthy();
  });

  it("opens the mobile drawer as a dialog and traps, closes, and restores focus", async () => {
    authState.session = { user: { email: "admin@example.com", app_metadata: { role: "admin" } } };
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);

    const trigger = await screen.findByRole("button", { name: "Open navigation" });
    fireEvent.click(trigger);

    const dialog = await screen.findByRole("dialog", { name: "Admin navigation" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).toBe(dialog.id);
    expect(document.querySelector(".admin-workspace")?.hasAttribute("inert")).toBe(true);

    const close = screen.getByRole("button", { name: "Close navigation" });
    await waitFor(() => expect(document.activeElement).toBe(close));
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Sign out" }));

    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    await waitFor(() => expect(trigger.getAttribute("aria-expanded")).toBe("false"));
    expect(document.activeElement).toBe(trigger);
  });
});
