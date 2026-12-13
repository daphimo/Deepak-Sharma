import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";

const mocks = vi.hoisted(() => ({ maybeSingle: vi.fn(), form: { loading: false, status: "" } }));
vi.mock("../src/lib/supabaseClient", () => ({
  supabase: { from: vi.fn(() => ({ select: vi.fn().mockReturnThis(), limit: vi.fn().mockReturnThis(), maybeSingle: mocks.maybeSingle })) },
}));
vi.mock("../src/components/home/sections/LunarGravityCard", () => ({ default: () => null }));
vi.mock("../src/hooks/use-contact-form", () => ({ useContactForm: () => ({ formRef: { current: null }, loading: mocks.form.loading, status: mocks.form.status, sendEmail: vi.fn() }) }));

import ContactSlide from "../src/components/home/sections/ContactSlide";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.clearAllMocks(); mocks.form.loading = false; mocks.form.status = ""; });

describe("contact slide contact details request", () => {
  it("loads and displays backend-managed contact details", async () => {
    mocks.maybeSingle.mockResolvedValueOnce({ data: { Email: "person@example.com", Phone: "+15551234567", Downloads: [] }, error: null });
    render(<ContactSlide />);
    expect(screen.getByRole("status").textContent).toContain("Loading contact details");
    expect(await screen.findByText("person@example.com")).toBeTruthy();
    expect(screen.getByText("+15551234567")).toBeTruthy();
  });

  it("shows returned errors and leaves the form and social links available", async () => {
    mocks.maybeSingle.mockResolvedValueOnce({ data: null, error: new Error("backend unavailable") });
    render(<ContactSlide />);
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Website URL" })).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Work Email" })).toBeTruthy();
    expect(screen.getByRole("combobox", { name: "What needs work?" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeTruthy();
  });

  it("handles rejected requests without leaving loading active", async () => {
    mocks.maybeSingle.mockRejectedValueOnce(new Error("network failure"));
    render(<ContactSlide />);
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Loading contact details…")).toBeNull();
  });

  it("ends the loading state when the request times out", async () => {
    vi.useFakeTimers();
    mocks.maybeSingle.mockReturnValueOnce(new Promise(() => {}));
    render(<ContactSlide />);
    await act(async () => { await vi.advanceTimersByTimeAsync(12001); });
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.queryByText("Loading contact details…")).toBeNull();
  });

  it("labels every required field and announces form submission outcomes", () => {
    render(<ContactSlide />);
    const website = screen.getByRole("textbox", { name: "Website URL" }) as HTMLInputElement;
    const email = screen.getByRole("textbox", { name: "Work Email" }) as HTMLInputElement;
    const goal = screen.getByRole("combobox", { name: "What needs work?" }) as HTMLSelectElement;
    const platform = screen.getByRole("combobox", { name: "Platform" }) as HTMLSelectElement;
    expect(website.required && email.required && goal.required && platform.required).toBe(true);
    expect(website.closest("form")?.checkValidity()).toBe(false);

    cleanup();
    mocks.form.loading = true;
    render(<ContactSlide />);
    expect(screen.getAllByText("Sending Request...")).toHaveLength(2);
    expect((screen.getByRole("button", { name: "Sending Request..." }) as HTMLButtonElement).disabled).toBe(true);

    cleanup();
    mocks.form.loading = false;
    mocks.form.status = "Something went wrong. Please try again.";
    render(<ContactSlide />);
    expect(screen.getByRole("alert").textContent).toContain("Something went wrong");
  });
});
