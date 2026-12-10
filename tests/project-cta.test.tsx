import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import VanteHero from "../src/components/projects/VanteHero";

const { range } = vi.hoisted(() => ({ range: vi.fn() }));

vi.mock("../src/lib/supabaseClient", () => ({
  supabase: {
    from: () => ({ select: () => ({ order: () => ({ range }) }) }),
  },
}));
vi.mock("lenis", () => ({ default: class { raf = vi.fn(); destroy = vi.fn(); } }));
vi.mock("../src/components/projects/vanteEngine", () => ({ mountVante: () => () => {} }));

beforeEach(() => {
  range.mockResolvedValue({
    data: [{ id: "test-id", name: "Test Project", slug: "test-project", image: "/test.jpg", desktop_image: null, mobile_image: null, category: "Test" }],
    error: null,
  });
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.stubGlobal("IntersectionObserver", class { observe = vi.fn(); disconnect = vi.fn(); constructor() {} });
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("projects listing", () => {
  it("links loaded project cards to their dynamic project detail route", async () => {
    render(<MemoryRouter><VanteHero /></MemoryRouter>);
    const projectLink = await screen.findByRole("link", { name: /Test Project/ });
    expect(projectLink.getAttribute("href")).toBe("/projects/test-project");
  });
});
