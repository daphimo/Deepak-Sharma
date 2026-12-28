import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import { usePageSeo } from "../lib/seo";
import {
  RESOURCE_CATEGORIES,
  type ResourceCategoryId,
} from "./shared/resource-types";
import { ResourceShell, ResourceLink } from "./shared/ResourceShell";

type Entry = {
  title: string;
  description: string;
  path: string;
  kind: string;
  keywords: string;
};
const entries: Record<Exclude<ResourceCategoryId, "instructions">, Entry[]> = {
  "free-code": [
    {
      title: "Shopify Liquid section library",
      description:
        "Three original editable sections with source, settings notes, responsive previews and scoped license terms.",
      path: "/resources/shopify-liquid-sections",
      kind: "Liquid · MIT licensed source",
      keywords: "shopify liquid sections source code faq image feature grid",
    },
    {
      title: "Wishlist App",
      description: DEVELOPER_RESOURCES.wishlistApp.description,
      path: DEVELOPER_RESOURCES.wishlistApp.path,
      kind: "Backend app · Shopify",
      keywords: "wishlist backend app api proxy customer metafield prisma node typescript",
    },
  ],
  guides: [
    {
      title: "How to Add a Free Wishlist to Shopify",
      description:
        "Add browser-only wishlist source to a duplicate theme, then optionally connect account sync through Shopify’s app proxy.",
      path: "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
      kind: "Shopify · Wishlist",
      keywords: "wishlist shopify localstorage liquid account app proxy",
    },
    {
      title: "Install the Shopify Liquid sections",
      description:
        "Back up a theme, add one of the reviewed section files, place it in a JSON template and verify or roll back the change.",
      path: "/resources/guides/install-shopify-liquid-sections",
      kind: "Shopify · Theme workflow",
      keywords: "liquid install theme template sections",
    },
  ],
  tools: [
    {
      title: "Shopify redirect CSV validator",
      description:
        "Review supplied redirect mappings for malformed rows, duplicates, conflicts, chains and loops. Analysis stays in your browser.",
      path: "/resources/shopify-redirect-validator",
      kind: "Browser tool · Offline CLI",
      keywords: "redirect csv validator migration shopify local browser",
    },
  ],
};
const EMPTY_ENTRIES: Entry[] = [];

export default function CategoryPage({
  categoryId,
}: {
  categoryId: ResourceCategoryId;
}) {
  const category = RESOURCE_CATEGORIES.find(
    (entry) => entry.id === categoryId,
  )!;
  const [query, setQuery] = useState("");
  usePageSeo({
    path: category.path,
    title: `${category.title} | Developer Resources | CodeNirmata`,
    description: category.description,
  });
  const all =
    categoryId === "instructions" ? EMPTY_ENTRIES : entries[categoryId];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return normalized
      ? all.filter((item) =>
          `${item.title} ${item.description} ${item.kind} ${item.keywords}`
            .toLocaleLowerCase()
            .includes(normalized),
        )
      : all;
  }, [all, query]);
  return (
    <ResourceShell
      crumbs={[
        { label: "Resources", to: "/resources" },
        { label: category.title },
      ]}
    >
      <header className="max-w-3xl">
        <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">
          Developer resources
        </p>
        <h1 className="text-5xl leading-[0.98] font-medium tracking-[-0.055em] sm:text-6xl">
          {category.title}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
          {category.introduction}
        </p>
      </header>
      {categoryId === "instructions" ? (
        <section
          aria-labelledby="category-listing"
          className="mt-16 rounded-xl border border-[#343830] bg-[#151713] p-6 sm:p-8"
        >
          <p className="text-xs tracking-[0.16em] text-[#c6ff3d] uppercase">
            No published entries yet
          </p>
          <h2 id="category-listing" className="mt-3 text-2xl font-medium">
            Instructions are being prepared
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/65">
            There are no reviewed instruction resources in this category yet.
            Browse the published guides for step-by-step material based on the
            source files currently available.
          </p>
          <ResourceLink to="/resources/guides" className="mt-4">
            Browse guides
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </ResourceLink>
        </section>
      ) : (
        <section
          aria-labelledby="category-listing"
          className="mt-16 border-t border-[#343830] pt-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2
                id="category-listing"
                className="text-2xl font-medium tracking-tight"
              >
                {category.title} resources
              </h2>
              <p className="mt-2 text-sm text-white/55" aria-live="polite">
                {filtered.length}{" "}
                {filtered.length === 1 ? "resource" : "resources"}
                {query.trim() ? " found" : ""}
              </p>
            </div>
            <label className="grid w-full gap-2 text-sm text-white/70 sm:max-w-sm">
              Search this category
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search titles and topics"
                className="min-h-11 rounded-lg border border-[#343830] bg-[#151713] px-3 text-[#f1efe8] placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
              />
            </label>
          </div>
          {filtered.length ? (
            <ul className="mt-6 divide-y divide-[#343830]">
              {filtered.map((item) => (
                <li
                  key={item.path}
                  className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                >
                  <div>
                    <p className="text-xs tracking-[0.12em] text-[#c6ff3d] uppercase">
                      {item.kind}
                    </p>
                    <h3 className="mt-2 text-xl font-medium">
                      <Link
                        className="hover:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]"
                        to={item.path}
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
                      {item.description}
                    </p>
                  </div>
                  <ResourceLink to={item.path} className="sm:justify-self-end">
                    Open resource
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </ResourceLink>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 rounded-lg border border-[#343830] bg-[#151713] p-5">
              <h3 className="font-medium">No matching resources</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Try a different title or topic, or clear your search.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 min-h-11 text-sm text-[#c6ff3d] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]"
              >
                Clear search
              </button>
            </div>
          )}
        </section>
      )}
    </ResourceShell>
  );
}
