import { Link } from "react-router-dom";
import { usePageSeo } from "../lib/seo";
import { RESOURCE_CATEGORIES, RESOURCES_PATH } from "./shared/resource-types";
import { ResourceLink, ResourceShell } from "./shared/ResourceShell";

export default function ResourcesPage() {
  usePageSeo({ path: RESOURCES_PATH, title: "Developer Resources | CodeNirmata", description: "Browse developer resources from CodeNirmata." });

  return (
    <ResourceShell crumbs={[{ label: "Resources" }]}>
      <header className="max-w-3xl">
        <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">Developer resources</p>
        <h1 className="max-w-[16ch] text-5xl leading-[0.98] font-medium tracking-[-0.055em] sm:text-6xl lg:text-7xl">Useful notes for building on the web.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">A growing reference for reusable code, practical guides, tools and implementation instructions. Examples are documented with their scope and known limits.</p>
      </header>

      <section aria-labelledby="resource-categories" className="mt-20">
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-white/20 pb-4">
          <h2 id="resource-categories" className="text-2xl font-medium tracking-tight">Browse the library</h2>
          <span className="text-xs tracking-[0.14em] text-white/50 uppercase">Four categories</span>
        </div>
        <ol className="divide-y divide-white/15">
          {RESOURCE_CATEGORIES.map((category, index) => (
            <li key={category.id} className="grid gap-2 py-6 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5">
              <span aria-hidden="true" className="font-mono text-sm text-[#c6ff3d]">0{index + 1}</span>
              <div>
                <h3 className="text-xl font-medium"><Link to={category.path} className="rounded-sm hover:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">{category.title}</Link></h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">{category.description}</p>
              </div>
              <ResourceLink to={category.path} className="sm:justify-self-end">Browse {category.title}<span aria-hidden="true" className="ml-2">→</span></ResourceLink>
            </li>
          ))}
        </ol>
      </section>
    </ResourceShell>
  );
}
