import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";
import { SITE_URL, siteStructuredData, usePageSeo } from "@/lib/seo";
import OversizedClosingFooter from "@/components/OversizedClosingFooter";
import CertificateIndex from "@/components/certificates/CertificateIndex";
import CertificatePreview from "@/components/certificates/CertificatePreview";
import CertificateViewer from "@/components/certificates/CertificateViewer";

export default function CertificatesPage() {
  const [selectedId, setSelectedId] = useState(certificates[0]?.id ?? "");
  const [viewerCertificate, setViewerCertificate] = useState<(typeof certificates)[number] | null>(null);
  const selected = useMemo(() => certificates.find((certificate) => certificate.id === selectedId) ?? certificates[0], [selectedId]);
  useEffect(() => {
    const selectedIndex = certificates.findIndex((certificate) => certificate.id === selectedId);
    for (const index of [selectedIndex - 1, selectedIndex + 1]) {
      const adjacent = certificates[index];
      if (adjacent) {
        const image = new Image();
        image.src = adjacent.previewUrl;
      }
    }
  }, [selectedId]);
  usePageSeo({
    title: "Certificates & Professional Credentials | Portfolio",
    description: "Explore Microsoft Learn achievements and professional learning credentials earned by Deepak Sharma.",
    path: "/certificate",
    structuredData: siteStructuredData({
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/certificate#collection`,
      url: `${SITE_URL}/certificate`,
      name: "Certificates & Professional Credentials | Portfolio",
      description: "Microsoft Learn achievements and professional learning credentials earned by Deepak Sharma.",
      numberOfItems: certificates.length,
    }),
  });

  if (!selected) return null;
  return (
    <div className="portfolio-shell min-h-dvh min-w-[320px] bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_a]:no-underline [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]">
      <main>
        <section className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-10 sm:pb-16 sm:pt-40 lg:px-16 lg:pb-20 lg:pt-48">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.1] [background-image:radial-gradient(#f1efe8_0.55px,transparent_0.55px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_50%_10%,#000,transparent_62%)]" />
          <div className="relative mx-auto max-w-7xl">
            <p className="mb-5 text-[10px] font-medium tracking-[.24em] text-[#c6ff3d]">PROFESSIONAL DEVELOPMENT</p>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h1 className="max-w-[10ch] text-[clamp(3.2rem,8vw,8rem)] font-semibold leading-[.86] tracking-[-.075em]">Certified.<br /><span className="text-[#c6ff3d]">Always Learning.</span></h1>
              <div className="max-w-lg pb-1 md:w-[40%]">
                <p className="text-sm leading-7 text-white/70 sm:text-base">Explore my collection of Microsoft Learn achievements, reflecting continued investment in technology and professional growth.</p>
                <p className="mt-5 font-mono text-[11px] text-[#a6a7a0]"><span className="mr-2 text-xl text-[#f1efe8]">{certificates.length}</span> learning achievements</p>
              </div>
            </div>
            <div className="mt-12 h-px bg-white/15 sm:mt-16" />
          </div>
        </section>

        <section aria-label="Certificate collection" className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-24 sm:gap-12 sm:px-10 lg:grid-cols-[minmax(300px,.78fr)_minmax(0,1.22fr)] lg:gap-14 lg:px-16">
          <div className="order-2 min-w-0 lg:order-1 lg:pb-[clamp(29rem,calc(100dvh-20rem),36rem)]">
            <CertificateIndex certificates={certificates} selectedId={selected.id} onSelect={(certificate) => setSelectedId(certificate.id)} onOpen={setViewerCertificate} />
          </div>
          <div className="order-1 min-w-0 lg:order-2">
            <div className="min-w-0 self-start lg:sticky lg:top-24">
              <CertificatePreview certificate={selected} onOpen={() => setViewerCertificate(selected)} />
            </div>
          </div>
        </section>
        <section className="border-t border-white/10 px-5 py-12 sm:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/65">Each achievement links back to its Microsoft Learn record.</p>
            <Link to="/contact" className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Let&apos;s build together <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <OversizedClosingFooter />
      <CertificateViewer certificate={viewerCertificate} onClose={() => setViewerCertificate(null)} />
    </div>
  );
}
