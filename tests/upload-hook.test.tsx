import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import { MAX_UPLOAD_BYTES } from "../src/lib/upload-validation";
import { useUploadFile } from "../src/hooks/use-upload-file";

const { uploadMock, bucketMock } = vi.hoisted(() => {
  const uploadMock = vi.fn();
  const getPublicUrlMock = vi.fn(() => ({ data: { publicUrl: "https://storage.example/file" } }));
  const bucketMock = vi.fn(() => ({ upload: uploadMock, getPublicUrl: getPublicUrlMock }));
  return { uploadMock, bucketMock };
});

vi.mock("../src/lib/supabaseClient", () => ({
  supabase: { storage: { from: bucketMock } },
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("useUploadFile", () => {
  it("uploads a valid image and returns its public URL", async () => {
    uploadMock.mockResolvedValueOnce({ data: { id: "file-id", path: "projects/cover.png" }, error: null });
    const { result } = renderHook(() => useUploadFile({ purpose: "image" }));

    await act(async () => {
      await expect(result.current.uploadFile(new File(["image"], "cover.png", { type: "image/png" })))
        .resolves.toMatchObject({ url: "https://storage.example/file" });
    });

    expect(bucketMock).toHaveBeenCalledTimes(2);
    expect(uploadMock).toHaveBeenCalledTimes(1);
    expect(result.current.uploadError).toBeNull();
  });

  it.each([
    ["unsupported type", new File(["no"], "payload.svg", { type: "image/svg+xml" })],
    ["oversized image", new File([new Uint8Array(MAX_UPLOAD_BYTES + 1)], "large.png", { type: "image/png" })],
    ["empty image", new File([], "empty.png", { type: "image/png" })],
  ])("rejects %s before contacting Storage", async (_label, file) => {
    const { result } = renderHook(() => useUploadFile({ purpose: "image" }));

    await act(async () => {
      await expect(result.current.uploadFile(file)).rejects.toThrow();
    });

    expect(uploadMock).not.toHaveBeenCalled();
    expect(result.current.isUploading).toBe(false);
    expect(result.current.uploadError).toBeTruthy();
  });

  it("reports Supabase upload failures without losing the provider message", async () => {
    uploadMock.mockResolvedValueOnce({ data: null, error: { message: "Storage policy rejected upload" } });
    const { result } = renderHook(() => useUploadFile({ purpose: "download" }));

    await act(async () => {
      await expect(result.current.uploadFile(new File(["pdf"], "resume.pdf", { type: "application/pdf" })))
        .rejects.toThrow("Storage policy rejected upload");
    });

    expect(uploadMock).toHaveBeenCalledTimes(1);
    expect(result.current.uploadError).toBe("Storage policy rejected upload");
    expect(result.current.isUploading).toBe(false);
  });

  it("prevents a duplicate upload request while the first is pending", async () => {
    let resolveUpload: ((value: { data: { id: string; path: string }; error: null }) => void) | undefined;
    uploadMock.mockImplementationOnce(() => new Promise((resolve) => { resolveUpload = resolve; }));
    const { result } = renderHook(() => useUploadFile({ purpose: "image" }));
    const file = new File(["image"], "cover.png", { type: "image/png" });
    let firstUpload: Promise<unknown>;

    await act(async () => {
      firstUpload = result.current.uploadFile(file);
      await expect(result.current.uploadFile(file)).rejects.toThrow("already in progress");
    });

    expect(uploadMock).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolveUpload?.({ data: { id: "file-id", path: "projects/cover.png" }, error: null });
      await firstUpload!;
    });
    expect(result.current.isUploading).toBe(false);
  });
});
