import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import WishlistGuidePage from "../src/resources/WishlistGuidePage";

afterEach(cleanup);

describe("Shopify wishlist guide", () => {
  it("switches between local and account storage modes accessibly", () => {
    render(
      <MemoryRouter>
        <WishlistGuidePage />
      </MemoryRouter>,
    );

    const local = screen.getByRole("button", { name: "Browser only" });
    const account = screen.getByRole("button", { name: "Customer account" });
    expect(local.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(account);
    expect(account.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/signed Shopify app-proxy request/)).toBeTruthy();
  });

  it("searches all source paths and exposes complete downloads inside disclosures", () => {
    render(
      <MemoryRouter>
        <WishlistGuidePage />
      </MemoryRouter>,
    );
    const search = screen.getByRole("searchbox", {
      name: "Find a file by path",
    });
    expect(search.className).toContain("placeholder:text-white/60");
    fireEvent.change(search, { target: { value: "assets/wishlist-sync.js" } });
    expect(screen.getByText("1 file")).toBeTruthy();
    const disclosure = screen.getByText("assets/wishlist-sync.js");
    fireEvent.click(disclosure);
    const region = disclosure.closest("details");
    expect(region?.querySelector("pre code")?.textContent).toContain(
      "shopify-wishlist-pending-sync",
    );
    expect(
      within(region as HTMLElement)
        .getByRole("link", { name: "Download file" })
        .getAttribute("href"),
    ).toContain("/source/assets/wishlist-sync.js");
    fireEvent.change(search, { target: { value: "no-such-file" } });
    expect(
      screen.getByText("No files match. Clear the search to see all files."),
    ).toBeTruthy();
  });

  it("keeps checklist state in the page and exposes repository links", () => {
    render(
      <MemoryRouter>
        <WishlistGuidePage />
      </MemoryRouter>,
    );
    const check = screen.getByRole("checkbox", {
      name: /Heart state and count update/,
    });
    fireEvent.click(check);
    expect((check as HTMLInputElement).checked).toBe(true);
    expect(
      screen.getByRole("link", { name: /Cocopoco theme/ }).getAttribute("href"),
    ).toBe("https://github.com/daphimo/Cocopoco");
    expect(
      screen
        .getByRole("link", { name: "Wishlist app", exact: true })
        .getAttribute("href"),
    ).toBe("https://github.com/daphimo/wishlist-app");
  });
});
