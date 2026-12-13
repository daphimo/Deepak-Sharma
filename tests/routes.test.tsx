import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AppRouter from "../src/routes/AppRouter";

vi.mock("../src/components/home/HomePage", () => ({ default: () => "homepage-route" }));
vi.mock("../src/components/projects/ProjectsListingPage", () => ({ default: () => "projects-listing-route" }));
vi.mock("../src/projects/ProjectDetail.tsx", () => ({ default: () => "project-detail-route" }));
vi.mock("../src/components/contact/ContactPage", () => ({ default: () => "contact-route" }));
vi.mock("../src/components/blogs/BlogsPage", () => ({ default: () => "blog-route" }));

afterEach(() => cleanup());

describe("application route table", () => {
  it.each([
    ["/", "homepage-route"],
    ["/projects", "projects-listing-route"],
    ["/projects/example", "project-detail-route"],
    ["/contact", "contact-route"],
    ["/blogs", "blog-route"],
    ["/blogs/example", "blog-route"],
  ])("maps %s to its existing page", async (path, expected) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <AppRouter />
      </MemoryRouter>,
    );
    expect(await screen.findByText(expected)).toBeTruthy();
  });

  it.each(["/downloads", "/new-updates/projects"])(
    "shows not found for retired route %s",
    async (path) => {
      render(<MemoryRouter initialEntries={[path]}><AppRouter /></MemoryRouter>);
      expect(await screen.findByRole("heading", { name: "This page isn't here." })).toBeTruthy();
    },
  );

  it("renders a public not-found page with approved destinations", async () => {
    render(<MemoryRouter initialEntries={["/unknown-route"]}><AppRouter /></MemoryRouter>);
    expect(await screen.findByRole("heading", { name: "This page isn't here." })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Back to portfolio" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("navigation", { name: "Helpful links" })).toBeTruthy();
  });
});
