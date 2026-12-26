import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { certificates } from "@/data/certificates";
import FeaturedCertificateStack from "./FeaturedCertificateStack";

export default function CertificatesSlide({ isActive, certificateShuffleEntrance = false, onCertificateShuffleComplete }: { isActive: boolean; certificateShuffleEntrance?: boolean; onCertificateShuffleComplete?: () => void }) {
  return (
    <section aria-labelledby="home-certificates-title" className="relative h-full min-h-0 w-full overflow-hidden bg-[#0b0c0b] px-5 pr-16 pb-8 pt-[4.5rem] text-[#f1efe8] sm:px-10 sm:pr-20 sm:pb-10 sm:pt-20 lg:px-16 lg:pr-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.08] [background-image:radial-gradient(#f1efe8_0.55px,transparent_0.55px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_65%_48%,#000,transparent_68%)]" />
      <div className="relative mx-auto grid h-full min-h-0 w-full max-w-7xl grid-cols-1 content-center gap-2 sm:gap-4 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
        <div className="relative z-10 flex min-h-0 flex-col items-start justify-center lg:py-8">
          <p className="mb-2 text-[9px] font-medium tracking-[.24em] text-[#c6ff3d] sm:mb-4 sm:text-[10px]">MICROSOFT CREDENTIALS</p>
          <h2 id="home-certificates-title" className="max-w-[11ch] text-[clamp(2.4rem,6.4vw,6.3rem)] font-semibold leading-[.91] tracking-[-.065em]">Learning Never Stops.</h2>
          <p className="mt-3 max-w-[440px] text-[11px] leading-[1.55] text-white/70 sm:mt-5 sm:text-sm sm:leading-6">A collection of Microsoft Learn achievements reflecting my commitment to continuous learning, technical expertise and professional development.</p>
          <p className="mt-3 flex items-baseline gap-2 font-mono text-[10px] text-[#a6a7a0] sm:mt-5 sm:text-xs"><span className="text-xl font-medium tracking-[-.04em] text-[#f1efe8] sm:text-2xl">{certificates.length}</span> Learning achievements</p>
          <Link to="/certificate" className="mt-4 inline-flex min-h-10 items-center gap-3 bg-[#c6ff3d] px-4 py-2.5 text-[11px] font-semibold text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] sm:mt-6 sm:min-h-12 sm:px-5 sm:text-sm">
            Explore All Certificates <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="relative flex min-h-0 items-center justify-center lg:pl-4">
          <FeaturedCertificateStack isActive={isActive} shuffleEntrance={certificateShuffleEntrance} onShuffleComplete={onCertificateShuffleComplete} />
        </div>
      </div>
    </section>
  );
}
