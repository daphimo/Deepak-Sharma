import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { featuredCertificates } from "@/data/certificates";

export default function FeaturedCertificateStack({ isActive, shuffleEntrance = false, onShuffleComplete }: { isActive: boolean; shuffleEntrance?: boolean; onShuffleComplete?: () => void }) {
  const [frontIndex, setFrontIndex] = useState(0);
  const [frontingDepth, setFrontingDepth] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const ordered = featuredCertificates.map((_, offset) => featuredCertificates[(frontIndex + offset) % featuredCertificates.length]);
  const cycle = (direction: number) => setFrontIndex((current) => (current + direction + featuredCertificates.length) % featuredCertificates.length);

  useEffect(() => {
    if (!shuffleEntrance || reduceMotion) {
      setFrontingDepth(null);
      return;
    }
    setFrontingDepth(null);
    const timers = [
      window.setTimeout(() => setFrontingDepth(0), 500),
      window.setTimeout(() => setFrontingDepth(1), 700),
      window.setTimeout(() => setFrontingDepth(2), 820),
      window.setTimeout(() => setFrontingDepth(null), 1020),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduceMotion, shuffleEntrance]);

  return (
    <div className="relative flex min-h-0 w-full flex-col items-center justify-center gap-3 sm:gap-4" aria-label="Featured Microsoft Learn achievements">
      <div className="relative isolate h-[clamp(190px,43vh,440px)] w-full max-w-[min(100%,680px)] [perspective:1100px] sm:h-[clamp(280px,53vh,480px)]">
        {ordered.map((certificate, depth) => {
          const transform = depth === 0
            ? "translate3d(0,0,0) rotateY(-3deg) rotateZ(-1deg)"
            : depth === 1
              ? "translate3d(24px,-18px,-55px) rotateY(-3deg) rotateZ(2deg)"
              : "translate3d(-22px,-34px,-100px) rotateY(-3deg) rotateZ(-3deg)";
          const shuffle = depth === 0
            ? [transform, "translate3d(-18px,10px,24px) rotateY(2deg) rotateZ(4deg)", "translate3d(-8px,14px,90px) rotateY(-1deg) rotateZ(-4deg)", "translate3d(4px,2px,28px) rotateY(1deg) rotateZ(2deg)", transform]
            : depth === 1
              ? [transform, "translate3d(54px,-28px,-24px) rotateY(-2deg) rotateZ(7deg)", "translate3d(8px,12px,100px) rotateY(1deg) rotateZ(-5deg)", "translate3d(36px,-8px,-16px) rotateY(-3deg) rotateZ(1deg)", transform]
              : [transform, "translate3d(-54px,-42px,-38px) rotateY(2deg) rotateZ(-7deg)", "translate3d(-8px,14px,105px) rotateY(-1deg) rotateZ(5deg)", "translate3d(-36px,-20px,-24px) rotateY(2deg) rotateZ(-2deg)", transform];
          const isShuffling = shuffleEntrance && !reduceMotion;
          const zIndex = frontingDepth === depth ? 5 : 3 - depth;
          return (
            <motion.article
              key={depth}
              aria-hidden={depth !== 0}
              className="absolute left-1/2 top-1/2 aspect-[841.9/595] w-[min(84%,560px,57vh)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[3px] border border-white/15 bg-[#f1efe8] shadow-[0_28px_70px_#0009,0_5px_18px_#0006] sm:w-[min(84%,560px,70vh)]"
              animate={{ transform: isShuffling ? shuffle : transform }}
              transition={isShuffling
                ? { duration: 1.5, delay: depth * 0.12, ease: [0.22, 1, 0.36, 1], times: [0, 0.18, 0.42, 0.68, 1] }
                : { duration: 0 }}
              onAnimationComplete={() => {
                if (depth === 2 && shuffleEntrance) onShuffleComplete?.();
              }}
              style={{
                zIndex,
                opacity: isActive ? 1 : 0.94,
              }}
            >
              <img src={certificate.previewUrl} alt={depth === 0 ? `${certificate.title}, Microsoft Learn achievement for Deepak Sharma` : ""} className="h-full w-full object-contain" fetchPriority={depth === 0 ? "high" : "low"} />
              {depth === 0 && <span className="absolute bottom-2 right-2 rounded-sm bg-[#10110f]/85 px-2 py-1 text-[8px] font-medium uppercase tracking-[.12em] text-[#f1efe8] sm:bottom-3 sm:right-3 sm:text-[9px]">Microsoft Learn</span>}
            </motion.article>
          );
        })}
      </div>
      <div className="flex w-full max-w-[560px] items-center justify-between gap-3 px-3 sm:px-0">
        <p className="min-w-0 truncate text-[10px] tracking-[.06em] text-[#a6a7a0] sm:text-xs" aria-live="polite">
          <span className="mr-2 font-mono text-[#c6ff3d]">0{frontIndex + 1}</span>{featuredCertificates[frontIndex]?.title}
        </p>
        <div className="relative z-20 flex shrink-0 items-center gap-2 max-[1023px]:absolute max-[1023px]:right-0 max-[1023px]:bottom-14 max-[1023px]:rounded-sm max-[1023px]:border max-[1023px]:border-white/15 max-[1023px]:bg-[#171815]/90 max-[1023px]:p-1 max-[1023px]:shadow-[0_8px_24px_#0008]">
          <button type="button" onClick={() => cycle(-1)} aria-label="Show previous featured certificate" className="grid size-9 place-items-center rounded-sm border border-white/20 text-[#f1efe8] transition-colors hover:border-[#c6ff3d]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] motion-reduce:transition-none">
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => cycle(1)} aria-label="Show next featured certificate" className="grid size-9 place-items-center rounded-sm border border-white/20 text-[#f1efe8] transition-colors hover:border-[#c6ff3d]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] motion-reduce:transition-none">
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <a href={featuredCertificates[frontIndex]?.verificationUrl} target="_blank" rel="noreferrer" aria-label={`Open ${featuredCertificates[frontIndex]?.title} on Microsoft Learn`} className="ml-1 grid size-9 place-items-center rounded-sm border border-[#c6ff3d]/40 text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
