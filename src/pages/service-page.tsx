import { Link, useParams } from "react-router-dom";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import blogsData from "../data/blogs.json";
import blogTopicsData from "../data/blog-topics.json";
import { getService, services } from "../data/services";
import { SHOPIFY_PAYMENTS_DOCS_LAST_REVIEWED } from "../data/editorial-review-dates";
import { projectLabels } from "../data/project-labels";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug);
  const title = service?.title ?? "Shopify Services | Deepak Sharma";
  const description = service?.description ?? "Shopify development, design, migration and support from Deepak Sharma.";
  const path = `/services/${service?.slug ?? slug ?? ""}`;
  const relatedArticleSlugs = service ? Object.entries(blogTopicsData.articles)
    .filter(([, entry]) => entry.servicePath === `/services/${service.slug}`)
    .map(([articleSlug]) => articleSlug) : [];
  const relatedArticles = relatedArticleSlugs
    .map((articleSlug) => blogsData.find((blog) => blog.slug === articleSlug))
    .filter((blog) => blog !== undefined);

  usePageSeo({
    title,
    description,
    path,
    robots: service ? "index,follow" : "noindex,follow",
    structuredData: service ? siteStructuredData({
      "@type": "Service",
      "@id": `${SITE_URL}${path}#service`,
      name: title,
      description,
      provider: { "@id": `${SITE_URL}/#person` },
      url: `${SITE_URL}${path}`,
    }) : undefined,
  });

  if (!service) return <main className="grid min-h-dvh place-items-center bg-[#0b0c0b] px-6 text-[#f1efe8]"><section><h1 className="text-4xl">Service not found</h1><Link className="mt-5 inline-block text-[#c6ff3d] underline" to="/services">Explore services</Link></section></main>;

  return <main className="min-h-dvh bg-[#0b0c0b] px-5 pb-16 pt-28 text-[#f1efe8] sm:px-8">
    <article className="mx-auto max-w-4xl">
      <p className="text-xs uppercase tracking-[0.22em] text-[#c6ff3d]">Shopify services - Deepak Sharma</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-[-0.045em] sm:text-6xl">{service.title.replace(" | Deepak Sharma", "")}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{service.intro}</p>
      <Link className="mt-7 inline-flex rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f] transition-colors hover:bg-[#d7ff78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/contact">Discuss this project</Link>
      {service.eligibilityNote && <aside className="mt-8 max-w-3xl rounded-xl border border-[#c6ff3d]/25 bg-[#c6ff3d]/[0.04] p-5 leading-7 text-white/75"><h2 className="text-lg font-medium text-white">Payment eligibility comes first</h2><p className="mt-2">{service.eligibilityNote}</p><p className="mt-3 text-xs text-white/55">Shopify payment documentation last checked {SHOPIFY_PAYMENTS_DOCS_LAST_REVIEWED}.</p></aside>}
      <section className="mt-14 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">When this service fits</h2>
        <p className="mt-4 max-w-2xl leading-7 text-white/70">{service.fit}</p>
      </section>
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">How I approach the work</h2>
        <ol className="mt-5 grid gap-4">
          {service.approach.map((step, index) => <li className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-5" key={step}><span aria-hidden="true" className="text-sm text-[#c6ff3d]">0{index + 1}</span><span className="leading-7 text-white/75">{step}</span></li>)}
        </ol>
      </section>
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Potential deliverables</h2>
        <p className="mt-3 max-w-2xl leading-7 text-white/65">Final deliverables depend on the store, platform constraints and scope agreed before implementation.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {service.deliverables.map((item) => <li className="rounded-xl border border-white/10 bg-white/[0.025] p-4 leading-6 text-white/75" key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Scope, handover and quote factors</h2>
        <ul className="mt-5 grid gap-3">
          {service.scopeAndHandover.map((item) => <li className="rounded-xl border border-white/10 bg-white/[0.025] p-4 leading-7 text-white/75" key={item}>{item}</li>)}
        </ul>
        <h3 className="mt-7 text-lg font-medium">What shapes the estimate</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {service.quoteFactors.map((item) => <li className="border-l border-[#c6ff3d]/50 pl-4 leading-7 text-white/65" key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Technical focus</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {service.technicalFocus.map((item) => <li className="rounded-full border border-white/15 px-3 py-2 text-sm text-white/75" key={item}>{item}</li>)}
        </ul>
      </section>
      {service.officialResources?.length ? <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Relevant Shopify documentation</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {service.officialResources.map((resource) => <li key={resource.href}><a className="text-[#c6ff3d] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" href={resource.href} target="_blank" rel="noreferrer">{resource.label}</a></li>)}
        </ul>
      </section> : null}
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Related portfolio work</h2>
        {service.projectSlugs.length > 0 ? <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {service.projectSlugs.map((projectSlug) => <li key={projectSlug}><Link className="block rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-colors hover:border-[#c6ff3d]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" to={`/projects/${projectSlug}`}><span className="block text-white underline decoration-white/25 underline-offset-4 hover:text-[#c6ff3d]">{projectLabels[projectSlug] || projectSlug.replaceAll("-", " ")}</span><span className="mt-2 block text-sm leading-6 text-white/60">{service.projectNotes[projectSlug]}</span></Link></li>)}
        </ul> : <p className="mt-4 max-w-2xl leading-7 text-white/65">There is no published case study tagged to this exact service yet. See the related technical guides for documented implementation considerations.</p>}
      </section>
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Related guides</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {relatedArticles.map((blog) => <li key={blog.slug}><Link className="block rounded-xl border border-white/10 bg-white/[0.025] p-4 leading-6 text-white/80 underline decoration-white/25 underline-offset-4 transition-colors hover:border-[#c6ff3d]/40 hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" to={blog.route}>{blog.title.replace(/\.$/, "")}</Link></li>)}
        </ul>
      </section>
      {(service.slug === "shopify-theme-development" || service.slug === "shopify-migration") && <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Free developer resources</h2>
        <p className="mt-3 max-w-2xl leading-7 text-white/65">Use these local examples and checks as starting points. Review the stated limitations before applying them to a live store.</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {service.slug === "shopify-theme-development" && <li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-liquid-sections">Browse original Shopify Liquid section examples</Link></li>}
          {service.slug === "shopify-migration" && <li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-redirect-validator">Check a redirect mapping CSV locally</Link></li>}
        </ul>
      </section>}
      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Frequently asked questions</h2>
        <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
          {service.faqs.map((faq) => <details className="group py-4" key={faq.question}>
            <summary className="cursor-pointer list-none pr-8 text-base font-medium text-white marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">{faq.question}</summary>
            <p className="mt-3 max-w-2xl leading-7 text-white/70">{faq.answer}</p>
          </details>)}
        </div>
      </section>
      <div className="mt-12 flex flex-wrap gap-5 border-t border-white/15 pt-8">
        <Link className="rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f]" to="/contact">Discuss a project</Link>
        <Link className="self-center text-[#c6ff3d] underline underline-offset-4" to="/projects">Explore portfolio</Link>
      </div>
      <nav aria-label="Other Shopify services" className="mt-14 flex flex-wrap gap-4 border-t border-white/15 pt-6 text-sm text-white/65">
        {services.filter((item) => item.slug !== service.slug).map((item) => <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" key={item.slug} to={`/services/${item.slug}`}>{item.title.replace(" | Deepak Sharma", "")}</Link>)}
      </nav>
    </article>
    <OversizedClosingFooter disableHover />
  </main>;
}

