import { useId } from "react";
import { Link } from "react-router-dom";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import { usePageSeo } from "../lib/seo";
import { RESOURCE_CATEGORIES, RESOURCES_PATH } from "./shared/resource-types";
import { ResourceLink, ResourceShell } from "./shared/ResourceShell";

const featured = [
  {
    kind: "Free code",
    title: "Shopify Liquid section library",
    description:
      "Three original sections with editable settings, source and browser previews.",
    path: "/resources/shopify-liquid-sections",
  },
  {
    kind: "Free code",
    title: "Wishlist App",
    description: DEVELOPER_RESOURCES.wishlistApp.description,
    path: DEVELOPER_RESOURCES.wishlistApp.path,
  },
  {
    kind: "Guide",
    title: "Install the Liquid sections",
    description:
      "Add a section file safely, place it in a JSON template, then verify or roll back.",
    path: "/resources/guides/install-shopify-liquid-sections",
  },
  {
    kind: "Guide",
    title: "Add a free wishlist to Shopify",
    description:
      "Build a browser-only wishlist and review the optional signed account-sync setup.",
    path: "/resources/guides/how-to-add-wishlist-in-shopify-for-free",
  },
  {
    kind: "Tool",
    title: "Shopify redirect CSV validator",
    description:
      "Review redirect mappings locally in your browser. No URLs are fetched.",
    path: "/resources/shopify-redirect-validator",
  },
];

function WorkflowArt() {
  const patternId = `resources-grid-${useId().replaceAll(":", "")}`;
  return (
    <svg
      aria-labelledby="workflow-title workflow-desc"
      role="img"
      viewBox="0 0 480 300"
      className="h-auto w-full max-w-[520px]"
    >
      <title id="workflow-title">
        A workflow from Shopify theme to API and storefront
      </title>
      <desc id="workflow-desc">
        A theme source panel connects to API and storefront panels.
      </desc>
      <defs>
        <pattern
          id={patternId}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path d="M24 0H0V24" fill="none" stroke="#343830" strokeWidth=".7" />
        </pattern>
      </defs>
      <rect width="480" height="300" fill="#11140e" />
      <rect width="480" height="300" fill={`url(#${patternId})`} />
      <path
        d="M166 145H214V78H288 M214 145V224H288"
        fill="none"
        stroke="#c6ff3d"
        strokeWidth="2"
        strokeDasharray="5 9"
      />
      <rect
        x="28"
        y="101"
        width="138"
        height="86"
        rx="8"
        fill="#191d15"
        stroke="#586342"
      />
      <text x="40" y="123" fill="#f1efe8" fontFamily="monospace" fontSize="12">
        01 / THEME
      </text>
      <g stroke="#778363" strokeWidth="4" strokeLinecap="round">
        <path d="M42 143h85 M42 155h63 M42 167h75" />
      </g>
      <rect
        x="288"
        y="40"
        width="156"
        height="76"
        rx="8"
        fill="#191d15"
        stroke="#586342"
      />
      <text x="300" y="62" fill="#f1efe8" fontFamily="monospace" fontSize="12">
        02 / API
      </text>
      <rect
        x="288"
        y="188"
        width="156"
        height="76"
        rx="8"
        fill="#191d15"
        stroke="#586342"
      />
      <text x="300" y="210" fill="#f1efe8" fontFamily="monospace" fontSize="12">
        03 / STORE
      </text>
      <circle cx="214" cy="145" r="5" fill="#c6ff3d" />
    </svg>
  );
}

export default function ResourcesPage() {
  usePageSeo({
    path: RESOURCES_PATH,
    title: "Developer Resources | CodeNirmata",
    description:
      "Browse reviewed developer resources from CodeNirmata: reusable code, practical guides, tools and implementation instructions.",
  });
  return (
    <ResourceShell crumbs={[{ label: "Resources" }]}>
      <section
        className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
        aria-labelledby="resources-title"
      >
        <div>
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">
            Developer resources
          </p>
          <h1
            id="resources-title"
            className="max-w-[12ch] text-5xl leading-[0.98] font-medium tracking-[-0.055em] sm:text-6xl lg:text-7xl"
          >
            Build with clarity.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
            Practical code, guides and tools for development work. Each resource
            explains what it does, how to use it and where its limits are.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <ResourceLink to="/resources/free-code">
              Explore free code
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </ResourceLink>
            <ResourceLink to="/resources/guides">
              Read the guides
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </ResourceLink>
          </div>
        </div>
        <WorkflowArt />
      </section>
      <section aria-labelledby="resource-categories" className="mt-20">
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[#343830] pb-4">
          <h2
            id="resource-categories"
            className="text-2xl font-medium tracking-tight"
          >
            Browse the library
          </h2>
          <span className="text-xs tracking-[0.14em] text-white/50 uppercase">
            Four categories
          </span>
        </div>
        <ol className="divide-y divide-[#343830]">
          {RESOURCE_CATEGORIES.map((category, index) => (
            <li
              key={category.id}
              className="grid gap-2 py-6 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm text-[#c6ff3d]"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-xl font-medium">
                  <Link
                    to={category.path}
                    className="rounded-sm hover:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]"
                  >
                    {category.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
                  {category.description}
                </p>
              </div>
              <ResourceLink to={category.path} className="sm:justify-self-end">
                Browse {category.title}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </ResourceLink>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="featured-resources" className="mt-20">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#343830] pb-4">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#c6ff3d] uppercase">
              Reviewed and ready
            </p>
            <h2
              id="featured-resources"
              className="mt-2 text-2xl font-medium tracking-tight"
            >
              Featured resources
            </h2>
          </div>
          <ResourceLink to="/resources/free-code">
            Browse library
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </ResourceLink>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((item) => (
            <article
              key={item.path}
              className="flex min-h-52 flex-col rounded-xl border border-[#343830] bg-[#151713] p-5"
            >
              <p className="text-xs tracking-[0.14em] text-[#c6ff3d] uppercase">
                {item.kind}
              </p>
              <h3 className="mt-4 text-xl font-medium leading-snug">
                <Link
                  className="hover:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]"
                  to={item.path}
                >
                  {item.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/65">
                {item.description}
              </p>
              <ResourceLink className="mt-auto pt-4" to={item.path}>
                Open resource
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </ResourceLink>
            </article>
          ))}
        </div>
      </section>
      <section
        aria-labelledby="resource-types"
        className="mt-20 grid gap-6 border-t border-[#343830] pt-6 md:grid-cols-[1fr_2fr]"
      >
        <h2 id="resource-types" className="text-2xl font-medium tracking-tight">
          What you’ll find here
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <p className="text-sm leading-7 text-white/65">
            <strong className="text-white">Free code</strong> is source you can
            inspect and adapt, with licensing and setup notes.{" "}
            <strong className="text-white">Guides</strong> explain a task in
            ordered, verifiable steps.
          </p>
          <p className="text-sm leading-7 text-white/65">
            <strong className="text-white">Tools</strong> perform a focused job
            and describe their inputs and limits.{" "}
            <strong className="text-white">Instructions</strong> collect
            repeatable setup and operating references.
          </p>
        </div>
      </section>
    </ResourceShell>
  );
}
