import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { RESOURCE_CATEGORIES } from "./resource-types";

type Crumb = { label: string; to?: string };

export function ResourceLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center text-[#c6ff3d] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-[#c6ff3d] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] ${className}`}
    >
      {children}
    </Link>
  );
}

export function ResourceShell({ crumbs, children }: { crumbs: readonly Crumb[]; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0b0c0b] px-5 pb-24 pt-28 text-[#f1efe8] sm:px-8 sm:pt-32 lg:px-12">
      <div className="mx-auto w-full max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-12 text-sm text-white/65">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><ResourceLink to="/" className="min-h-8 text-white/75">Home</ResourceLink></li>
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-white/35">/</span>
                {crumb.to ? <ResourceLink to={crumb.to} className="min-h-8 text-white/75">{crumb.label}</ResourceLink> : <span aria-current="page">{crumb.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {children}
        <nav aria-label="Resource categories" className="mt-20 border-t border-white/15 pt-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {RESOURCE_CATEGORIES.map((category) => (
              <li key={category.id}>
                <ResourceLink to={category.path} className="min-h-10 text-sm text-white/70">{category.title}</ResourceLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
