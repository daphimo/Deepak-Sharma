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
  it("renders the five labels in order and preserves the existing route destinations", () => {
    render(<MemoryRouter initialEntries={["/projects/example"]}><PublicHeader /></MemoryRouter>);

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    const links = Array.from(navigation.querySelectorAll("a"));
    expect(links.map((link) => link.textContent)).toEqual(["Intro", "Work", "Credentials", "Services", "Journal", "Connect"]);
    expect(screen.getByRole("link", { name: "Work" }).getAttribute("href")).toBe("/projects");
    expect(screen.getByRole("link", { name: "Work" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Intro" }).getAttribute("aria-current")).toBeNull();
    expect(screen.getByRole("link", { name: "Credentials" }).getAttribute("href")).toBe("/certificate");
    expect(screen.getByRole("link", { name: "Journal" }).getAttribute("href")).toBe("/blogs");
    expect(screen.getByRole("link", { name: "Connect" }).getAttribute("href")).toBe("/contact");
  });

  it("marks Credentials active on the certificate route", () => {
    render(<MemoryRouter initialEntries={["/certificate"]}><PublicHeader /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Credentials" }).getAttribute("aria-current")).toBe("page");
  });

  it("keeps every menu item in icon-only mode at mobile widths", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
    render(<MemoryRouter initialEntries={["/"]}><PublicHeader /></MemoryRouter>);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(6);
    for (const link of links) {
      expect(link.getAttribute("data-compact")).toBe("true");
      expect(link.getAttribute("aria-label")).toBeTruthy();
      expect(link.querySelector("svg")).not.toBeNull();
    }
    expect(links[0].querySelector("span")?.classList.contains("hidden")).toBe(true);
  });

  it("keeps Connect active when its direct URL has a trailing slash", () => {
    render(<MemoryRouter initialEntries={["/contact/"]}><PublicHeader /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Connect" }).getAttribute("aria-current")).toBe("page");
  });

  it("changes into icon mode after the homepage advances and restores text mode on return", () => {
    render(<MemoryRouter initialEntries={["/"]}><PublicHeader /></MemoryRouter>);
    const projectsLink = screen.getByRole("link", { name: "Work" });

    act(() => window.dispatchEvent(new CustomEvent("portfolio:sectionchange", { detail: { index: 1 } })));
    expect(projectsLink.getAttribute("data-compact")).toBe("true");

    act(() => window.dispatchEvent(new CustomEvent("portfolio:sectionchange", { detail: { index: 0 } })));
    expect(projectsLink.getAttribute("data-compact")).toBe("false");
  });

  it("uses hysteresis at the page scroll threshold without flickering", () => {
    render(<MemoryRouter initialEntries={["/projects"]}><PublicHeader /></MemoryRouter>);
    const projectsLink = screen.getByRole("link", { name: "Work" });

    act(() => { window.scrollY = 100; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("true");
    act(() => { window.scrollY = 70; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("true");
    act(() => { window.scrollY = 20; window.dispatchEvent(new Event("scroll")); });
    expect(projectsLink.getAttribute("data-compact")).toBe("false");
  });
});
