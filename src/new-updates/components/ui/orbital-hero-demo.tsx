import { useEffect, useState } from "react";
import { OrbitalHeroSection } from "@new/components/ui/orbital-hero-section";

function useNarrow(query = "(max-width: 767px)") {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setNarrow(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  return narrow;
}

export default function OrbitalHeroDemo() {
  const narrow = useNarrow();

  return (
    <section className="orbital-portfolio-hero h-full w-full bg-black [&_canvas]:!absolute [&_canvas]:!inset-0 [&_canvas]:!h-full [&_canvas]:!w-full [&_>div]:!m-0 [&_>div]:!h-full [&_>div]:!max-w-none [&_>div]:!rounded-none [&_>div]:!border-0" aria-labelledby="orbital-hero-title">
      <OrbitalHeroSection
        focus={narrow ? [0.5, 0.84] : [0.72, 0.43]}
        scrim={narrow ? "top" : "left"}
        scrimStrength={narrow ? 0.96 : 0.9}
        viewRadius={narrow ? 2.15 : 3.1}
        lead={narrow ? 0.04 : 0.12}
        glow={narrow ? 0.55 : 1}
        starCount={narrow ? 700 : 1500}
      >
        <div className="flex h-full items-start px-5 pt-[8vh] sm:items-center sm:px-[5.5vw] sm:pt-0">
          <div className="max-w-[660px] text-white">
            <p className="mb-8 text-[10px] uppercase tracking-[.18em] text-[#c6ff3d]">Shopify / Frontend / Interaction</p>
            <h1 id="orbital-hero-title" className="m-0 text-[clamp(3.6rem,16vw,5.8rem)] font-medium leading-[.84] tracking-[-.07em] sm:text-[clamp(4rem,7vw,8rem)]">Nothing I build stands still.</h1>
            <p className="mt-8 max-w-[510px] text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-white/65">
              I design and engineer storefronts where systems, performance,
              and motion move in the same direction.
            </p>
          </div>
        </div>
      </OrbitalHeroSection>
    </section>
  );
}
