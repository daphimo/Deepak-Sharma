import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

const uploadState = vi.hoisted(() => ({ isUploading: false, progress: 0, uploadingFile: null as File | null, uploadError: null as string | null }));
vi.mock("../src/hooks/use-upload-file", () => ({ useUploadFile: () => ({ ...uploadState, uploadFile: vi.fn() }) }));

import { SupabaseImageUpload } from "../src/components/SupabaseImageUpload";

afterEach(() => {
  cleanup();
  uploadState.isUploading = false;
  uploadState.progress = 0;
  uploadState.uploadingFile = null;
  uploadState.uploadError = null;
  vi.restoreAllMocks();
});

describe("image upload accessibility", () => {
  it("labels the URL field and exposes a named file picker action", () => {
    render(<SupabaseImageUpload label="Cover photo" onChange={vi.fn()} />);
    const urlField = screen.getByRole("textbox", { name: "Upload or paste an image URL" });
    expect(urlField.getAttribute("aria-describedby")).toBeTruthy();

    const chooseFile = screen.getByRole("button", { name: "Choose file" });
    const fileInputId = chooseFile.getAttribute("aria-controls");
    expect(fileInputId).toBeTruthy();
    expect(document.getElementById(fileInputId!)?.getAttribute("aria-label")).toBe("Choose Cover photo file");
    const clickInput = vi.spyOn(HTMLInputElement.prototype, "click");
    fireEvent.click(chooseFile);
    expect(clickInput).toHaveBeenCalled();
  });

  it("announces uploads and exposes progress as a progress bar", () => {
    uploadState.isUploading = true;
    uploadState.progress = 63;
    uploadState.uploadingFile = new File(["image"], "cover.png", { type: "image/png" });
    render(<SupabaseImageUpload label="Cover photo" onChange={vi.fn()} />);
    expect(screen.getByRole("status").textContent).toContain("cover.png");
    expect(screen.getByRole("progressbar", { name: "Uploading cover.png" }).getAttribute("aria-valuenow")).toBe("63");
    expect((screen.getByRole("button", { name: "Uploading..." }) as HTMLButtonElement).disabled).toBe(true);
  });
});
