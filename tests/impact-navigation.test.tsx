import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ImpactSection from "../src/components/home/sections/ImpactSection";

vi.mock("../src/components/effects/ImpactParticleField", () => ({ default: () => null }));

afterEach(() => cleanup());

describe("Impact category controls", () => {
  it("switches all five categories and exposes pause/resume state", () => {
    render(<ImpactSection isActive={false} />);
    const categories = ["Conversion", "Performance", "Experience", "Growth", "Engineering"];

    for (const category of categories) {
      const button = screen.getByRole("button", { name: category, exact: true });
      fireEvent.click(button);
      expect(button.getAttribute("aria-current")).toBe("true");
    }

    const controls = screen.getByRole("navigation", { name: "Impact categories" });
    expect(within(controls).getAllByRole("button")).toHaveLength(5);

    const pause = screen.getByRole("button", { name: "Pause automatic category switching" });
    fireEvent.click(pause);
    expect(screen.getByRole("button", { name: "Resume automatic category switching" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Resume automatic category switching" }));
    expect(screen.getByRole("button", { name: "Pause automatic category switching" }).getAttribute("aria-pressed")).toBe("false");
  });
});
