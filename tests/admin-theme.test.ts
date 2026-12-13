import { afterEach, describe, expect, it } from "vitest";
import { ADMIN_THEME_STORAGE_KEY, getAdminTheme, saveAdminTheme } from "../src/lib/admin-theme";

describe("admin theme preference", () => {
  afterEach(() => window.localStorage.removeItem(ADMIN_THEME_STORAGE_KEY));

  it("defaults to dark mode when no preference is saved", () => {
    window.localStorage.removeItem(ADMIN_THEME_STORAGE_KEY);
    expect(getAdminTheme()).toBe("dark");
  });

  it("restores and persists either selected theme", () => {
    saveAdminTheme("light");
    expect(getAdminTheme()).toBe("light");
    saveAdminTheme("dark");
    expect(getAdminTheme()).toBe("dark");
  });

  it("falls back to dark mode for an invalid saved value", () => {
    window.localStorage.setItem(ADMIN_THEME_STORAGE_KEY, "sepia");
    expect(getAdminTheme()).toBe("dark");
  });
});
