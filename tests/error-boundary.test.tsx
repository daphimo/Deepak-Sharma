import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import RouteErrorBoundary from "../src/components/RouteErrorBoundary";

afterEach(() => cleanup());

describe("RouteErrorBoundary", () => {
  it("renders normal children", () => {
    render(<RouteErrorBoundary><p>Working page</p></RouteErrorBoundary>);
    expect(screen.getByText("Working page")).toBeTruthy();
  });

  it("shows an accessible fallback with development details when a child throws", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    function Broken() { throw new Error("Test-only render failure"); }
    render(<RouteErrorBoundary><Broken /></RouteErrorBoundary>);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Something didn't load correctly." })).toBeTruthy();
    expect(screen.getByText("Error details (development only)")).toBeTruthy();
    expect(log).toHaveBeenCalled();
  });

  it("retries rendering children", () => {
    let shouldThrow = true;
    function SometimesBroken() {
      if (shouldThrow) throw new Error("Retry me");
      return <p>Recovered page</p>;
    }
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<RouteErrorBoundary><SometimesBroken /></RouteErrorBoundary>);
    shouldThrow = false;
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("Recovered page")).toBeTruthy();
  });
});
