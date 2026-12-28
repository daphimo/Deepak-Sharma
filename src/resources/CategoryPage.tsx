import { usePageSeo } from "../lib/seo";
import { RESOURCE_CATEGORIES, type ResourceCategoryId } from "./shared/resource-types";
import { ResourceShell, ResourceLink } from "./shared/ResourceShell";

export default function CategoryPage({ categoryId }: { categoryId: ResourceCategoryId }) {
  const category = RESOURCE_CATEGORIES.find((entry) => entry.id === categoryId)!;
  usePageSeo({ path: category.path, title: `${category.title} | Developer Resources | CodeNirmata`, description: category.description });

  return (
    <ResourceShell crumbs={[{ label: "Resources", to: "/resources" }, { label: category.title }]}>
      <header className="max-w-3xl">
        <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#c6ff3d] uppercase">Developer resources</p>
        <h1 className="text-5xl leading-[0.98] font-medium tracking-[-0.055em] sm:text-6xl">{category.title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">{category.introduction}</p>
      </header>
      <section aria-labelledby="category-listing" className="mt-16 border-t border-white/20 pt-6">
        <h2 id="category-listing" className="text-2xl font-medium tracking-tight">{category.title} resources</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">There are no published resources in this category yet. Check back as reviewed material is added.</p>
        <ResourceLink to="/resources" className="mt-5">Return to all resources<span aria-hidden="true" className="ml-2">→</span></ResourceLink>
      </section>
    </ResourceShell>
  );
}
