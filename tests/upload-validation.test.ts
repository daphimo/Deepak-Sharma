import { describe, expect, it } from "vitest";
import { MAX_UPLOAD_BYTES, validateUploadFile } from "../src/lib/upload-validation";

describe("upload validation", () => {
  it("accepts a supported, size-limited image and the existing PDF download type", () => {
    expect(validateUploadFile(new File(["png"], "cover.PNG", { type: "image/png" }), "image")).toBeNull();
    expect(validateUploadFile(new File(["pdf"], "resume.pdf", { type: "application/pdf" }), "download")).toBeNull();
  });

  it("rejects unsupported and mismatched image types", () => {
    expect(validateUploadFile(new File(["svg"], "cover.svg", { type: "image/svg+xml" }), "image"))
      .toMatch(/PNG, JPEG, WebP, AVIF, or GIF/);
    expect(validateUploadFile(new File(["png"], "cover.jpg", { type: "image/png" }), "image"))
      .toMatch(/PNG, JPEG, WebP, AVIF, or GIF/);
  });

  it("rejects oversized and empty images and download files", () => {
    const oversized = new File([new Uint8Array(MAX_UPLOAD_BYTES + 1)], "large.png", { type: "image/png" });
    const emptyImage = new File([], "empty.png", { type: "image/png" });
    const oversizedPdf = new File([new Uint8Array(MAX_UPLOAD_BYTES + 1)], "large.pdf", { type: "application/pdf" });
    expect(validateUploadFile(oversized, "image")).toMatch(/10 MiB/);
    expect(validateUploadFile(emptyImage, "image")).toMatch(/empty/);
    expect(validateUploadFile(oversizedPdf, "download")).toMatch(/10 MiB/);
  });

  it("accepts only PDFs for the current download upload data", () => {
    expect(validateUploadFile(new File(["doc"], "resume.docx", { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }), "download"))
      .toMatch(/Only PDF/);
  });
});
