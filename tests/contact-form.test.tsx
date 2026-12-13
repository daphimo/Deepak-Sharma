import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useContactForm } from "../src/hooks/use-contact-form";

function ContactFormHarness() {
  const { formRef, loading, status, sendEmail } = useContactForm();
  return <form ref={formRef} onSubmit={sendEmail}>
    <label>Website URL<input name="website_url" type="url" required /></label>
    <label>Work Email<input name="email" type="email" required /></label>
    <label>What needs work?<select name="primary_goal" required defaultValue=""><option value="" disabled>Choose a goal</option><option value="speed">Speed</option></select></label>
    <label>Platform<select name="platform" required defaultValue=""><option value="" disabled>Choose a platform</option><option value="shopify">Shopify</option></select></label>
    <label>Anything else?<textarea name="message" /></label>
    <button type="submit" disabled={loading}>{loading ? "Sending Request..." : "Get My Free Audit"}</button>
    {status && <p role={status.startsWith("Something went wrong") ? "alert" : "status"}>{status}</p>}
  </form>;
}

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Website URL"), { target: { value: "https://example.com" } });
  fireEvent.change(screen.getByLabelText("Work Email"), { target: { value: "test@example.com" } });
  fireEvent.change(screen.getByLabelText("What needs work?"), { target: { value: "speed" } });
  fireEvent.change(screen.getByLabelText("Platform"), { target: { value: "shopify" } });
  fireEvent.change(screen.getByLabelText("Anything else?"), { target: { value: "Please review mobile performance." } });
}

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("useContactForm", () => {
  it("blocks missing and malformed required fields through native form validation", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactFormHarness />);
    const form = screen.getByRole("button", { name: "Get My Free Audit" }).closest("form")!;
    expect(form.checkValidity()).toBe(false);
    fillValidForm();
    expect(form.checkValidity()).toBe(true);
    fireEvent.change(screen.getByLabelText("Work Email"), { target: { value: "not-an-email" } });
    expect(form.checkValidity()).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts the current form fields, blocks duplicate sends, exposes loading, and resets on success", async () => {
    let resolveRequest: ((value: Response) => void) | undefined;
    const fetchMock = vi.fn(() => new Promise<Response>((resolve) => { resolveRequest = resolve; }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactFormHarness />);
    fillValidForm();
    const form = screen.getByRole("button", { name: "Get My Free Audit" }).closest("form")!;

    fireEvent.submit(form);
    expect((screen.getByRole("button", { name: "Sending Request..." }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.submit(form);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST", headers: { "Content-Type": "application/json" } }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body as string)).toEqual({
      website_url: "https://example.com", email: "test@example.com", primary_goal: "speed", platform: "shopify", message: "Please review mobile performance.",
    });

    resolveRequest?.({ ok: true, status: 200, json: async () => ({}), text: async () => "OK" } as Response);
    expect((await screen.findByRole("status")).textContent).toContain("Your audit request is in");
    expect((screen.getByLabelText("Website URL") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Work Email") as HTMLInputElement).value).toBe("");
    expect((screen.getByRole("button", { name: "Get My Free Audit" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("reports API failure and restores the submit control", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ error: "Server unavailable" }) }));
    render(<ContactFormHarness />);
    fillValidForm();
    fireEvent.submit(screen.getByRole("button", { name: "Get My Free Audit" }).closest("form")!);
    expect((await screen.findByRole("alert")).textContent).toContain("Something went wrong");
    expect((screen.getByRole("button", { name: "Get My Free Audit" }) as HTMLButtonElement).disabled).toBe(false);
  });
});
