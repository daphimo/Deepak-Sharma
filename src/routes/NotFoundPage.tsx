import { Link } from "react-router-dom";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

export default function NotFoundPage() {
  usePageSeo({
    title: "Page Not Found | Deepak Sharma",
    description: "This page could not be found. Return to Deepak Sharma’s portfolio, explore selected projects, or get in touch.",
    path: window.location.pathname,
    robots: "noindex, follow",
    structuredData: siteStructuredData({ "@type": "WebPage", "@id": `${SITE_URL}${window.location.pathname}#not-found`, name: "Page Not Found | Deepak Sharma", url: `${SITE_URL}${window.location.pathname}`, description: "This page could not be found." }),
  });

  return (
    <main className="grid min-h-dvh place-items-center bg-[#0b0c0b] px-6 py-16 text-[#f1efe8]">
      <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
        <p className="text-xs font-medium tracking-[0.24em] text-[#c6ff3d]">404 · PAGE NOT FOUND</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">This page isn&apos;t here.</h1>
        <p className="mt-3 text-sm leading-6 text-white/65">The address may have changed, or the page may no longer be available.</p>
        <nav aria-label="Helpful links" className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="rounded-lg bg-[#c6ff3d] px-4 py-2 text-sm font-semibold text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" to="/">Back to portfolio</Link>
          <Link className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" to="/projects">Projects</Link>
          <Link className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" to="/contact">Contact</Link>
        </nav>
      </section>
    </main>
  );
}
