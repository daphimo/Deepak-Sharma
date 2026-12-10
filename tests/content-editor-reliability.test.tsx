import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";

const api = vi.hoisted(() => ({ fetch: vi.fn(), upsert: vi.fn(), from: vi.fn() }));
vi.mock("../src/lib/supabaseClient", () => ({
  supabase: {
    from: api.from,
    storage: { from: vi.fn(() => ({ remove: vi.fn() })) },
  },
}));
vi.mock("../src/admin/useRequireAuth", () => ({ useRequireAuth: () => false }));
vi.mock("../src/hooks/use-upload-file", () => ({
  useUploadFile: () => ({ uploadFile: vi.fn(), isUploading: false, progress: 0, uploadingFile: undefined, uploadError: null }),
}));
vi.mock("../src/components/SupabaseImageUpload", () => ({
  SupabaseImageUpload: ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
    <label>{label}<input value={value} onChange={(event) => onChange(event.target.value)} /></label>
  ),
}));

import ContentEditor from "../src/admin/ContentEditor";

function configureFetch(result: unknown) {
  api.from.mockReturnValue({
    select: () => ({ limit: () => ({ maybeSingle: api.fetch }) }),
    upsert: api.upsert,
  });
  api.fetch.mockImplementationOnce(() => result);
}

function renderEditor() {
  return render(<ContentEditor />);
}

beforeEach(() => {
  api.from.mockReset();
  api.fetch.mockReset();
  api.upsert.mockReset();
});
afterEach(() => cleanup());

describe("ContentEditor failure and data integrity behavior", () => {
  it.each([
    ["returns an error", () => Promise.resolve({ data: null, error: { message: "private provider detail" } })],
    ["rejects", () => Promise.reject(new Error("private transport detail"))],
  ])("shows a retryable fetch error when the request %s", async (_label, result) => {
    configureFetch(result());
    api.fetch.mockResolvedValueOnce({ data: { id: 3, Email: "editor@example.com", Phone: "", Downloads: [] }, error: null });
    renderEditor();
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect((await screen.findByDisplayValue("editor@example.com")).getAttribute("type")).toBe("email");
  });

  it.each([
    ["returns an error", () => Promise.resolve({ error: { message: "private provider detail" } })],
    ["rejects", () => Promise.reject(new Error("private transport detail"))],
  ])("preserves entered fields and resets loading when save %s", async (_label, result) => {
    configureFetch(Promise.resolve({ data: { id: 3, Email: "before@example.com", Phone: "", Downloads: [] }, error: null }));
    api.upsert.mockImplementationOnce(result);
    renderEditor();
    const email = await screen.findByDisplayValue("before@example.com");
    fireEvent.change(email, { target: { value: "after@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Unable to save site content. Your changes are still here; please retry.")).toBeTruthy();
    expect((screen.getByDisplayValue("after@example.com") as HTMLInputElement).value).toBe("after@example.com");
    await waitFor(() => expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(false));
  });

  it("preserves malformed stored entries when a valid download is edited", async () => {
    const legacyEntry = { name: "Old download", legacyFlag: true };
    const rawDownloads = [
      { name: "Guide", description: "Original", file: "https://files.example/guide.pdf", storagePath: "downloads/guide.pdf" },
      legacyEntry,
      "unrecognized legacy value",
    ];
    configureFetch(Promise.resolve({ data: { id: 3, Email: "", Phone: "", Downloads: rawDownloads }, error: null }));
    api.upsert.mockResolvedValueOnce({ error: null });
    renderEditor();
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.change(screen.getByPlaceholderText("Description"), { target: { value: "Updated description" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(api.upsert).toHaveBeenCalledTimes(1));
    const saved = api.upsert.mock.calls[0][0] as { Downloads: unknown[] };
    expect(saved.Downloads).toEqual([
      { ...rawDownloads[0], description: "Updated description" },
      legacyEntry,
      "unrecognized legacy value",
    ]);
  });
});
