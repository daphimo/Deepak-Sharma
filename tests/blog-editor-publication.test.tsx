import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const api = vi.hoisted(() => ({ insert: vi.fn(), from: vi.fn() }));
vi.mock("../src/lib/supabaseClient", () => ({ supabase: { from: api.from } }));
vi.mock("../src/admin/useRequireAuth", () => ({ useRequireAuth: () => false }));
vi.mock("../src/components/QuillEditor", () => ({
  QuillEditor: ({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder?: string }) => (
    <textarea aria-label="Blog body" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
  ),
}));
vi.mock("../src/components/SupabaseImageUpload", () => ({
  SupabaseImageUpload: () => <div />,
}));

import BlogEditor from "../src/admin/BlogEditor";

beforeEach(() => {
  Object.defineProperty(window, "scrollTo", { configurable: true, value: vi.fn() });
  api.insert.mockReset();
  api.from.mockReturnValue({ insert: api.insert });
  api.insert.mockResolvedValue({ error: null });
});
afterEach(() => cleanup());

describe("BlogEditor publication confirmation", () => {
  it.each([
    [true, "Blog published successfully!"],
    [false, "Blog saved as an unpublished draft."],
  ])("confirms the saved publication state (%s)", async (published, message) => {
    render(<MemoryRouter><BlogEditor /></MemoryRouter>);
    fireEvent.change(screen.getByPlaceholderText("Enter blog title..."), { target: { value: "Publication test" } });
    fireEvent.change(screen.getByPlaceholderText("Write and format your blog content..."), { target: { value: "Body" } });
    const toggle = screen.getByRole("checkbox", { name: /Published to public/ });
    if (!published) fireEvent.click(toggle);
    fireEvent.click(screen.getByRole("button", { name: "Publish Blog" }));
    await waitFor(() => expect(api.insert).toHaveBeenCalledTimes(1));
    expect(api.insert.mock.calls[0][0][0].is_published).toBe(published);
    expect(await screen.findByText(message)).toBeTruthy();
  });
});
