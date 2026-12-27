import { Link, useParams } from "react-router-dom";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import { getService, services } from "../data/services";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug);
  const title = service?.title ?? "Shopify Services | Deepak Sharma";
  const description = service?.description ?? "Shopify development, design, migration and support from Deepak Sharma.";
  const path = `/services/${service?.slug ?? slug ?? ""}`;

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
      <p className="text-xs uppercase tracking-[0.22em] text-[#c6ff3d]">Shopify services · Deepak Sharma</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-[-0.045em] sm:text-6xl">{service.title.replace(" | Deepak Sharma", "")}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{service.intro}</p>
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
      <div className="mt-12 flex flex-wrap gap-5 border-t border-white/15 pt-8">
        <Link className="rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f]" to="/contact">Discuss a project</Link>
        <Link className="self-center text-[#c6ff3d] underline underline-offset-4" to="/blogs">Read practical guides</Link>
      </div>
      <nav aria-label="Other Shopify services" className="mt-14 flex flex-wrap gap-4 border-t border-white/15 pt-6 text-sm text-white/65">
        {services.filter((item) => item.slug !== service.slug).map((item) => <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" key={item.slug} to={`/services/${item.slug}`}>{item.title.replace(" | Deepak Sharma", "")}</Link>)}
      </nav>
    </article>
    <OversizedClosingFooter disableHover />
  </main>;
}

