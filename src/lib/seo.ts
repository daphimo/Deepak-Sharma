import { useEffect } from "react";

export const SITE_URL = "https://www.codenirmata.com";
export const PROFILE_IMAGE_URL = `${SITE_URL}/files/my_profile.png`;

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  socialTitle?: string | null;
  socialDescription?: string | null;
  socialImage?: string | null;
  type?: "website" | "article";
  robots?: string;
  structuredData?: Record<string, unknown>;
};

function ensureMeta(attribute: "name" | "property", key: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  const created = !element;
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  return { element, created };
}

/** Keeps metadata correct during client-side route changes in the Vite SPA. */
export function usePageSeo({
  title,
  description,
  path,
  image = PROFILE_IMAGE_URL,
  socialTitle,
  socialDescription,
  socialImage,
  type = "website",
  robots = "index,follow",
  structuredData,
}: PageSeo) {
  useEffect(() => {
    const previousTitle = document.title;
    const previousValues = new Map<Element, { created: boolean; value: string | null }>();

    const update = (element: Element, created: boolean, value: string) => {
      if (!previousValues.has(element)) {
        previousValues.set(element, {
          created,
          value: created ? null : element.getAttribute("content") ?? element.getAttribute("href"),
        });
      }
      element.setAttribute(element.tagName === "LINK" ? "href" : "content", value);
    };

    document.title = title;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?? document.head.appendChild(Object.assign(document.createElement("link"), { rel: "canonical" }));
    update(canonical, canonical.getAttribute("href") === null, new URL(path, SITE_URL).href);

    const socialImageUrl = new URL(socialImage || image, SITE_URL).href;
    const shareTitle = socialTitle?.trim() || title;
    const shareDescription = socialDescription?.trim() || description;
    const entries: Array<["name" | "property", string, string]> = [
      ["name", "description", description],
      ["name", "robots", robots],
      ["property", "og:type", type],
      ["property", "og:title", shareTitle],
      ["property", "og:description", shareDescription],
      ["property", "og:url", new URL(path, SITE_URL).href],
      ["property", "og:image", socialImageUrl],
      ["property", "og:image:alt", "Deepak Sharma, Shopify and web developer"],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", shareTitle],
      ["name", "twitter:description", shareDescription],
      ["name", "twitter:url", new URL(path, SITE_URL).href],
      ["name", "twitter:image", socialImageUrl],
    ];

    for (const [attribute, key, value] of entries) {
      const { element, created } = ensureMeta(attribute, key);
      update(element, created, value);
    }

    const schemaId = "page-structured-data";
    const oldSchema = document.getElementById(schemaId);
    const oldSchemaText = oldSchema?.textContent ?? null;
    let schema = oldSchema;
    if (structuredData) {
      if (!schema) {
        const script = document.createElement("script");
        script.id = schemaId;
        script.type = "application/ld+json";
        schema = script;
        document.head.appendChild(script);
      }
      schema.textContent = JSON.stringify(structuredData);
    }

    return () => {
      document.title = previousTitle;
      for (const [element, previous] of previousValues) {
        if (previous.created) element.remove();
        else element.setAttribute(element.tagName === "LINK" ? "href" : "content", previous.value ?? "");
      }
      if (structuredData) {
        if (oldSchema) oldSchema.textContent = oldSchemaText ?? "";
        else schema?.remove();
      }
    };
  }, [description, image, path, robots, socialDescription, socialImage, socialTitle, structuredData, title, type]);
}
