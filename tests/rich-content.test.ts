import { describe, expect, it } from "vitest";
import {
  sanitizeProjectRichContent,
  serializeRichContentToHtml,
  serializeRichContentToText,
} from "../src/lib/rich-content";

describe("rich-content serializers", () => {
  it("extracts text from structured editor content", () => {
    const value = JSON.stringify([
      { type: "p", children: [{ text: "Built ", bold: true }, { text: "for people" }] },
      { type: "p", children: [{ text: "Works everywhere." }] },
    ]);
    expect(serializeRichContentToText(value)).toBe("Built for people Works everywhere.");
  });

  it("escapes text and preserves supported formatting when rendering HTML", () => {
    const value = JSON.stringify([
      { type: "h2", children: [{ text: "<safe>", bold: true }] },
      { type: "blockquote", children: [{ text: "quote", italic: true }] },
    ]);
    expect(serializeRichContentToHtml(value)).toBe(
      "<h2><strong>&lt;safe&gt;</strong></h2><blockquote><em>quote</em></blockquote>",
    );
  });

  it("keeps regular HTML and strips Markdown image syntax from text excerpts", () => {
    expect(serializeRichContentToHtml("<p>Existing HTML</p>")).toBe("<p>Existing HTML</p>");
    expect(serializeRichContentToText("Read this ![image](https://example.invalid/image.webp) next.")).toBe("Read this  next.");
  });

  it("preserves current project formatting, lists, tables, and safe links", () => {
    const html = sanitizeProjectRichContent(
      '<h3>Project <strong>impact</strong></h3><ol><li>First</li><li><em>Second</em></li></ol><table><tbody><tr><th>Area</th><td>Result</td></tr></tbody></table><a href="https://example.com/work" target="_blank">Work</a>',
    );
    expect(html).toContain("<h3>Project <strong>impact</strong></h3>");
    expect(html).toContain("<ol><li>First</li><li><em>Second</em></li></ol>");
    expect(html).toContain("<table>");
    expect(html).toContain('href="https://example.com/work"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it("sanitizes Quill HTML and removes scripts, event handlers, and dangerous links", () => {
    const html = sanitizeProjectRichContent(
      '<p onclick="alert(1)">Safe<script>alert(2)</script><img src="x" onerror="alert(3)"></p><a href="javascript:alert(4)">bad link</a><a href="data:text/html,evil">bad data</a><iframe src="https://untrusted.example/embed/x"></iframe>',
    );
    expect(html).toContain("Safe");
    expect(html).not.toMatch(/<script|<iframe|onerror|onclick|javascript:|data:text/i);
    expect(html).toContain("bad link");
    expect(html).not.toContain("href=");
  });

  it("sanitizes malformed and unexpected structured content instead of trusting it", () => {
    expect(sanitizeProjectRichContent('<p>Unclosed <img src=x onerror=alert(1)> text')).toContain("Unclosed");
    expect(sanitizeProjectRichContent('<img src="javascript:alert(1)"><script>bad()</script>')).not.toMatch(/javascript:|<script/i);
    expect(sanitizeProjectRichContent(JSON.stringify([{ type: "p", children: [{ text: "safe" }] }, { broken: true }]))).toBe("<p>safe</p>");
  });

  it("keeps safe inline raster images but rejects executable and SVG data URLs", () => {
    const safe = sanitizeProjectRichContent('<p><img src="data:image/png;base64,AAAA" alt="diagram"></p>');
    expect(safe).toContain("data:image/png;base64,AAAA");
    const unsafe = sanitizeProjectRichContent('<img src="data:image/svg+xml,<svg onload=alert(1)>"><img src="data:text/html,evil">');
    expect(unsafe).not.toMatch(/svg\+xml|data:text/i);
  });
});
