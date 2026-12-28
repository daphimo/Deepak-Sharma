import blogs from "../data/blogs.json";
import { services } from "../data/services";
import {
  ORGANIZATION_SCHEMA,
  PERSON_SCHEMA,
  PROFILE_IMAGE_URL,
  SITE_URL,
  siteStructuredData,
} from "./seo-data";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import {
  RESOURCE_CATEGORIES,
  RESOURCES_PATH,
} from "../resources/shared/resource-types";

export type RouteSeo = {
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

export type SeoProject = {
  name?: string | null;
  slug?: string | null;
  type?: string | null;
  category?: string | null;
  subcategory?: string | null;
  problems?: string | null;
  solutions?: string | null;
  results?: string | null;
  date?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  image?: string | null;
  desktop_image?: string | null;
  mobile_image?: string | null;
};

const absolute = (path: string) => new URL(path, SITE_URL).href;
const cleanText = (value: unknown) => {
  const raw = typeof value === "string" ? value : "";
  try {
    const start = raw.indexOf("[");
    const end = raw.lastIndexOf("]");
    if (start >= 0 && end > start) {
      const parsed: unknown = JSON.parse(raw.slice(start, end + 1));
      if (Array.isArray(parsed)) {
        const text = parsed
          .flatMap((block) => block?.children ?? [])
          .map((child) => child?.text ?? "")
          .join(" ");
        return text.replace(/\s+/g, " ").trim();
      }
    }
  } catch {
    /* Keep the plain-text fallback below. */
  }
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
};
const validDate = (value: unknown) =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value) &&
  !Number.isNaN(Date.parse(value))
    ? value
    : undefined;
const graph = (...entities: Record<string, unknown>[]) =>
  siteStructuredData(...entities);

function articleSeo(path: string, slug: string): RouteSeo | undefined {
  const blog = blogs.find((entry) => entry.slug === slug);
  if (!blog) return undefined;
  const canonical = absolute(blog.route);
  const title = blog.seoTitle || blog.title;
  const description = blog.seoDescription || blog.description;
  const imageValue =
    (blog as typeof blog & { representativeImage?: string; image?: string })
      .representativeImage || (blog as typeof blog & { image?: string }).image;
  const image =
    typeof imageValue === "string" && /^https?:\/\//i.test(imageValue)
      ? imageValue
      : undefined;
  const published = validDate(
    (blog as typeof blog & { datePublished?: string; publishedAt?: string })
      .datePublished ||
      (blog as typeof blog & { publishedAt?: string }).publishedAt,
  );
  const modified = validDate(
    (blog as typeof blog & { dateModified?: string; updatedAt?: string })
      .dateModified || (blog as typeof blog & { updatedAt?: string }).updatedAt,
  );
  const article: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    url: canonical,
    mainEntityOfPage: { "@id": canonical },
    headline: blog.title,
    description,
    author: {
      "@id": `${SITE_URL}/#person`,
      name: PERSON_SCHEMA.name,
      url: PERSON_SCHEMA.url,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
      name: ORGANIZATION_SCHEMA.name,
      url: ORGANIZATION_SCHEMA.url,
    },
  };
  if (image) article.image = image;
  if (published) article.datePublished = published;
  if (modified) article.dateModified = modified;
  return {
    title,
    description,
    path: blog.route || path,
    image: PROFILE_IMAGE_URL,
    type: "article",
    structuredData: graph(article),
  };
}

