export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

const IMAGE_TYPES: Record<string, readonly string[]> = {
  "image/avif": ["avif"],
  "image/gif": ["gif"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/webp": ["webp"],
};

export type UploadPurpose = "image" | "download";

export function validateUploadFile(file: File, purpose: UploadPurpose): string | null {
  if (!file || typeof file.size !== "number" || typeof file.name !== "string") {
    return "Choose a valid file to upload.";
  }
  if (file.size <= 0) return "The selected file is empty.";
  if (file.size > MAX_UPLOAD_BYTES) return "Files must be 10 MiB or smaller.";

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (purpose === "image") {
    const allowedExtensions = IMAGE_TYPES[file.type];
    if (!allowedExtensions || !extension || !allowedExtensions.includes(extension)) {
      return "Choose a PNG, JPEG, WebP, AVIF, or GIF image.";
    }
    return null;
  }

  if (file.type !== "application/pdf" || extension !== "pdf") {
    return "Only PDF files are currently supported for downloads.";
  }
  return null;
}
