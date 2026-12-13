export type AdminTheme = "light" | "dark";

export const ADMIN_THEME_STORAGE_KEY = "portfolio-admin-theme";

export function getAdminTheme(): AdminTheme {
  try {
    return window.localStorage.getItem(ADMIN_THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function saveAdminTheme(theme: AdminTheme) {
  try {
    window.localStorage.setItem(ADMIN_THEME_STORAGE_KEY, theme);
  } catch {
    // The selected theme still applies for the current session if storage is unavailable.
  }
}
