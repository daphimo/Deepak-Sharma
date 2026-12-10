function hasControlCharacters(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

/** Accept only explicit HTTP(S) URLs or same-site relative paths. */
export function safeWebUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const candidate = value.trim();
  if (!candidate || hasControlCharacters(candidate) || candidate.includes("\\")) return null;

  if (candidate.startsWith("/") && !candidate.startsWith("//")) {
    try {
      const parsed = new URL(candidate, "https://portfolio.invalid");
      return parsed.origin === "https://portfolio.invalid" ? candidate : null;
    } catch {
      return null;
    }
  }

  try {
    const parsed = new URL(candidate);
    if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || parsed.username || parsed.password) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

export function safeExternalWebUrl(value: unknown): string | null {
  const safeUrl = safeWebUrl(value);
  if (!safeUrl) return null;
  try {
    const parsed = new URL(safeUrl);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

/** Links in rich text may also be local anchors and mail/phone links. */
export function safeRichTextHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const candidate = value.trim();
  if (!candidate || hasControlCharacters(candidate) || candidate.includes("\\")) return null;
  if (candidate.startsWith("#")) return candidate;

  const webUrl = safeWebUrl(candidate);
  if (webUrl) return webUrl;

  if (/^mailto:/i.test(candidate)) {
    const address = candidate.slice(candidate.indexOf(":") + 1);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return `mailto:${address}`;
    return null;
  }

  if (/^tel:/i.test(candidate)) {
    const phone = candidate.slice(candidate.indexOf(":") + 1);
    if (/^\+?[\d().\s-]{5,24}$/.test(phone) && (phone.match(/\d/g)?.length ?? 0) >= 5) {
      return `tel:${phone.replace(/[().\s-]/g, "")}`;
    }
  }

  return null;
}

export function safeImageUrl(value: unknown, allowInlineRaster = false): string | null {
  const webUrl = safeWebUrl(value);
  if (webUrl) return webUrl;
  if (!allowInlineRaster || typeof value !== "string") return null;

  const candidate = value.trim();
  return /^data:image\/(?:png|jpeg|gif|webp|avif);base64,[a-z0-9+/]+=*$/i.test(candidate)
    ? candidate
    : null;
}

export function safeEmailHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const address = value.trim().replace(/^mailto:/i, "");
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? `mailto:${address}` : null;
}

export function safePhoneHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const phone = value.trim().replace(/^tel:/i, "");
  if (!/^\+?[\d().\s-]{5,24}$/.test(phone) || (phone.match(/\d/g)?.length ?? 0) < 5) return null;
  return `tel:${phone.replace(/[().\s-]/g, "")}`;
}
