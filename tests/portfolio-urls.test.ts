import { describe, expect, it } from "vitest";
import {
  safeEmailHref,
  safeImageUrl,
  safePhoneHref,
  safeRichTextHref,
  safeWebUrl,
} from "../src/lib/portfolio-urls";

describe("portfolio URL validation", () => {
  it.each(["https://example.com/path", "http://example.com/path", "/files/resume.pdf"])(
    "accepts safe web URL %s",
    (value) => expect(safeWebUrl(value)).not.toBeNull(),
  );

  it.each([
    "javascript:alert(1)",
    "vbscript:msgbox(1)",
    "data:text/html,<script>bad()</script>",
    "//evil.example/path",
    "https://user:pass@example.com/",
    "not a valid URL",
    "https://example.com/\nnext",
  ])("rejects unsafe or malformed web URL %s", (value) => {
    expect(safeWebUrl(value)).toBeNull();
  });

  it("allows mail and telephone schemes only in rich-text/contact contexts", () => {
    expect(safeEmailHref("person@example.com")).toBe("mailto:person@example.com");
    expect(safePhoneHref("+91 (94270) 11442")).toBe("tel:+919427011442");
    expect(safeRichTextHref("mailto:person@example.com")).toBe("mailto:person@example.com");
    expect(safeRichTextHref("tel:+1-555-123-4567")).toBe("tel:+15551234567");
    expect(safeRichTextHref("#details")).toBe("#details");
    expect(safeWebUrl("mailto:person@example.com")).toBeNull();
    expect(safeEmailHref("javascript:alert(1)")).toBeNull();
    expect(safePhoneHref("tel:1234\njavascript:alert(1)")).toBeNull();
  });

  it("allows safe raster data images only in the rich-image context", () => {
    expect(safeImageUrl("https://example.com/image.png")).toBe("https://example.com/image.png");
    expect(safeImageUrl("data:image/png;base64,AAAA", true)).toBe("data:image/png;base64,AAAA");
    expect(safeImageUrl("data:image/svg+xml;base64,AAAA", true)).toBeNull();
    expect(safeImageUrl("data:text/html;base64,AAAA", true)).toBeNull();
    expect(safeImageUrl("data:image/png;base64,AAAA")).toBeNull();
  });
});
