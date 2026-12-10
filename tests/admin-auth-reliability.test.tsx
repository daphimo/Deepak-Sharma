import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

const auth = vi.hoisted(() => ({
  session: null as { user: { email: string; app_metadata: { role: string } } } | null,
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  refreshSession: vi.fn(),
  getUser: vi.fn(),
  signInWithPassword: vi.fn(),
  signOut: vi.fn(),
  callback: null as ((event: string, session: typeof auth.session) => void) | null,
  unsubscribe: vi.fn(),
}));

vi.mock("../src/lib/supabaseClient", () => ({
  supabase: { auth: {
    getSession: (...args: unknown[]) => auth.getSession(...args),
    onAuthStateChange: (callback: typeof auth.callback) => {
      auth.callback = callback;
      return { data: { subscription: { unsubscribe: auth.unsubscribe } } };
    },
    refreshSession: (...args: unknown[]) => auth.refreshSession(...args),
    getUser: (...args: unknown[]) => auth.getUser(...args),
    signInWithPassword: (...args: unknown[]) => auth.signInWithPassword(...args),
    signOut: (...args: unknown[]) => auth.signOut(...args),
  } },
}));

vi.mock("../src/admin/Dashboard", () => ({ default: () => <p>Protected dashboard</p> }));
vi.mock("../src/admin/BlogsList", () => ({ default: () => <p>Blogs</p> }));
vi.mock("../src/admin/BlogEditor", () => ({ default: () => <p>Blog editor</p> }));
vi.mock("../src/admin/ProjectsList", () => ({ default: () => <p>Projects</p> }));
vi.mock("../src/admin/ProjectEditor", () => ({ default: () => <p>Project editor</p> }));
vi.mock("../src/admin/ContentEditor", () => ({ default: () => <p>Content editor</p> }));

import AdminRoutes from "../src/routes/AdminRoutes";
import Login from "../src/admin/Login";

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}

const adminSession = () => ({ user: { email: "admin@example.com", app_metadata: { role: "admin" } } });
const memberSession = () => ({ user: { email: "member@example.com", app_metadata: { role: "user" } } });

beforeEach(() => {
  auth.session = null;
  auth.callback = null;
  auth.unsubscribe.mockClear();
  auth.getSession.mockImplementation(async () => ({ data: { session: auth.session }, error: null }));
  auth.refreshSession.mockImplementation(async () => ({ data: { session: auth.session }, error: null }));
  auth.getUser.mockImplementation(async () => ({ data: { user: auth.session?.user ?? null }, error: null }));
  auth.signInWithPassword.mockResolvedValue({ data: { user: null, session: null }, error: null });
  auth.signOut.mockImplementation(async () => {
    auth.session = null;
    auth.callback?.("SIGNED_OUT", null);
    return { error: null };
  });
  HTMLElement.prototype.scrollTo = vi.fn();
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("admin authentication reliability", () => {
  it("fails closed when the guard's initial getSession promise rejects", async () => {
    auth.getSession.mockRejectedValueOnce(new Error("network details"));
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByRole("heading", { name: "Admin Sign In" })).toBeTruthy();
    expect(screen.queryByText("Protected dashboard")).toBeNull();
  });

  it("returns to checking when a new authentication check starts", async () => {
    auth.session = adminSession();
    const refresh = deferred<{ data: { session: typeof auth.session }; error: null }>();
    auth.refreshSession.mockReturnValueOnce(refresh.promise);
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByText("Protected dashboard")).toBeTruthy();

    await act(async () => auth.callback?.("TOKEN_REFRESHED", memberSession()));
    expect(await screen.findByRole("status")).toBeTruthy();
    expect(screen.queryByText("Protected dashboard")).toBeNull();

    await act(async () => refresh.resolve({ data: { session: adminSession() }, error: null }));
    expect(await screen.findByText("Protected dashboard")).toBeTruthy();
  });

  it("rejects a non-admin session", async () => {
    auth.session = memberSession();
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByText("Use an authorized administrator account to continue.")).toBeTruthy();
    expect(screen.queryByText("Protected dashboard")).toBeNull();
  });

  it("ignores a stale initial session result after a newer auth event", async () => {
    const initialCheck = deferred<{ data: { session: typeof auth.session }; error: null }>();
    auth.getSession.mockReturnValueOnce(initialCheck.promise);
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    await waitFor(() => expect(auth.callback).toBeTypeOf("function"));
    await act(async () => auth.callback?.("SIGNED_IN", adminSession()));
    expect(await screen.findByText("Protected dashboard")).toBeTruthy();

    await act(async () => initialCheck.resolve({ data: { session: memberSession() }, error: null }));
    expect(screen.getByText("Protected dashboard")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Admin Sign In" })).toBeNull();
  });

  it("shows a safe error and resets loading when signInWithPassword rejects", async () => {
    auth.signInWithPassword.mockRejectedValueOnce(new Error("private transport detail"));
    render(<MemoryRouter><Login /></MemoryRouter>);
    fireEvent.change(screen.getByPlaceholderText("admin@email.com"), { target: { value: "admin@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("••••••••"), { target: { value: "password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Unable to sign in. Please check your details and try again.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sign in" }).hasAttribute("disabled")).toBe(false);
  });

  it("shows an ordinary Supabase sign-in error and resets loading", async () => {
    auth.signInWithPassword.mockResolvedValueOnce({ data: { user: null, session: null }, error: { message: "Invalid login credentials" } });
    render(<MemoryRouter><Login /></MemoryRouter>);
    fireEvent.change(screen.getByPlaceholderText("admin@email.com"), { target: { value: "admin@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("••••••••"), { target: { value: "wrong" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Invalid login credentials")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sign in" }).hasAttribute("disabled")).toBe(false);
  });

  it("navigates to login after a successful logout", async () => {
    auth.session = adminSession();
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByText("Protected dashboard")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(await screen.findByRole("heading", { name: "Admin Sign In" })).toBeTruthy();
    expect(auth.signOut).toHaveBeenCalledOnce();
  });

  it.each([
    ["returns an error", async () => ({ error: new Error("sign-out rejected by service") })],
    ["rejects unexpectedly", async () => { throw new Error("private transport detail"); }],
  ])("keeps the admin page open when signOut %s", async (_description, signOutResult) => {
    auth.session = adminSession();
    auth.signOut.mockImplementationOnce(signOutResult);
    render(<MemoryRouter initialEntries={["/admin/dashboard"]}><AdminRoutes /></MemoryRouter>);
    expect(await screen.findByText("Protected dashboard")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Unable to sign out. Please try again.");
    expect(screen.getByText("Protected dashboard")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Admin Sign In" })).toBeNull();
  });
});
