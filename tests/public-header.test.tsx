import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PublicHeader from "../src/components/PublicHeader";

beforeEach(() => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 1; });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0, writable: true });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("public navigation header", () => {
  it("marks Projects active on a project detail route and renders real route links", () => {
    render(<MemoryRouter initialEntries={["/projects/example"]}><PublicHeader /></MemoryRouter>);

    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Projects" }).getAttribute("href")).toBe("/projects");
    expect(screen.getByRole("link", { name: "Projects" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull();
    expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("/contact");
  });

  it("keeps Contact active when its direct URL has a trailing slash", () => {
    render(<MemoryRouter initialEntries={["/contact/"]}><PublicHeader /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Contact" }).getAttribute("aria-current")).toBe("page");
  });

  it("changes into icon mode after the homepage advances and restores text mode on return", () => {
    render(<MemoryRouter initialEntries={["/"]}><PublicHeader /></MemoryRouter>);
    const projectsLink = screen.getByRole("link", { name: "Projects" });

    act(() => window.dispatchEvent(new CustomEvent("portfolio:sectionchange", { detail: { index: 1 } })));
    expect(projectsLink.getAttribute("data-compact")).toBe("true");

    act(() => window.dispatchEvent(new CustomEvent("portfolio:sectionchange", { detail: { index: 0 } })));
    expect(projectsLink.getAttribute("data-compact")).toBe("false");
  });

  it("uses hysteresis at the page scroll threshold without flickering", () => {
    render(<MemoryRouter initialEntries={["/projects"]}><PublicHeader /></MemoryRouter>);
    const projectsLink = screen.getByRole("link", { name: "Projects" });

    act(() => { window.scrollY = 100; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("true");
    act(() => { window.scrollY = 70; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("true");
    act(() => { window.scrollY = 20; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("false");
  });
});
