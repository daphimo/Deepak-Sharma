import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ParticleText from "./ParticleText";

export default function OversizedClosingFooter({ disableHover = false }: { disableHover?: boolean }) {
  const linkClassName = disableHover
    ? "mt-6 inline-flex items-center gap-3 bg-[#c6ff3d] px-5 py-3.5 text-sm font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] sm:mt-8"
    : "mt-6 inline-flex items-center gap-3 bg-[#c6ff3d] px-5 py-3.5 text-sm font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] sm:mt-8";
  return <footer data-public-site-footer className="overflow-hidden border-t border-white/10 bg-[#0b0c0b] px-5 pb-2 pt-12 text-white sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
    <div className="mx-auto max-w-7xl text-center">
      <p className="text-[clamp(2.7rem,8.7vw,8.5rem)] font-semibold leading-[.88] tracking-[-.075em]">
        Build better.<br /><span className="text-[#c6ff3d]">Grow further.</span>
      </p>
      <Link to="/contact" className={linkClassName}>
        Get Free Audit of Your Website <ArrowUpRight size={17} aria-hidden="true"  />
      </Link>
      <nav aria-label="Developer resources" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-white/70">
        <Link className="underline underline-offset-4 hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/resources/shopify-liquid-sections">Free Shopify Liquid sections</Link>
        <Link className="underline underline-offset-4 hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to="/resources/shopify-redirect-validator">Shopify redirect CSV validator</Link>
      </nav>
    </div>
    <div aria-label="CodeNirmata" className="translate-y-[15px] mx-auto mt-16 w-full max-w-[1600px] overflow-hidden text-center text-[#c6ff3d] sm:mt-20">
      <ParticleText
        text="CODENIRMATA"
        particleSize={2.2}
        density={2}
        color="currentColor"
        highlightColor="currentColor"
        highlightMode="motion"
        shape="circle"
        intro="gather"
        scatter={190}
        gatherDuration={1600}
        stagger={420}
        clickBurst
        burstStrength={1}
        pointerRepel={42}
        repelRadius={120}
        idleDrift={0.8}
        trigger="mount"
        fontSize="clamp(2.8rem, 12vw, 11rem)"
        fontWeight={700}
        fontFamily="inherit"
        verticalAlign="bottom"
        glow
        className="h-[clamp(8rem,15vw,13rem)] min-h-0"
      />
    </div>
  </footer>;
}