function projectSeo(path: string, project: SeoProject): RouteSeo {
  const slug =
    project.slug || path.split("/").filter(Boolean).at(-1) || "project";
  const canonicalPath = `/projects/${encodeURIComponent(slug)}`;
  const name = project.name?.trim() || slug.replaceAll("-", " ");
  const type =
    typeof project.category === "string" && project.category.trim()
      ? project.category.trim()
      : "Web development";
  const verifiedDetail =
    cleanText(project.solutions) ||
    cleanText(project.problems) ||
    cleanText(project.results);
  const articleType = /^[aeiou]/i.test(type) ? "an" : "a";
  const description =
    `${name} is ${articleType} ${type.toLowerCase()} case study in Deepak Sharma's CodeNirmata portfolio.${verifiedDetail ? ` Project work: ${verifiedDetail.slice(0, 190).trimEnd()}.` : ""}`.slice(
      0,
      300,
    );
  const title = `${name} | Development Case Study by Deepak Sharma, CodeNirmata`;
  const imageValue =
    project.desktop_image || project.image || project.mobile_image;
  const image =
    typeof imageValue === "string" && /^https?:\/\//i.test(imageValue)
      ? imageValue
      : PROFILE_IMAGE_URL;
  const canonical = absolute(canonicalPath);
  const caseStudy: Record<string, unknown> = {
    "@type": "CreativeWork",
    "@id": `${canonical}#case-study`,
    name,
    url: canonical,
    mainEntityOfPage: { "@id": canonical },
    description,
    image,
    author: {
      "@id": `${SITE_URL}/#person`,
      name: PERSON_SCHEMA.name,
      url: PERSON_SCHEMA.url,
    },
  };
  const published = validDate(project.date);
  const modified = validDate(project.updated_at);
  if (published) caseStudy.dateCreated = published;
  if (modified) caseStudy.dateModified = modified;
  return {
    title,
    description,
    path: canonicalPath,
    image,
    type: "article",
    structuredData: graph(caseStudy, {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: absolute("/projects"),
        },
        { "@type": "ListItem", position: 3, name, item: canonical },
      ],
    }),
  };
}

