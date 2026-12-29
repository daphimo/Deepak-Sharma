import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import source from "../resources/liquid/responsive-image-text.liquid?raw";
import { usePageSeo } from "../lib/seo";
import { ResourceShell, ResourceLink } from "./shared/ResourceShell";

const sections = [
  { id: "before-you-start", title: "Before you start" },
  { id: "add-the-file", title: "Add a section file" },
  { id: "place-the-section", title: "Add it to a template" },
  { id: "verify", title: "Verify in the theme editor" },
  { id: "troubleshoot", title: "Troubleshoot and roll back" },
];

export default function InstallShopifyLiquidSectionsGuide() {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [activeSection, setActiveSection] = useState(sections[0].id);
  usePageSeo({ path: "/resources/guides/install-shopify-liquid-sections", title: "How to Install Shopify Liquid Sections | CodeNirmata", description: "Add one of the reviewed Shopify Liquid section files to an Online Store 2.0 theme, verify it in the theme editor and roll back safely." });
  const copySource = async () => {
    try { await navigator.clipboard.writeText(source); setCopied(true); setMessage("Responsive image with text source copied."); }
    catch { setCopied(false); setMessage("Clipboard access was unavailable. Download the source file instead."); }
  };
  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => Boolean(target));
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(() => {
      const marker = 144;
      const current = targets
        .filter((target) => {
          const rect = target.getBoundingClientRect();
          return rect.top <= marker && rect.bottom > marker;
        })
        .sort((left, right) => right.getBoundingClientRect().top - left.getBoundingClientRect().top)[0]
        ?? targets.find((target) => target.getBoundingClientRect().top > marker);
      if (current) setActiveSection(current.id);
    }, { rootMargin: "-144px 0px -60% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return <ResourceShell crumbs={[{ label: "Resources", to: "/resources" }, { label: "Guides", to: "/resources/guides" }, { label: "Install Liquid sections" }]}>
    <article className="mx-auto max-w-4xl">
      <p className="text-xs tracking-[0.18em] text-[#c6ff3d] uppercase">Shopify · Theme workflow</p><h1 className="mt-4 max-w-3xl text-4xl leading-[1.04] font-medium tracking-[-0.045em] sm:text-6xl">Install the Shopify Liquid sections</h1>
      <p className="mt-6 max-w-[70ch] text-lg leading-8 text-white/70">Add one of the reviewed section files to a development theme, place it in a JSON template and confirm its settings in the theme editor. The same steps apply to the responsive image-and-text, FAQ and feature-grid examples.</p>
      <p className="mt-4 text-sm leading-6 text-white/55">The files are original examples for Online Store 2.0 JSON-template themes. They passed Shopify Theme Check in a temporary fixture; compatibility with a specific production theme has not been verified. Work on a duplicate theme and preview it before publishing.</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
      <aside aria-label="On this page" className="top-20 min-w-0 rounded-xl border border-[#343830] bg-[#151713] p-5 lg:sticky">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-white/70 uppercase">On this page</h2>
        <nav aria-label="Guide contents"><ol className="mt-3 grid gap-2">{sections.map((item,index)=><li key={item.id}><a onClick={() => setActiveSection(item.id)} aria-current={activeSection === item.id ? "location" : undefined} className="text-sm text-white/60 underline decoration-transparent underline-offset-4 hover:text-[#c6ff3d] hover:decoration-[#c6ff3d] aria-[current=location]:text-[#c6ff3d] aria-[current=location]:decoration-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" href={`#${item.id}`}>{String(index+1).padStart(2,"0")} · {item.title}</a></li>)}</ol></nav>
      </aside>
      <div className="min-w-0 max-w-[78ch]">
      <div className="space-y-12 text-base leading-7 text-white/75">
        <section id="before-you-start" className="scroll-mt-28"><h2 className="text-2xl font-medium text-[#f1efe8]">Before you start</h2><ul className="mt-4 list-disc space-y-2 pl-6"><li>Use a duplicate or development theme that you can safely edit.</li><li>Confirm the theme uses JSON templates and supports Online Store 2.0 sections.</li><li>Choose one section file from the <Link className="text-[#c6ff3d] underline underline-offset-4" to="/resources/shopify-liquid-sections">section library</Link>. Each file includes its own schema, settings and preset.</li><li>Record the original theme and template so you can undo the change.</li></ul></section>
        <section id="add-the-file" className="scroll-mt-28 min-w-0"><h2 className="text-2xl font-medium text-[#f1efe8]">1. Add a section file</h2><ol className="mt-4 list-decimal space-y-2 pl-6"><li>In Shopify admin, open <strong className="text-white">Online Store → Themes</strong> and open the code editor for the duplicate theme.</li><li>In <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">Sections</code>, create a new file with a distinct name, such as <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">cn-responsive-image-text.liquid</code>.</li><li>Download the matching source from the library, paste the full file contents, and save. Keep the Liquid schema at the end of the file intact.</li></ol><p className="mt-4">Use the exact file text from the library. This example is not a complete copy of the source:</p><pre data-lenis-prevent className="mt-3 max-h-[34rem] min-w-0 max-w-full overscroll-contain overflow-auto rounded-lg border border-[#343830] bg-[#151713] p-4 text-sm leading-6 text-[#f1efe8]"><code className="block w-max min-w-full">{'{% schema %}\n  "name": "Responsive image with text",\n  "settings": [ ... ],\n  "presets": [{ "name": "Responsive image with text" }]\n{% endschema %}'}</code></pre><p className="mt-3 text-sm text-white/55">The snippet above is illustrative only. Use the complete downloadable file so all settings and markup are present.</p></section>
        <section id="place-the-section" className="scroll-mt-28"><h2 className="text-2xl font-medium text-[#f1efe8]">2. Add it to a template</h2><ol className="mt-4 list-decimal space-y-2 pl-6"><li>Open <strong className="text-white">Customize</strong> for the duplicate theme and navigate to the intended page template.</li><li>Choose <strong className="text-white">Add section</strong>, find the section by the name in its preset, and add it.</li><li>Set the heading, image, text and optional link in the editor. Use only settings that belong to that section.</li><li>Save the template and check the page at narrow and wide viewport sizes.</li></ol><p className="mt-4">The preset exposes the section to the editor. If it does not appear, check that the saved file is in <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">sections/</code>, has no Liquid or JSON schema error, and is being added to a JSON template.</p></section>
        <section id="verify" className="scroll-mt-28"><h2 className="text-2xl font-medium text-[#f1efe8]">3. Verify in the theme editor</h2><ul className="mt-4 list-disc space-y-2 pl-6"><li>Change each setting and confirm the storefront preview updates as expected.</li><li>Check the section at mobile and desktop widths, including long text and a missing optional image or link.</li><li>For the FAQ example, test the native disclosure with a keyboard and without relying on JavaScript.</li><li>Review the browser console and theme editor for errors before moving the work to another theme.</li></ul><p className="mt-4">The library previews are synthetic browser demonstrations; they do not execute Liquid and are not proof of theme compatibility.</p></section>
        <section id="troubleshoot" className="scroll-mt-28"><h2 className="text-2xl font-medium text-[#f1efe8]">Troubleshoot and roll back</h2><dl className="mt-4 space-y-4"><div><dt className="font-semibold text-white">The section is missing from Add section</dt><dd>Confirm the file saved under Sections, inspect its schema and preset for errors, and check that the target is a JSON template.</dd></div><div><dt className="font-semibold text-white">A setting or layout looks wrong</dt><dd>Compare the section’s schema setting IDs with its Liquid references. Check the theme at the same viewport and reset the setting to a simple value.</dd></div><div><dt className="font-semibold text-white">The template or storefront has an error</dt><dd>Remove the section from the template first. If the error remains or the file itself is the cause, restore the backup or delete only the new section file in the duplicate theme.</dd></div></dl><p className="mt-4">Keep the original theme untouched until the duplicate theme has been checked. When the result is uncertain, revert the duplicate and inspect the theme’s existing section conventions before trying again.</p></section>
      </div>
      <section aria-labelledby="copy-source" className="mt-12 rounded-xl border border-[#343830] bg-[#151713] p-5"><h2 id="copy-source" className="text-xl font-medium">Source file</h2><p className="mt-2 text-sm leading-6 text-white/65">Copy the exact responsive image-and-text Liquid file or download it from the section library.</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={copySource} className="min-h-11 rounded-lg border border-[#c6ff3d] px-4 text-sm text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]">{copied?"Copied":"Copy Liquid source"}</button><a className="inline-flex min-h-11 items-center rounded-lg bg-[#c6ff3d] px-4 text-sm font-medium text-[#0b0c0b] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]" href="/resources/shopify-liquid-sections/responsive-image-text.liquid" download>Download .liquid</a></div><p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm text-white/65">{message}</p></section>
      <nav aria-label="Related resources" className="mt-10 grid gap-3 sm:grid-cols-2"><ResourceLink to="/resources/shopify-liquid-sections">Explore the Liquid section library<span aria-hidden="true" className="ml-2">→</span></ResourceLink><ResourceLink to="/resources/guides">More developer guides<span aria-hidden="true" className="ml-2">→</span></ResourceLink></nav>
      </div></div>
    </article>
  </ResourceShell>;
}
