import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CategoryPage from "../src/resources/CategoryPage";
import InstallShopifyLiquidSectionsGuide from "../src/resources/InstallShopifyLiquidSectionsGuide";

describe("developer resource editorial routes", () => {
  it("filters published tools within the current category", () => {
    render(<MemoryRouter initialEntries={["/resources/tools"]}><CategoryPage categoryId="tools" /></MemoryRouter>);
    expect(screen.getByText("1 resource")).toBeTruthy();
    const categorySearch = screen.getByRole("searchbox", { name: "Search this category" });
    expect(categorySearch.className).toContain("placeholder:text-white/60");
    fireEvent.change(categorySearch, { target: { value: "nothing matches" } });
    expect(screen.getByText("No matching resources")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByText("Shopify redirect CSV validator")).toBeTruthy();
  });

  it("renders the nested install guide with a usable exact-source copy control", () => {
    render(<MemoryRouter initialEntries={["/resources/guides/install-shopify-liquid-sections"]}><Routes><Route path="/resources/guides/install-shopify-liquid-sections" element={<InstallShopifyLiquidSectionsGuide />} /></Routes></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Install the Shopify Liquid sections" })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "On this page" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Download .liquid" }).getAttribute("href")).toBe("/resources/shopify-liquid-sections/responsive-image-text.liquid");
  });
});
