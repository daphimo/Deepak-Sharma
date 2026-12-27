import { useEffect } from "react";
import { resolveRouteSeo, type RouteSeo, type SeoProject } from "./route-seo";

export { SITE_URL, PROFILE_IMAGE_URL, PERSON_SCHEMA, ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, siteStructuredData } from "./seo-data";

type PageSeo = RouteSeo & { project?: SeoProject };

function readPrerenderRouteSeo(path: string): Partial<RouteSeo> | undefined {
  if (typeof document === "undefined") return undefined;
  const node = document.getElementById("prerender-route-seo");
  if (!node?.textContent) return undefined;
  try {
    const snapshot = JSON.parse(node.textContent) as RouteSeo;
    const current = new URL(path, "https://www.codenirmata.com");
    const initial = new URL(snapshot.path, "https://www.codenirmata.com");
    return current.pathname === initial.pathname ? snapshot : undefined;
  } catch { return undefined; }
}

function ensureMeta(attribute: "name" | "property", key: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  return element;
}

/** Applies the same route resolver used by the prerender script without replacing valid snapshot metadata on hydration. */
export function usePageSeo(input: PageSeo) {
  const prerendered = readPrerenderRouteSeo(input.path);
  const fallback = prerendered && !input.project && new URL(input.path, "https://www.codenirmata.com").pathname.startsWith("/projects/")
    ? { ...input, ...prerendered, path: input.path }
    : { ...prerendered, ...input };
  const resolved = resolveRouteSeo(input.path, fallback, input.project);
  const resolvedJson = JSON.stringify(resolved);

  useEffect(() => {
    const page = JSON.parse(resolvedJson) as RouteSeo;
    const canonicalUrl = new URL(page.path, "https://www.codenirmata.com").href;
    document.title = page.title;
    const canonicalLinks = [...document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')];
    const canonical = canonicalLinks[0] ?? document.head.appendChild(Object.assign(document.createElement("link"), { rel: "canonical" }));
    canonical.href = canonicalUrl;
    canonicalLinks.slice(1).forEach((link) => link.remove());

    const shareTitle = page.socialTitle?.trim() || page.title;
    const shareDescription = page.socialDescription?.trim() || page.description;
    const socialImage = new URL(page.socialImage || page.image || "/files/my_profile.png", "https://www.codenirmata.com").href;
    const entries: Array<["name" | "property", string, string]> = [
      ["name", "title", page.title],
      ["name", "description", page.description],
      ["name", "robots", page.robots || "index,follow"],
      ["property", "og:type", page.type || "website"],
      ["property", "og:title", shareTitle],
      ["property", "og:description", shareDescription],
      ["property", "og:url", canonicalUrl],
      ["property", "og:image", socialImage],
      ["property", "og:image:alt", "Deepak Sharma, Freelance Shopify and Full-Stack Developer"],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", shareTitle],
      ["name", "twitter:description", shareDescription],
      ["name", "twitter:url", canonicalUrl],
      ["name", "twitter:image", socialImage],
    ];
    for (const [attribute, key, value] of entries) ensureMeta(attribute, key).content = value;

    const schemaId = "page-structured-data";
    let schema = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (page.structuredData) {
      if (!schema) {
        schema = document.createElement("script");
        schema.id = schemaId;
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(page.structuredData);
    } else schema?.remove();
  }, [resolvedJson]);
}
