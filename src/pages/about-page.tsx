import { Link } from "react-router-dom";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

const title = "About Deepak Sharma | Fullstack Developer";
const description = "Meet Deepak Sharma, a fullstack developer working across web applications, Shopify storefronts, ecommerce migrations and backend integrations.";

export default function AboutPage() {
  usePageSeo({
    title,
    description,
    path: "/about",
    structuredData: siteStructuredData({
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#about`,
      url: `${SITE_URL}/about`,
      name: title,
      description,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    }),
  });

  return <main className="min-h-dvh bg-[#0b0c0b] px-5 pb-16 pt-28 text-[#f1efe8] sm:px-8">
    <article className="mx-auto max-w-4xl">
      <p className="text-xs uppercase tracking-[0.22em] text-[#c6ff3d]">About · CodeNirmata</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-[-0.045em] sm:text-6xl">I build web experiences and commerce tools around real workflows.</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(220px,.7fr)] md:items-start">
        <div className="space-y-5 text-base leading-8 text-white/70">
          <p>I’m Deepak Sharma, a fullstack developer working across web applications and ecommerce experiences. My work includes React interfaces, Node.js integrations, Shopify storefronts and platform migrations.</p>
          <p>I start by understanding the customer journey and the operational work behind it. That shapes the data model, page structure, integrations and release checks, so the result has a clear path to ongoing maintenance.</p>
          <p>When a project needs a focused theme change, a connected system or a broader store migration, I plan the work around the requirements and the platform’s supported capabilities.</p>
        </div>
        <img alt="Deepak Sharma, fullstack developer" className="w-full rounded-xl border border-white/10 object-cover" height="560" src="/files/my_profile.png" width="560" />
      </div>
      <section className="mt-14 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Areas of work</h2>
        <ul className="mt-5 flex flex-wrap gap-2 text-sm text-white/75">
          {["Fullstack web applications", "React and frontend engineering", "Node.js and API integrations", "Shopify themes and apps", "Ecommerce migrations", "WordPress"].map((area) => <li className="rounded-full border border-white/15 px-3 py-2" key={area}>{area}</li>)}
        </ul>
      </section>
      <nav aria-label="Explore Deepak Sharma's work" className="mt-12 flex flex-wrap gap-4 border-t border-white/15 pt-8">
        <Link className="rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f]" to="/projects">Explore selected work</Link>
        <Link className="self-center text-[#c6ff3d] underline underline-offset-4" to="/services/shopify-development">Shopify development</Link>
        <Link className="self-center text-[#c6ff3d] underline underline-offset-4" to="/contact">Discuss a project</Link>
        <a className="self-center text-[#c6ff3d] underline underline-offset-4" href="https://github.com/daphimo" rel="noreferrer" target="_blank">GitHub profile</a>
      </nav>
    </article>
    <OversizedClosingFooter disableHover />
  </main>;
}

