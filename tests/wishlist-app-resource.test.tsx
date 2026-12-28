import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import WishlistAppResourcePage from "../src/resources/WishlistAppResourcePage";

afterEach(cleanup);

describe("Wishlist App resource", () => {
  it("switches synthetic API examples without making network requests", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<MemoryRouter><WishlistAppResourcePage /></MemoryRouter>);
    const group = screen.getByRole("group", { name: "API example" });
    const guest = within(group).getByRole("button", { name: "Guest" });
    fireEvent.click(guest);
    expect(guest.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/401 Unauthorized · Synthetic guest/)).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it("provides source downloads and related storefront guidance", () => {
    render(<MemoryRouter><WishlistAppResourcePage /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Wishlist app repository" }).getAttribute("href")).toBe("https://github.com/daphimo/wishlist-app");
    const setup = document.querySelector("#local-setup");
    expect(setup?.textContent).toContain("npm run setup");
    expect(setup?.querySelector("a[download]")?.getAttribute("href")).toBe("/resources/free-code/wishlist-app/examples/setup.sh");
    expect(screen.getByRole("link", { name: /Open storefront wishlist guide/ }).getAttribute("href")).toBe("/resources/guides/how-to-add-wishlist-in-shopify-for-free");
    expect(screen.getByText(/This resource does not grant a license/)).toBeTruthy();
  });
});
