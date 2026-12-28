import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Outlet } from "react-router-dom";
import AppRouter from "../src/routes/AppRouter";

vi.mock("../src/components/home/HomePage", () => ({ default: () => "homepage-route" }));
vi.mock("../src/components/projects/ProjectsListingPage", () => ({ default: () => "projects-listing-route" }));
vi.mock("../src/projects/ProjectDetail.tsx", () => ({ default: () => "project-detail-route" }));
vi.mock("../src/components/contact/ContactPage", () => ({ default: () => "contact-route" }));
vi.mock("../src/routes/CertificatesPage", () => ({ default: () => "certificates-route" }));
vi.mock("../src/pages/main-blog", () => ({ default: () => "blogs-listing-route" }));
vi.mock("../src/pages/all-blogs", () => ({ default: () => "all-blogs-archive-route" }));
vi.mock("../src/pages/blog-article", () => ({ default: () => "blog-article-route" }));
vi.mock("../src/pages/ShopifyLiquidSectionsPage", () => ({ default: () => <h1>liquid-sections-route</h1> }));
vi.mock("../src/pages/ShopifyRedirectValidatorPage", () => ({ default: () => <h1>redirect-validator-route</h1> }));
vi.mock("../src/resources/ResourcesPage", () => ({ default: () => <h1>resources-hub-route</h1> }));
vi.mock("../src/resources/CategoryPage", () => ({ default: ({ categoryId }: { categoryId: string }) => <h1>{categoryId}-resource-route</h1> }));
vi.mock("../src/components/ScopedLenisLayout", () => ({ default: () => <div data-testid="lenis-route-layout"><Outlet /></div> }));

afterEach(() => cleanup());

describe("application route table", () => {
  it.each([
    ["/", "homepage-route"],
    ["/projects", "projects-listing-route"],
    ["/projects/example", "project-detail-route"],
    ["/projects/example-two", "project-detail-route"],
    ["/certificate", "certificates-route"],
    ["/blogs", "blogs-listing-route"],
    ["/all-blogs/page/2", "all-blogs-archive-route"],
    ["/blogs/shopify-migration-freelance-developer", "blog-article-route"],
    ["/blogs/magento-to-shopify-migration", "blog-article-route"],
    ["/resources/shopify-liquid-sections", "liquid-sections-route"],
    ["/resources/shopify-redirect-validator", "redirect-validator-route"],
    ["/resources", "resources-hub-route"],
    ["/resources/free-code", "free-code-resource-route"],
    ["/resources/guides", "guides-resource-route"],
    ["/resources/tools", "tools-resource-route"],
    ["/resources/instructions", "instructions-resource-route"],
    ["/contact", "contact-route"],
  ])("maps %s to its existing page", async (path, expected) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <AppRouter />
      </MemoryRouter>,
    );
    expect(await screen.findByText(expected)).toBeTruthy();
    if (path === "/projects" || path.startsWith("/projects/") || path === "/certificate" || path === "/blogs" || path.startsWith("/blogs/") || path.startsWith("/all-blogs/") || path.startsWith("/resources")) {
      expect(screen.getByTestId("lenis-route-layout")).toBeTruthy();
    }
  });

  it.each(["/downloads", "/new-updates/projects", "/retired-content", "/retired-content/example"])(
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
