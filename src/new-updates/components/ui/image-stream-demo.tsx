import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { ImageStreamHero } from "@new/components/ui/image-stream-hero";

const images = [
  { src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=700&q=80", alt: "Interface design workspace" },
  { src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=700&q=80", alt: "Creative website layout" },
  { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80", alt: "Contemporary studio interior" },
  { src: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=700&q=80", alt: "Design sketches and tools" },
  { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80", alt: "Laptop displaying product work" },
  { src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=700&q=80", alt: "Creative materials on a desk" },
  { src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80", alt: "Product design planning session" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80", alt: "Team workshop around a wall" },
  { src: "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=700&q=80", alt: "Minimal digital workspace" },
];

export default function ImageStreamDemo() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative h-full w-full bg-[#0b0c0b] text-[#f1efe8] [&>div]:!m-0 [&>div]:!h-full [&>div]:!min-h-full [&>div]:!w-full [&>div]:!max-w-none [&>div]:!rounded-none [&>div]:!border-0" aria-labelledby="image-stream-title">
      <ImageStreamHero images={images} paused={paused} speed={20}>
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-5 sm:p-[4.5rem_4vw]">
          <div>
            <p className="mb-6 text-[11px] uppercase tracking-[.16em] text-[#a6a7a0] md:mb-12">Selected work</p>
            <h2 id="image-stream-title" className="m-0 max-w-[850px] text-[clamp(3.2rem,15vw,5rem)] font-medium leading-[.84] tracking-[-.07em] md:text-[clamp(3.5rem,7vw,8rem)]">Your next idea, front and centre.</h2>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
            <p className="mb-0 max-w-[480px] text-sm leading-relaxed text-[#a6a7a0] sm:text-base">Storefronts, systems, and interactions designed to move products—and people—forward.</p>
            <div className="pointer-events-auto flex">
              <button className="inline-flex min-h-12 items-center gap-3 border border-[#f1efe8] bg-[#0b0c0b] px-5 text-[11px] uppercase tracking-[.08em] transition-colors hover:bg-[#c6ff3d] hover:text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff654d]" type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}>
                {paused ? <Play aria-hidden="true" className="!size-4" /> : <Pause aria-hidden="true" className="!size-4" />}
                {paused ? "Resume motion" : "Pause motion"}
              </button>
            </div>
          </div>
        </div>
      </ImageStreamHero>
    </section>
  );
}
