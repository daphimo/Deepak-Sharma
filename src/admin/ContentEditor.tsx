import { type ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import type { Json, Tables } from "../types/database.types";
import { supabase } from "../lib/supabaseClient";
import { useRequireAuth } from "./useRequireAuth";
import {
  CheckCircle2,
  Loader2,
  RefreshCw,
  Save,
  UploadCloud,
  X,
  XCircle,
} from "lucide-react";
import { useUploadFile } from "../hooks/use-upload-file";
import { SupabaseImageUpload } from "../components/SupabaseImageUpload";
import { safeEmailHref, safeImageUrl, safePhoneHref, safeWebUrl } from "../lib/portfolio-urls";

type PopupState = { type: "success" | "error"; message: string } | null;
const STORAGE_BUCKET = import.meta.env.VITE_SUPABASE_STORAGE_BUCKET || "public";
type ContentRow = Partial<Tables<"Contents">> & Pick<Tables<"Contents">, "Email" | "Phone" | "Downloads">;

export default function ContentEditor() {
  const checkingAuth = useRequireAuth();
  const [row, setRow] = useState<ContentRow | null>(null);
  const [id, setId] = useState<number | null>(null);
  const [popup, setPopup] = useState<PopupState>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const originalDownloads = useRef<Json | undefined>(undefined);

  const showPopup = (type: "success" | "error", message: string) => {
    setPopup({ type, message });
    setTimeout(() => setPopup(null), 2500);
  };

  const fetchContent = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const { data, error } = await supabase
        .from("Contents")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) {
        if (error.message.includes("coerce")) {
          const emptyRow = { Email: "", Phone: "", Downloads: [] };
          setRow(emptyRow);
          originalDownloads.current = emptyRow.Downloads;
          setId(null);
          return;
        }
        setLoadError(true);
        showPopup("error", "Unable to load site content. Please retry.");
        return;
      }
      const nextRow = data || { Email: "", Phone: "", Downloads: [] };
      setRow(nextRow);
      originalDownloads.current = nextRow.Downloads;
      setId(data?.id ?? null);
    } catch {
      setLoadError(true);
      showPopup("error", "Unable to load site content. Please retry.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!checkingAuth) void fetchContent();
  }, [checkingAuth, fetchContent]);

  const handleChange = (key: "image" | "Email" | "Phone" | "Downloads", value: string | Json) => {
    setRow((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = async () => {
    if (!row || loading) return;
    if (row.Email && !safeEmailHref(row.Email)) {
      showPopup("error", "Enter a valid email address.");
      return;
    }
    if (row.Phone && !safePhoneHref(row.Phone)) {
      showPopup("error", "Enter a valid phone number.");
      return;
    }
    if (row.image && !safeImageUrl(row.image)) {
      showPopup("error", "The site image must use a valid HTTP, HTTPS, or same-site URL.");
      return;
    }
    if (!isJsonSerializable(row.Downloads)) {
      showPopup("error", "Downloads contain data that cannot be safely saved. Resolve the warning before saving.");
      return;
    }
    let changedItems: Json[] = [];
    if (Array.isArray(row.Downloads)) {
      const oldItems = Array.isArray(originalDownloads.current) ? originalDownloads.current : [];
      changedItems = row.Downloads.filter((item) =>
        item && typeof item === "object" && !Array.isArray(item) && !oldItems.includes(item),
      );
      if (changedItems.some((item) => !isDownloadItem(item))) {
        showPopup("error", "A newly edited download entry is incomplete. Review it before saving.");
        return;
      }
    }
    if (changedItems.some((item) => isDownloadItem(item) && item.file.trim().length > 0 && !safeWebUrl(item.file))) {
      showPopup("error", "Each edited download or profile must use a valid HTTP, HTTPS, or same-site URL.");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...row, id: id ?? 1 };
      const { error } = await supabase
        .from("Contents")
        .upsert(payload, { onConflict: "id" });
      if (error) {
        showPopup("error", "Unable to save site content. Your changes are still here; please retry.");
      } else {
        showPopup("success", "Content saved");
        setId(payload.id);
        originalDownloads.current = row.Downloads;
      }
    } catch {
      showPopup("error", "Unable to save site content. Your changes are still here; please retry.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="p-6 bg-[var(--card)] backdrop-blur-md border border-white/20 shadow-lg rounded-2xl w-full max-w-md text-center">
          Checking session...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-black">
      {popup && <Popup type={popup.type} message={popup.message} />}

      <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              Content Editor
            </h1>
            <p className="text-sm text-gray-600">
              Edit the single content row and save changes (upsert by id).
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 text-white px-4 py-2 font-medium shadow hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

        {!row && (
          <div className="flex items-center gap-2 text-gray-600">
            {loadError ? (
              <div role="alert" className="flex items-center gap-3 text-red-700">
                <span>Unable to load site content.</span>
                <button type="button" onClick={() => void fetchContent()} className="underline">Retry</button>
              </div>
            ) : <><RefreshCw className="w-4 h-4 animate-spin" /> Loading content...</>}
          </div>
        )}

        {row && (
          <SupabaseImageUpload
            label="Cover Image"
            value={row.image || ""}
            onChange={(url) => handleChange("image", url)}
            helperText="Uploads to Supabase and saves the public URL."
            className="mb-4"
          />
        )}

        {row && (
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={row.Email || ""}
                onChange={(e) => handleChange("Email", e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <input
                type="text"
                value={row.Phone || ""}
                onChange={(e) => handleChange("Phone", e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800"
              />
            </div>

            <DownloadsField
              value={row.Downloads ?? []}
              onChange={(val) => handleChange("Downloads", val)}
              onNotify={showPopup}
            />
          </div>
        )}
      </div>
    </div>
  );
}

type DownloadItem = {
  name: string;
  description: string;
  file: string;
  storagePath?: string;
  kind?: "profile";
};

function isDownloadItem(value: Json): value is DownloadItem {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return typeof value.name === "string" && typeof value.description === "string" && typeof value.file === "string";
}

function isJsonSerializable(value: unknown) {
  if (value === undefined) return true;
  try {
    return JSON.stringify(value) !== undefined;
  } catch {
    return false;
  }
}

function DownloadsField({
  value,
  onChange,
  onNotify,
}: {
  value: Json;
  onChange: (val: Json) => void;
  onNotify?: (type: "success" | "error", message: string) => void;
}) {
  const rawEntries = Array.isArray(value) ? value as Json[] : null;
  const visibleEntries = rawEntries?.flatMap((entry, index) =>
    isDownloadItem(entry) ? [{ entry, index }] : [],
  ) ?? [];
  const malformedEntries = rawEntries ? rawEntries.length - visibleEntries.length : 0;
  const { uploadFile, isUploading, progress, uploadingFile, uploadError } = useUploadFile({
    pathPrefix: "downloads",
    purpose: "download",
  });
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadErrorIndex, setUploadErrorIndex] = useState<number | null>(null);
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);

  const updateItem = (index: number, key: keyof DownloadItem, val: string) => {
    if (!rawEntries) return;
    const next = rawEntries.map((item, itemIndex) =>
      itemIndex === index && isDownloadItem(item) ? { ...item, [key]: val } : item,
    );
    onChange(next);
  };

  const addItem = () => {
    if (rawEntries) onChange([...rawEntries, { name: "", description: "", file: "" }]);
  };

  const addProfile = () => {
    if (rawEntries) onChange([...rawEntries, { name: "LinkedIn", description: "", file: "", kind: "profile" }]);
  };

  const removeItem = (index: number) => {
    if (!rawEntries) return;
    onChange(rawEntries.filter((_, itemIndex) => itemIndex !== index));
  };

  const extractPathFromUrl = (url?: string) => {
    if (!url) return null;
    try {
      const bucketIndex = url.indexOf(`/${STORAGE_BUCKET}/`);
      if (bucketIndex === -1) return null;
      return url.substring(bucketIndex + STORAGE_BUCKET.length + 2);
    } catch {
      return null;
    }
  };

  const handleFileUpload = async (index: number, file: File) => {
    setUploadingIndex(index);
    setUploadErrorIndex(null);
    try {
      const uploaded = await uploadFile(file);
      if (uploaded?.url) {
        const next = (rawEntries ?? []).map((item, i) =>
          i === index && isDownloadItem(item)
            ? {
                ...item,
                name: item.name || uploaded.name,
                file: uploaded.url,
                storagePath: uploaded.path || uploaded.key,
              }
            : item
        );
        onChange(next);
        setUploadErrorIndex(null);
        onNotify?.("success", "File uploaded");
      } else {
        onNotify?.("error", "Upload failed");
      }
    } catch (error) {
      setUploadErrorIndex(index);
      onNotify?.("error", error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploadingIndex(null);
    }
  };

  const removeFromStorage = async (path?: string | null, url?: string) => {
    const storagePath = path || extractPathFromUrl(url);
    if (!storagePath) return;
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .remove([storagePath]);
    if (error) throw error;
  };

  const handleRemoveFile = async (index: number) => {
    const item = rawEntries?.[index];
    if (!item || !isDownloadItem(item)) return;
    setRemovingIndex(index);
    try {
      await removeFromStorage(item.storagePath, item.file);
      const next = (rawEntries ?? []).map((it, i) =>
        i === index && isDownloadItem(it) ? { ...it, file: "", storagePath: "" } : it
      );
      onChange(next);
      onNotify?.("success", "File removed");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to remove file";
      onNotify?.("error", message);
    } finally {
      setRemovingIndex(null);
    }
  };

  const handleFileInputChange = async (
    index: number,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await handleFileUpload(index, file);
    event.target.value = "";
  };

  return (
    <div className="space-y-3">
      {malformedEntries > 0 && <p role="alert" className="text-xs text-amber-700">{malformedEntries} stored download entr{malformedEntries === 1 ? "y is" : "ies are"} malformed and will be preserved unchanged.</p>}
      {!rawEntries && value !== null && <p role="alert" className="text-xs text-amber-700">Stored Downloads data is not a list. It will be preserved unchanged.</p>}
      {!isJsonSerializable(value) && <p role="alert" className="text-xs text-red-700">Stored Downloads data cannot be serialized safely; saving is blocked.</p>}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          Downloads
        </label>
        <div className="flex gap-2">
          <button type="button" onClick={addItem} disabled={!rawEntries} className="text-sm px-3 py-1 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 disabled:opacity-50">Add download</button>
          <button type="button" onClick={addProfile} disabled={!rawEntries} className="text-sm px-3 py-1 rounded-lg bg-violet-100 text-violet-700 hover:bg-violet-200 disabled:opacity-50">Add social profile</button>
        </div>
      </div>
      {visibleEntries.length === 0 && rawEntries?.length === 0 && (
        <p className="text-xs text-gray-500">
          No downloads yet. Click add to create one.
        </p>
      )}
      <div className="space-y-4">
        {visibleEntries.map(({ entry: item, index: idx }) => (
          <div
            key={idx}
            className="rounded-lg border border-gray-200 p-3 space-y-2"
          >
            <div className="grid md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Name"
                className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
                value={item.name}
                onChange={(e) => updateItem(idx, "name", e.target.value)}
              />
              <select
                aria-label={`Entry type ${idx + 1}`}
                className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
                value={item.kind === "profile" ? "profile" : "download"}
                onChange={(e) => {
                  const kind: DownloadItem["kind"] = e.target.value === "profile" ? "profile" : undefined;
                  const next = rawEntries?.map((entry, i) => i === idx && isDownloadItem(entry) ? { ...entry, kind } : entry);
                  if (next) onChange(next);
                }}
              >
                <option value="download">Download</option>
                <option value="profile">Social profile</option>
              </select>
              <textarea
                placeholder="Description"
                className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 min-h-[60px]"
                value={item.description}
                onChange={(e) => updateItem(idx, "description", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="grid md:grid-cols-[1fr_auto] gap-3 items-center">
                <input
                  type="text"
                  placeholder={item.kind === "profile" ? "Profile URL" : "File URL (optional if uploading)"}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
                  value={item.file}
                  onChange={(e) => updateItem(idx, "file", e.target.value)}
                />
                {item.kind !== "profile" && <div className="flex flex-wrap items-center gap-2 justify-end">
                  <label
                    htmlFor={`download-file-${idx}`}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
                  >
                    {uploadingIndex === idx && isUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <UploadCloud className="w-4 h-4" />
                    )}
                    {uploadingIndex === idx && isUploading
                      ? "Uploading..."
                      : "Upload file"}
                  </label>
                  <input
                    id={`download-file-${idx}`}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={(event) => handleFileInputChange(idx, event)}
                  />
                  {item.file && (
                    <>
                      <a
                        href={safeWebUrl(item.file) ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-blue-700 underline"
                      >
                        View
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                        disabled={removingIndex === idx}
                      >
                        {removingIndex === idx ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <X className="w-4 h-4" />
                        )}
                        {removingIndex === idx ? "Removing..." : "Remove file"}
                      </button>
                    </>
                  )}
                </div>}
              </div>
              {uploadingIndex === idx && isUploading && (
                <div className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs text-blue-700">
                  <div className="flex items-center gap-2 font-semibold">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {uploadingFile?.name || "Uploading..."}
                    <span className="ml-auto text-[11px]">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/70">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-500 transition-all duration-150"
                      style={{
                        width: `${Math.min(
                          Math.max(progress || 10, 10),
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}
              {uploadErrorIndex === idx && uploadError && (
                <p role="alert" className="text-xs text-red-700">{uploadError}</p>
              )}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="text-xs text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Popup({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  const Icon = type === "success" ? CheckCircle2 : XCircle;
  return (
    <div
      className={`fixed top-6 right-6 flex items-center gap-2 px-4 py-3 rounded-xl text-white shadow-lg transition-all z-[9999] ${
        type === "success" ? "bg-green-600" : "bg-red-600"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{message}</span>
    </div>
  );
}
