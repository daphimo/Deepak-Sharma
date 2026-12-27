import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioPreloader, { InitialPageReady } from "../src/components/PortfolioPreloader";
import { PRELOADER_CONFIG } from "../src/config/preloader.config";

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
  const finishExitTransition = () => {
    const event = new Event("transitionend", { bubbles: true });
    Object.defineProperty(event, "propertyName", { value: "translate" });
    act(() => document.querySelector(".portfolio-preloader")?.dispatchEvent(event));
  };

  it("releases the app after the maximum wait if route readiness never arrives", () => {
    window.history.replaceState({}, "", "/projects");
    render(<PortfolioPreloader />);

    expect(screen.getByRole("status", { name: "Loading portfolio" })).toBeTruthy();
    expect(document.getElementById("root")?.inert ?? false).toBe(false);

    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.maximumReadinessWaitDuration));
    expect(document.querySelector(".portfolio-preloader")?.classList.contains("is-exiting")).toBe(true);

    finishExitTransition();
    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert ?? false).toBe(false);
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });

  it("holds for the configured minimum and exits after route readiness", () => {
    window.history.replaceState({}, "", "/");
    render(<PortfolioPreloader />);
    render(<InitialPageReady>Route ready</InitialPageReady>);

    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.minimumDisplayDuration - 1));
    expect(document.querySelector(".portfolio-preloader")?.classList.contains("is-exiting")).toBe(false);
    act(() => vi.advanceTimersByTime(1));
    expect(document.querySelector(".portfolio-preloader")?.classList.contains("is-exiting")).toBe(true);
    expect(document.querySelector<HTMLElement>(".portfolio-preloader")?.style.getPropertyValue("--preloader-exit-duration")).toBe(`${PRELOADER_CONFIG.exitDuration}ms`);
    expect(PRELOADER_CONFIG.minimumDisplayDuration).toBe(600);

    finishExitTransition();
    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert ?? false).toBe(false);
  });

  it("removes the preloader if the exit transition event never fires", () => {
    window.history.replaceState({}, "", "/");
    render(<PortfolioPreloader />);
    render(<InitialPageReady>Route ready</InitialPageReady>);

    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.minimumDisplayDuration));
    expect(screen.getByRole("status", { name: "Loading portfolio" })).toBeTruthy();
    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.exitDuration + 100));

    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert ?? false).toBe(false);
  });

  it("uses the reduced-motion exit duration for the safety fallback", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    window.history.replaceState({}, "", "/");
    render(<PortfolioPreloader />);
    render(<InitialPageReady>Route ready</InitialPageReady>);

    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.minimumDisplayDuration));
    act(() => vi.advanceTimersByTime(PRELOADER_CONFIG.reducedMotionExitDuration + 100));

    expect(screen.queryByRole("status", { name: "Loading portfolio" })).toBeNull();
    expect(document.getElementById("root")?.inert ?? false).toBe(false);
  });
});