function staticRouteSeo(path: string): RouteSeo | undefined {
  const canonicalPath = path.split("#")[0] || "/";
  if (canonicalPath === DEVELOPER_RESOURCES.wishlistApp.path) {
    const resource = DEVELOPER_RESOURCES.wishlistApp;
    const canonical = absolute(canonicalPath);
    return {
      title: resource.title,
      description: resource.description,
      path: canonicalPath,
      type: "article",
      structuredData: graph(
        {
          "@type": "Article",
          "@id": `${canonical}#resource`,
          headline: resource.title,
          description: resource.description,
          url: canonical,
          author: { "@id": `${SITE_URL}/#person` },
          mainEntityOfPage: { "@id": canonical },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Resources", item: absolute(RESOURCES_PATH) },
            { "@type": "ListItem", position: 3, name: "Free Code", item: absolute("/resources/free-code") },
            { "@type": "ListItem", position: 4, name: "Wishlist App", item: canonical },
          ],
        },
      ),
    };
  }
  if (
    canonicalPath ===
    "/resources/guides/how-to-add-wishlist-in-shopify-for-free"
  ) {
    const title = "How to Add a Free Wishlist to Shopify | CodeNirmata";
    const description =
      "Add a browser-only Shopify wishlist with Liquid and JavaScript, then optionally connect a signed app proxy for customer account sync.";
    const canonical = absolute(canonicalPath);
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph(
        {
          "@type": "Article",
          "@id": `${canonical}#guide`,
          headline: title,
          url: canonical,
          description,
          author: { "@id": `${SITE_URL}/#person` },
          mainEntityOfPage: { "@id": canonical },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Resources",
              item: absolute(RESOURCES_PATH),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Guides",
              item: absolute("/resources/guides"),
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Shopify Wishlist",
              item: canonical,
            },
          ],
        },
      ),
    };
  }
  if (canonicalPath === "/resources/guides/install-shopify-liquid-sections") {
    const title = "How to Install Shopify Liquid Sections | CodeNirmata";
    const description =
      "Add one of the reviewed Shopify Liquid section files to an Online Store 2.0 theme, verify it in the theme editor and roll back safely.";
    const canonical = absolute(canonicalPath);
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph(
        {
          "@type": "Article",
          "@id": `${canonical}#guide`,
          headline: title,
          url: canonical,
          description,
          author: { "@id": `${SITE_URL}/#person` },
          mainEntityOfPage: { "@id": canonical },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Resources",
              item: absolute(RESOURCES_PATH),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Guides",
              item: absolute("/resources/guides"),
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Install Liquid sections",
              item: canonical,
            },
          ],
        },
      ),
    };
  }
  const resourceCategory = RESOURCE_CATEGORIES.find(
    (entry) => entry.path === canonicalPath,
  );
  if (canonicalPath === RESOURCES_PATH || resourceCategory) {
    const title = resourceCategory
      ? `${resourceCategory.title} | Developer Resources | CodeNirmata`
      : "Developer Resources | CodeNirmata";
    const description =
      resourceCategory?.description ||
      "Browse developer resources from CodeNirmata: reusable code, practical guides, tools and implementation instructions.";
    const canonical = absolute(canonicalPath);
    const crumbItems = [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...(resourceCategory
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: "Resources",
              item: absolute(RESOURCES_PATH),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: resourceCategory.title,
              item: canonical,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: "Resources",
              item: canonical,
            },
          ]),
    ];
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph(
        {
          "@type": resourceCategory ? "CollectionPage" : "WebPage",
          "@id": `${canonical}#page`,
          url: canonical,
          name: title,
          description,
          author: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: crumbItems,
        },
      ),
    };
  }
  const resource = Object.values(DEVELOPER_RESOURCES).find(
    (entry) => entry.path === canonicalPath,
  );
  if (resource) {
    const canonical = absolute(resource.path);
    return {
      title: resource.title,
      description: resource.description,
      path: resource.path,
      structuredData: graph(
        {
          "@type": "WebPage",
          "@id": `${canonical}#page`,
          url: canonical,
          name: resource.title,
          description: resource.description,
          author: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: resource.title.split(" | ")[0],
              item: canonical,
            },
          ],
        },
      ),
    };
  }
  if (canonicalPath === "/") {
    const title = "Freelance Shopify Developer | Deepak Sharma at CodeNirmata";
    const description =
      "Hire Deepak Sharma, a freelance Shopify developer, for storefront development, theme improvements and integrations. See portfolio work and discuss a project with CodeNirmata.";
    return {
      title,
      description,
      path: "/",
      structuredData: graph({
        "@type": "WebPage",
        "@id": `${SITE_URL}/#home`,
        url: SITE_URL,
        name: title,
        description,
      }),
    };
  }
  if (canonicalPath === "/about") {
    const title = "About Deepak Sharma | Freelance Developer at CodeNirmata";
    const description =
      "Meet Deepak Sharma, a freelance full-stack and Shopify developer working on web applications, storefronts, ecommerce migrations and backend integrations through CodeNirmata.";
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#about`,
        url: absolute("/about"),
        name: title,
        description,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      }),
    };
  }
  if (canonicalPath === "/blogs") {
    const title = "Shopify & Full-Stack Development Guides | CodeNirmata";
    const description =
      "Practical guides by Deepak Sharma on Shopify storefronts, custom apps, ecommerce migrations, web development and store support.";
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blogs#collection`,
        url: absolute("/blogs"),
        name: title,
        description,
      }),
    };
  }
  if (canonicalPath === "/projects") {
    const title =
      "Web Development & Shopify Portfolio | Deepak Sharma, CodeNirmata";
    const description =
      "Explore Deepak Sharma's CodeNirmata portfolio, with documented Shopify storefront work, React applications, custom product experiences and integrations.";
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#collection`,
        url: absolute("/projects"),
        name: title,
        description,
      }),
    };
  }
  if (canonicalPath === "/certificate") {
    const title = "Certificates & Professional Learning | Deepak Sharma";
    const description =
      "Explore Microsoft Learn achievements and professional learning credentials earned by Deepak Sharma.";
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/certificate#collection`,
        url: absolute("/certificate"),
        name: title,
        description,
      }),
    };
  }
  if (canonicalPath === "/contact") {
    const title =
      "Hire Deepak Sharma | Freelance Shopify & Full-Stack Developer";
    const description =
      "Discuss Shopify development, a full-stack web application, a migration or an integration with Deepak Sharma at CodeNirmata.";
    return {
      title,
      description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "Service",
        "@id": `${SITE_URL}/contact#service`,
        name: "Freelance Shopify and Full-Stack Development",
        serviceType: [
          "Shopify development",
          "Full-stack web development",
          "Ecommerce integrations",
        ],
        provider: { "@id": `${SITE_URL}/#person` },
        url: absolute("/contact"),
      }),
    };
  }
  const serviceMatch = canonicalPath.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = services.find((item) => item.slug === serviceMatch[1]);
    if (!service) return undefined;
    const canonical = absolute(canonicalPath);
    return {
      title: service.title,
      description: service.description,
      path: canonicalPath,
      structuredData: graph({
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: service.title,
        description: service.description,
        provider: { "@id": `${SITE_URL}/#person` },
        url: canonical,
      }),
    };
  }
  if (canonicalPath.startsWith("/all-blogs")) {
    const pageNumber = Number(
      canonicalPath.match(/\/page\/(\d+)/)?.[1] ||
        new URL(path, SITE_URL).searchParams.get("page") ||
        1,
    );
    const safePage =
      Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
    const pagePath =
      safePage > 1 ? `/all-blogs/page/${safePage}` : "/all-blogs?page=1";
    const title =
      safePage === 1
        ? "All Shopify & Development Articles | CodeNirmata"
        : `All Shopify & Development Articles, Page ${safePage} | CodeNirmata`;
    const description =
      "Browse practical Shopify, ecommerce, and full-stack development articles by Deepak Sharma.";
    const canonical = absolute(pagePath);
    return {
      title,
      description,
      path: pagePath,
      structuredData: graph(
        {
          "@type": "CollectionPage",
          "@id": `${canonical}#collection`,
          url: canonical,
          name: title,
          description,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Articles",
              item: absolute("/blogs"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: `All Articles, page ${safePage}`,
              item: canonical,
            },
          ],
        },
      ),
    };
  }
  return undefined;
}

