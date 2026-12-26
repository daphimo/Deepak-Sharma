import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import VerticalShowcase from "../src/components/home/VerticalShowcase";

vi.mock("../src/components/home/sections/RobotHeroDemo", () => ({ default: () => null }));
vi.mock("../src/components/home/sections/OrbitalHeroDemo", () => ({ default: () => null }));
vi.mock("../src/components/home/sections/StackFeatureSection", () => ({ default: () => null }));
vi.mock("../src/components/home/sections/ContactSlide", () => ({ default: () => null }));
vi.mock("../src/components/home/sections/WorkSlide", () => ({ default: () => null }));
vi.mock("../src/components/certificates/CertificatesSlide", () => ({ default: () => <div>Certificates slide</div> }));

afterEach(() => cleanup());

describe("portfolio slide navigation", () => {
  it("keeps six labeled controls and updates the active slide when selected", async () => {
    render(<VerticalShowcase />);
    const navigation = screen.getByRole("navigation", { name: "Portfolio slides" });
    expect(screen.getByRole("region", { name: "Portfolio sections" })).toBeTruthy();
    const buttons = within(navigation).getAllByRole("button");
    const labels = ["Introduction", "Projects", "Certificates", "Knowledge", "Technologies", "Contact"];

    expect(buttons).toHaveLength(6);
    expect(buttons[0].getAttribute("aria-current")).toBe("step");

    for (const [index, label] of labels.entries()) {
      const button = screen.getByRole("button", {
        name: `${String(index + 1).padStart(2, "0")} ${label}`,
      });
      button.focus();
      fireEvent.click(button);
      await waitFor(() => {
        expect(button.getAttribute("aria-current")).toBe("step");
        expect(document.querySelector(".swiper-slide-active")?.getAttribute("aria-label")).toBe(label);
        expect(document.activeElement).toBe(button);
      });
    }
  });
});
