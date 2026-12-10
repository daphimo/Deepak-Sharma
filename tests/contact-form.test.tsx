import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import emailjs from "@emailjs/browser";
import { MemoryRouter } from "react-router-dom";
import { useContactForm } from "../src/hooks/use-contact-form";
const { maybeSingle } = vi.hoisted(() => ({ maybeSingle: vi.fn() }));

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));
vi.mock("../src/lib/supabaseClient", () => ({
  supabase: { from: vi.fn(() => ({ select: vi.fn().mockReturnThis(), limit: vi.fn().mockReturnThis(), maybeSingle })) },
}));

import Contact from "../src/components/contact/ContactPage";

function ContactFormHarness() {
  const { formRef, loading, status, sendEmail } = useContactForm();

  return (
    <form ref={formRef} onSubmit={sendEmail}>
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Test User" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.invalid" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "A mocked test message" } });
}

afterEach(() => { cleanup(); vi.clearAllMocks(); vi.unstubAllGlobals(); });

describe("useContactForm", () => {
  it("exposes programmatically labeled required fields in the original contact form", async () => {
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    vi.stubGlobal("ResizeObserver", class { observe = vi.fn(); disconnect = vi.fn(); constructor() {} });
    vi.stubGlobal("IntersectionObserver", class { observe = vi.fn(); disconnect = vi.fn(); unobserve = vi.fn(); constructor() {} });
    render(<MemoryRouter><Contact /></MemoryRouter>);
    const name = screen.getByRole("textbox", { name: "Full name" }) as HTMLInputElement;
    const email = screen.getByRole("textbox", { name: "Email address" }) as HTMLInputElement;
    const message = screen.getByRole("textbox", { name: "Message" }) as HTMLTextAreaElement;
    expect(name.required && email.required && message.required).toBe(true);
    expect(name.closest("form")?.checkValidity()).toBe(false);
    expect(screen.getByRole("button", { name: "Send message" })).toBeTruthy();
  });

  it("blocks required and malformed fields through native form validation", () => {
    render(<ContactFormHarness />);
    const form = screen.getByRole("button", { name: "Send Message" }).closest("form");
    expect(form?.checkValidity()).toBe(false);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Test User" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "not-an-email" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "A test message" } });
    expect(form?.checkValidity()).toBe(false);
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it("guards duplicate sends, exposes loading, and resets fields after success", async () => {
    let resolveSend: ((value: { status: number; text: string }) => void) | undefined;
    vi.mocked(emailjs.sendForm).mockImplementationOnce(() => new Promise((resolve) => {
      resolveSend = resolve;
    }));

    render(<ContactFormHarness />);
    fillValidForm();
    const form = screen.getByRole("button", { name: "Send Message" }).closest("form");
    if (!form) throw new Error("Contact form was not rendered");

    fireEvent.submit(form);
    expect((screen.getByRole("button", { name: "Sending..." }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.submit(form);
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect(emailjs.sendForm).toHaveBeenCalledWith(
      "codenimata",
      "template_lv6gk0n",
      form,
      "tJmy4H9Fuf1ebrq7Z",
    );

    resolveSend?.({ status: 200, text: "OK" });
    expect((await screen.findByRole("status")).textContent).toContain("Message sent successfully");
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Email") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("");
    expect((screen.getByRole("button", { name: "Send Message" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("reports EmailJS failure and restores the submit control", async () => {
    vi.mocked(emailjs.sendForm).mockRejectedValueOnce(new Error("Mock failure"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ContactFormHarness />);
    fillValidForm();
    fireEvent.submit(screen.getByRole("button", { name: "Send Message" }).closest("form")!);

    expect((await screen.findByRole("status")).textContent).toContain("Failed to send");
    expect((screen.getByRole("button", { name: "Send Message" }) as HTMLButtonElement).disabled).toBe(false);
  });
});