export function resolveRouteSeo(
  path: string,
  fallback: Partial<RouteSeo> = {},
  project?: SeoProject,
): RouteSeo {
  const cleanPath = path || "/";
  const pathname = new URL(cleanPath, SITE_URL).pathname;
  const articleMatch = pathname.match(/^\/blogs\/([^/]+)$/);
  const route = articleMatch
    ? articleSeo(cleanPath, decodeURIComponent(articleMatch[1]))
    : undefined;
  const selected =
    route ??
    (pathname.startsWith("/projects/") && project
      ? projectSeo(cleanPath, project)
      : undefined) ??
    staticRouteSeo(cleanPath);
  if (selected)
    return {
      ...fallback,
      ...selected,
      socialTitle: selected.socialTitle ?? selected.title,
      socialDescription: selected.socialDescription ?? selected.description,
      socialImage: selected.socialImage ?? selected.image ?? PROFILE_IMAGE_URL,
      type: selected.type ?? fallback.type ?? "website",
      image: selected.image ?? fallback.image ?? PROFILE_IMAGE_URL,
    } as RouteSeo;
  const title = fallback.title || "Page Not Found | Deepak Sharma, CodeNirmata";
  const description =
    fallback.description ||
    "This page could not be found. Explore Deepak Sharma's CodeNirmata portfolio or contact him about a project.";
  return {
    ...fallback,
    title,
    description,
    path: cleanPath,
    robots: fallback.robots || "index,follow",
    image: fallback.image || PROFILE_IMAGE_URL,
  } as RouteSeo;
}
