import DOMPurify from "dompurify";
import { safeImageUrl, safeRichTextHref } from "./portfolio-urls";

type RichRecord = Record<string, unknown>;

function isRecord(value: unknown): value is RichRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractJsonArray(value: string): string {
  const start = value.indexOf("[");
  const end = value.lastIndexOf("]");
  return start >= 0 && end >= start ? value.slice(start, end + 1) : value;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character] ?? character;
  });
}

export function serializeRichContentToText(value?: string | null): string {
  if (!value) return "";
  const trimmed = value.trim();

  const stripMediaFromHtml = (html: string) => {
    if (typeof window === "undefined") {
      return html.replace(/!\[[^\]]*]\([^)]+\)/g, "").replace(/<img[^>]*>/gi, "");
    }
    const div = document.createElement("div");
    div.innerHTML = html;
    div.querySelectorAll("img, video, picture, source, iframe, style, script").forEach((node) => node.remove());
    return div.textContent || "";
  };

  try {
    const parsed: unknown = JSON.parse(extractJsonArray(trimmed));
    if (!Array.isArray(parsed)) return stripMediaFromHtml(trimmed);
    return parsed.map((node: unknown) => {
      if (!isRecord(node) || !Array.isArray(node.children)) return "";
      return node.children.map((child: unknown) =>
        isRecord(child) && typeof child.text === "string" ? child.text : "",
      ).join("");
    }).join(" ");
  } catch {
    return stripMediaFromHtml(trimmed.replace(/!\[[^\]]*]\([^)]+\)/g, ""));
  }
}

export function serializeRichContentToHtml(value?: string | null): string {
  if (!value) return "";
  const trimmed = value.trim();

  try {
    const parsed: unknown = JSON.parse(extractJsonArray(trimmed));
    if (!Array.isArray(parsed)) return value;

    return parsed.map((node: unknown) => {
      if (!isRecord(node)) return "";
      if (!Array.isArray(node.children)) return "";
      const children = node.children;
      const renderedChildren = children.map((child: unknown) => {
        if (!isRecord(child)) return "";
        let text = escapeHtml(typeof child.text === "string" ? child.text : "");
        if (child.code) text = `<code>${text}</code>`;
        if (child.bold) text = `<strong>${text}</strong>`;
        if (child.italic) text = `<em>${text}</em>`;
        if (child.underline) text = `<u>${text}</u>`;
        return text;
      }).join("");

      switch (node.type) {
        case "h1": return `<h1>${renderedChildren}</h1>`;
        case "h2": return `<h2>${renderedChildren}</h2>`;
        case "h3": return `<h3>${renderedChildren}</h3>`;
        case "blockquote": return `<blockquote>${renderedChildren}</blockquote>`;
        default: return `<p>${renderedChildren}</p>`;
      }
    }).join("");
  } catch {
    return value;
  }
}

const RICH_HTML_TAGS = [
  "a", "b", "blockquote", "br", "caption", "code", "col", "colgroup", "dd", "del",
  "div", "dl", "dt", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i",
  "img", "li", "ol", "p", "pre", "s", "span", "strong", "sub", "sup", "table",
  "tbody", "td", "tfoot", "th", "thead", "tr", "u", "ul",
];

const RICH_HTML_ATTRIBUTES = [
  "alt", "align", "class", "colspan", "contenteditable", "data-list", "dir", "height",
  "href", "rel", "rowspan", "scope", "src", "start", "style", "target", "title", "width",
];

const SAFE_STYLE_PROPERTIES = new Set([
  "background-color", "border", "border-collapse", "border-color", "border-style",
  "border-width", "color", "font-family", "font-size", "font-style", "font-weight",
  "height", "margin-left", "margin-right", "max-width", "min-width", "padding",
  "text-align", "text-decoration", "vertical-align", "width",
]);

function cleanRichStyles(template: HTMLTemplateElement) {
  template.content.querySelectorAll<HTMLElement>("[style]").forEach((element) => {
    const allowed: Array<[string, string]> = [];
    for (const property of Array.from(element.style)) {
      const value = element.style.getPropertyValue(property).trim();
      if (
        SAFE_STYLE_PROPERTIES.has(property) && value &&
        !/(?:url\s*\(|expression\s*\(|@import|javascript:|vbscript:|data:)/i.test(value)
      ) {
        allowed.push([property, value]);
      }
    }
    if (allowed.length) {
      element.setAttribute("style", allowed.map(([property, value]) => `${property}: ${value}`).join("; "));
    } else {
      element.removeAttribute("style");
    }
  });
}

/**
 * Sanitize project rich content at the rendering boundary. The allowlist
 * matches Quill's active formatting tools plus legacy table markup. Project
 * content has no video embed feature, so iframe and other embedded content
 * are intentionally removed.
 */
export function sanitizeProjectRichContent(value?: string | null): string {
  if (!value) return "";

  const serialized = serializeRichContentToHtml(value);
  const sanitized = DOMPurify.sanitize(serialized, {
    ALLOWED_TAGS: RICH_HTML_TAGS,
    ALLOWED_ATTR: RICH_HTML_ATTRIBUTES,
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });
  const template = document.createElement("template");
  template.innerHTML = sanitized;
  template.content.querySelectorAll("h1").forEach((heading) => {
    const subheading = document.createElement("h2");
    subheading.className = heading.className;
    subheading.innerHTML = heading.innerHTML;
    heading.replaceWith(subheading);
  });
  cleanRichStyles(template);

  template.content.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((anchor) => {
    const href = safeRichTextHref(anchor.getAttribute("href"));
    if (!href) {
      anchor.removeAttribute("href");
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
      return;
    }
    anchor.setAttribute("href", href);
    if (anchor.getAttribute("target") === "_blank") {
      anchor.setAttribute("rel", "noopener noreferrer");
    } else {
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
    }
  });

  template.content.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
    const src = safeImageUrl(image.getAttribute("src"), true);
    if (src) image.setAttribute("src", src);
    else image.removeAttribute("src");
    image.removeAttribute("srcset");
  });

  return template.innerHTML;
}
