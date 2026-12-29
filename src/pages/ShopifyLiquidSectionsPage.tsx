import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import imageTextSource from "../resources/liquid/responsive-image-text.liquid?raw";
import faqSource from "../resources/liquid/faq-accordion.liquid?raw";
import featureSource from "../resources/liquid/feature-grid.liquid?raw";
import { DEVELOPER_RESOURCES } from "../data/developer-resources";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";
import { ResourceDisclosure } from "../resources/shared/ResourceDisclosure";

const sourceById = { "responsive-image-text": imageTextSource, "faq-accordion": faqSource, "feature-grid": featureSource } as const;

function ImageTextPreview({ mobile, heading }: { mobile: boolean; heading: string }) {
  return <div className={`grid gap-4 rounded-xl bg-[#f4f1e8] p-4 text-[#171814] ${mobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
    <div aria-hidden="true" className="grid min-h-28 place-items-center rounded-lg bg-[linear-gradient(135deg,#d4d0c2,#918e82)] text-xs text-[#171814]/70">Synthetic image placeholder</div>
    <div className="self-center"><p className="text-lg font-semibold leading-tight">{heading || "A clear product story"}</p><p className="mt-2 text-xs leading-5">Example content shown in a browser simulation.</p><span className="mt-2 inline-block text-xs underline underline-offset-2">Optional link</span></div>
  </div>;
}

function FaqPreview({ mobile }: { mobile: boolean }) {
  return <div className={`min-w-0 rounded-xl bg-[#f4f1e8] p-4 text-[#171814] ${mobile ? "max-w-full" : "max-w-xl"}`}><p className="font-semibold">Common questions</p><ResourceDisclosure className="mt-3 border-t border-[#171814]/30 pt-3" title="How does this pattern open?" titleClassName="font-medium"><p className="mt-2 text-sm leading-6">It expands and collapses with an accessible disclosure control.</p></ResourceDisclosure></div>;
}

function FeaturePreview({ mobile }: { mobile: boolean }) {
  return <div className={`grid gap-3 rounded-xl bg-[#f4f1e8] p-4 text-[#171814] ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>
    {["Clear content", "Flexible layout", "Keyboard access"].map((title) => <div className="rounded-lg border border-[#171814]/15 p-3" key={title}><span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[#c6ff3d] text-xs">•</span><p className="mt-2 text-sm font-semibold">{title}</p><p className="mt-1 text-xs leading-5">Synthetic example description.</p></div>)}
  </div>;
}

export default function ShopifyLiquidSectionsPage() {
  const resource = DEVELOPER_RESOURCES.liquidSections;
  const sections = resource.sections.map((section) => ({ ...section, source: sourceById[section.id] }));
  const [mobilePreview, setMobilePreview] = useState(false);
  const [editableHeading, setEditableHeading] = useState("A clear product story");
  const [copied, setCopied] = useState<string | null>(null);
  const [copyMessage, setCopyMessage] = useState("");

  usePageSeo({ title: resource.title, description: resource.description, path: resource.path, structuredData: siteStructuredData({
    "@type": "WebPage", "@id": `${SITE_URL}${resource.path}#page`, url: `${SITE_URL}${resource.path}`, name: resource.title, description: resource.description, author: { "@id": `${SITE_URL}/#person` },
  }) });

  const previewStyle = useMemo(() => ({ width: mobilePreview ? "375px" : "100%", maxWidth: "100%" }), [mobilePreview]);
  const copySource = async (id: string, source: string) => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(id);
      setCopyMessage(`${id} source copied.`);
    } catch {
      setCopied(null);
      setCopyMessage("Clipboard access was unavailable. Use the download link below the source.");
    }
  };

  return <main className="min-h-dvh bg-[#0b0c0b] px-5 pb-20 pt-24 text-[#f1efe8] sm:px-8">
    <article className="mx-auto max-w-6xl">
      <p className="text-xs uppercase tracking-[0.22em] text-[#c6ff3d]">Developer resource · Version {resource.version}</p>
      <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-[-0.045em] sm:text-6xl">Free Shopify Liquid Sections</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">Three original, editable section examples: an image with text, a native FAQ accordion and a feature grid. Each includes source, settings notes and a responsive browser preview.</p>
      <p className="mt-3 text-sm text-white/55">Reviewed {resource.reviewedOn}. {resource.compatibility} The preview below is a browser simulation and does not execute Liquid.</p>
      <p className="mt-2 text-sm text-white/55">Prepared by <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" to="/about">Deepak Sharma</Link> at CodeNirmata.</p>
      <nav aria-label="Developer resource pages" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm"><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-liquid-sections">Shopify Liquid section library</Link><Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-redirect-validator">Shopify redirect CSV validator</Link></nav>

      <section aria-labelledby="preview-controls" className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
        <h2 id="preview-controls" className="text-xl font-medium">Preview controls</h2>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <label className="grid gap-2 text-sm text-white/75">Example image-and-text heading
            <input className="min-h-11 min-w-0 rounded-lg border border-white/20 bg-[#11120f] px-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] sm:min-w-64" maxLength={80} onChange={(event) => setEditableHeading(event.target.value)} value={editableHeading} />
          </label>
          <fieldset className="flex gap-2">
            <legend className="mb-2 text-sm text-white/75">Preview width</legend>
            <button aria-pressed={!mobilePreview} className="rounded-lg border border-white/20 px-3 py-2 text-sm aria-pressed:border-[#c6ff3d] aria-pressed:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={() => setMobilePreview(false)} type="button">Desktop</button>
            <button aria-pressed={mobilePreview} className="rounded-lg border border-white/20 px-3 py-2 text-sm aria-pressed:border-[#c6ff3d] aria-pressed:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={() => setMobilePreview(true)} type="button">Mobile · 375 px</button>
          </fieldset>
        </div>
        <p className="mt-3 text-sm text-white/55">These controls change the preview fixture only. Liquid settings are edited in a Shopify theme editor after installation.</p>
      </section>

      <div className="mt-12 grid gap-8">
        {sections.map((section) => <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7" key={section.id}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,.8fr)]">
            <div>
              <h2 className="text-2xl font-medium">{section.title}</h2>
              <p className="mt-3 max-w-2xl leading-7 text-white/70">{section.description}</p>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#c6ff3d]">Editable settings</h3>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-white/70 sm:grid-cols-2">{section.settings.map((setting) => <li className="border-l border-white/20 pl-3" key={setting}>{setting}</li>)}</ul>
              <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-[#c6ff3d]">Features</h3>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs text-white/60">{section.features.map((feature) => <li className="rounded-full border border-white/15 px-2.5 py-1" key={feature}>{feature}</li>)}</ul>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold">Browser simulation</h3>
              <div className="rounded-xl border border-dashed border-white/20 bg-[#11120f] p-2" style={previewStyle}>
                {section.preview === "image-text" ? <ImageTextPreview mobile={mobilePreview} heading={editableHeading} /> : null}
                {section.preview === "faq" ? <FaqPreview mobile={mobilePreview} /> : null}
                {section.preview === "features" ? <FeaturePreview mobile={mobilePreview} /> : null}
              </div>
              <p className="mt-2 text-xs text-white/50">Synthetic content. This preview is not Shopify Liquid rendering.</p>
            </div>
          </div>
          <ResourceDisclosure className="mt-7 min-w-0 border-t border-white/10 pt-5" title={<>View original source: {section.title}</>} titleClassName="text-sm font-semibold text-[#c6ff3d]">
            <pre data-lenis-prevent className="mt-4 max-h-[34rem] w-full min-w-0 max-w-full overscroll-contain overflow-x-auto overflow-y-auto rounded-xl border border-white/10 bg-[#080908] p-4 text-xs leading-6 text-white/75"><code className="block w-max min-w-full">{section.source}</code></pre>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <button className="rounded-lg border border-white/20 px-3 py-2 hover:border-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" onClick={() => void copySource(section.title, section.source)} type="button">{copied === section.title ? "Copied" : "Copy source"}</button>
              <a className="rounded-lg bg-[#c6ff3d] px-3 py-2 font-medium text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" download href={section.download}>Download .liquid</a>
            </div>
          </ResourceDisclosure>
          <p className="mt-4 text-xs leading-5 text-white/50">{section.testEvidence}</p>
        </section>)}
      </div>
      <p aria-live="polite" className="sr-only">{copyMessage}</p>

      <section className="mt-14 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Install and roll back</h2>
        <ol className="mt-5 grid gap-3 leading-7 text-white/70">{sections[0].install.split("; ").map((instruction, index) => <li key={instruction}>{index + 1}. {instruction}</li>)}<li>{sections[0].testEvidence}</li></ol>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-white/55">These original files are attributed to Deepak Sharma, CodeNirmata. No client or third-party theme code or images are included. {resource.license} <a className="text-[#c6ff3d] underline underline-offset-4" download href="/resources/shopify-liquid-sections/LICENSE-MIT.md">Download the scoped MIT license</a>.</p>
      </section>

      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Compatibility and checks</h2>
        <p className="mt-3 max-w-3xl leading-7 text-white/70">Shopify Theme Check passed for the three section files in a temporary theme fixture. Real Dawn storefront compatibility testing remains pending because the files have not been installed in an authorized Dawn development theme. The browser previews are simulations and do not execute Liquid.</p>
        <ul className="mt-4 flex flex-col gap-2 text-sm text-white/65">
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" href="https://shopify.dev/docs/storefronts/themes/architecture/sections" rel="noreferrer" target="_blank">Shopify sections and JSON templates</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" href="https://shopify.dev/docs/storefronts/themes/architecture/blocks/section-blocks" rel="noreferrer" target="_blank">Shopify section blocks</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" href="https://shopify.dev/docs/storefronts/themes/best-practices/editor/integrate-sections-and-blocks" rel="noreferrer" target="_blank">Integrate sections with the theme editor</a></li>
          <li><a className="underline underline-offset-4 hover:text-[#c6ff3d]" href="https://shopify.dev/docs/storefronts/themes/tools/theme-check" rel="noreferrer" target="_blank">Shopify Theme Check</a></li>
        </ul>
      </section>

      <section className="mt-12 border-t border-white/15 pt-8">
        <h2 className="text-2xl font-medium">Related guides</h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/blogs/shopify-custom-theme-development">Shopify custom theme development</Link></li>
          <li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/blogs/shopify-themes-dawn-design-mobile-ux-guide">Dawn theme and mobile UX guide</Link></li>
          <li><Link className="text-[#c6ff3d] underline underline-offset-4" to="/services/shopify-theme-development">Shopify theme development service</Link></li>
        </ul>
      </section>
      <div className="mt-10 border-t border-white/15 pt-7"><Link className="inline-flex rounded-full bg-[#c6ff3d] px-5 py-3 font-medium text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/contact">Discuss a theme project</Link></div>
    </article>
  </main>;
}
