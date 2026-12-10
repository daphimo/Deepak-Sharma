import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioPreloader, { InitialPageReady } from "../src/components/PortfolioPreloader";

beforeEach(() => {
  document.body.innerHTML = '<div id="portfolio-preloader-root"></div><div id="root"></div>';
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("portfolio preloader", () => {
  it("releases the app after the maximum wait if route readiness never arrives", () => {
    render(<PortfolioPreloader />);

    expect(screen.getByRole("status", { name: "Loading portfolio" })).toBeTruthy();
    expect(document.getElementById("root")?.inert).toBe(true);

    act(() => vi.advanceTimersByTime(4000));
    expect(document.querySelector(".portfolio-preloader")?.classList.contains("is-exiting")).toBe(true);

    act(() => vi.advanceTimersByTime(640));
    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert).toBe(false);
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });

  it("exits after the first resolved route signals readiness", () => {
    render(<PortfolioPreloader />);
    render(<InitialPageReady>Route ready</InitialPageReady>);

    act(() => vi.advanceTimersByTime(720));
    expect(document.querySelector(".portfolio-preloader")?.classList.contains("is-exiting")).toBe(true);

    act(() => vi.advanceTimersByTime(640));
    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert).toBe(false);
  });
});
