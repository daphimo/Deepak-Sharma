import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  Code2,
  Gauge,
  PanelsTopLeft,
  Pause,
  Play,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";
import ImpactParticleField from "@/components/effects/ImpactParticleField";

const impacts = [
  {
    id: "conversion",
    label: "Conversion",
    eyebrow: "Conversion-focused design",
    lead: "Turn visits into",
    highlight: "momentum.",
    description: "Every interaction has a job. I shape clear journeys, remove friction, and make the next step feel effortless.",
    image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=900&q=85",
    Icon: MousePointerClick,
  },
  {
    id: "performance",
    label: "Performance",
    eyebrow: "Performance & optimization",
    lead: "Make every second",
    highlight: "count.",
    description: "Fast, focused experiences keep people in flow. I turn performance into a foundation, not a last-minute fix.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
    Icon: Gauge,
  },
  {
    id: "experience",
    label: "Experience",
    eyebrow: "Digital experience design",
    lead: "Make complex feel",
    highlight: "simple.",
    description: "Thoughtful interfaces guide people without getting in their way, across every screen and every step.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&q=85",
    Icon: PanelsTopLeft,
  },
  {
    id: "growth",
    label: "Growth",
    eyebrow: "Scalable digital growth",
    lead: "Build for",
    highlight: "what comes next.",
    description: "Flexible systems and purposeful decisions give ambitious brands room to evolve without starting over.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
    Icon: TrendingUp,
  },
  {
    id: "engineering",
    label: "Engineering",
    eyebrow: "Frontend & engineering",
    lead: "Turn bold ideas into",
    highlight: "reality.",
    description: "From custom storefronts to headless builds, I connect design and technology into dependable digital products.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900&q=85",
    Icon: Code2,
  },
] as const;

const formatIndex = (index: number) => String(index + 1).padStart(2, "0");
const AUTOPLAY_DURATION = 5000;

type ImpactSectionProps = {
  isActive?: boolean;
};

export default function ImpactSection({ isActive = true }: ImpactSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);
  const [preview, setPreview] = useState<{ x: number; y: number } | null>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const reduceMotion = useReducedMotion();
  const activeImpact = impacts[activeIndex];
  const startedAt = useRef(0);
  const remainingRef = useRef(AUTOPLAY_DURATION);
  const resetPendingRef = useRef(false);
  const progress = useMotionValue(0);

  const resetTimer = () => {
    resetPendingRef.current = !paused && isActive && !reduceMotion;
    remainingRef.current = AUTOPLAY_DURATION;
    progress.set(0);
  };

  useEffect(() => {
    if (paused || !isActive || reduceMotion) return;

    startedAt.current = performance.now();
    const deadline = startedAt.current + remainingRef.current;
    const timer = window.setTimeout(() => {
      resetPendingRef.current = true;
      remainingRef.current = AUTOPLAY_DURATION;
      progress.set(0);
      setActiveIndex((current) => (current + 1) % impacts.length);
    }, remainingRef.current);
    const progressAnimation = animate(progress, 1, {
      duration: remainingRef.current / 1000,
      ease: "linear",
    });

    return () => {
      window.clearTimeout(timer);
      progressAnimation.stop();
      if (resetPendingRef.current) {
        resetPendingRef.current = false;
      } else if (!paused && isActive && !reduceMotion) {
        remainingRef.current = Math.max(0, deadline - performance.now());
      }
    };
  }, [paused, isActive, reduceMotion, activeIndex, progress]);

  useEffect(() => {
    const updateViewport = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const selectImpact = (index: number) => {
    if (index === activeIndex) return;
    resetTimer();
    setActiveIndex(index);
  };

  const moveTooltip = (event: React.PointerEvent<HTMLButtonElement>, text: string) => {
    if (event.pointerType === "touch") return;
    const x = Math.min(Math.max(12, event.clientX + 18), Math.max(12, viewport.width - 240));
    const y = Math.min(Math.max(12, event.clientY + 18), Math.max(12, viewport.height - 48));
    setTooltip({ text, x, y });
  };

  const movePreview = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const x = Math.min(Math.max(12, event.clientX + 24), Math.max(12, viewport.width - 272));
    const y = Math.min(Math.max(12, event.clientY + 24), Math.max(12, viewport.height - 190));
    setPreview({ x, y });
  };

  return (
    <section className="impact-section relative grid h-full min-h-0 w-full grid-rows-[auto_minmax(0,1fr)] overflow-visible bg-transparent px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] text-[#f1efe8] sm:px-[5.5vw] sm:pb-[max(30px,env(safe-area-inset-bottom))] sm:pt-[max(26px,env(safe-area-inset-top))]" aria-label="Impact I bring">
      <div className="absolute inset-0 z-0 overflow-visible">
        <ImpactParticleField activeIndex={activeIndex} enabled={isActive} />
      </div>

      <header className="impact-header relative z-20 mx-auto flex w-full max-w-[540px] flex-col items-center gap-2.5 sm:gap-3">
        <nav className="impact-navigation flex min-w-0 items-center justify-center gap-2 sm:gap-4" aria-label="Impact categories">
          {impacts.map(({ id, label, eyebrow, Icon }, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={id}
                type="button"
                className={`impact-nav-button relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 sm:size-12 ${selected ? "border-[#C6FF3D]/60 bg-[#C6FF3D]/[.08] text-[#C6FF3D]" : "border-transparent bg-transparent text-white/65 hover:border-white/20 hover:text-white"}`}
                onClick={() => selectImpact(index)}
                onPointerEnter={(event) => moveTooltip(event, eyebrow)}
                onPointerMove={(event) => tooltip?.text === eyebrow && moveTooltip(event, eyebrow)}
                onPointerLeave={() => setTooltip(null)}
                aria-label={label}
                aria-current={selected ? "true" : undefined}
              >
                <Icon aria-hidden="true" className="!size-[17px] sm:!size-[19px]" strokeWidth={2} />
              </button>
            );
          })}
        </nav>
        <div className="impact-timer flex w-full max-w-[410px] items-center gap-2.5">
          <div className="h-[2px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-label="Time until next category" aria-valuemin={0} aria-valuemax={100}>
            <motion.div className="h-full origin-left rounded-full bg-[#C6FF3D]" style={{ scaleX: reduceMotion ? 0 : progress }} />
          </div>
          <button
            type="button"
            className="grid size-6 shrink-0 place-items-center rounded-full text-[#C6FF3D] transition-colors hover:bg-[#C6FF3D]/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C6FF3D]"
            onClick={() => {
              if (!paused) {
                resetPendingRef.current = isActive && !reduceMotion;
                remainingRef.current = Math.max(0, remainingRef.current - Math.max(0, performance.now() - startedAt.current));
                setPaused(true);
              } else {
                setPaused(false);
              }
            }}
            aria-label={reduceMotion ? "Automatic category switching paused by reduced motion preference" : paused ? "Resume automatic category switching" : "Pause automatic category switching"}
            aria-pressed={paused || Boolean(reduceMotion)}
            disabled={Boolean(reduceMotion)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={paused ? "play" : "pause"} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.16 }}>
                {paused ? <Play aria-hidden="true" className="!size-3.5" fill="currentColor" /> : <Pause aria-hidden="true" className="!size-3.5" fill="currentColor" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      <div className="impact-main relative z-10 grid min-h-0 grid-cols-1 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <div className="impact-copy relative z-10 flex min-h-0 flex-col justify-center pb-5 sm:pb-0" onPointerEnter={(event) => movePreview(event)} onPointerMove={movePreview} onPointerLeave={() => setPreview(null)}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeImpact.id}
              className="max-w-[620px]"
              initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, filter: "blur(3px)" }}
              transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 0.75, 0.2, 1] }}
            >
              <p className="impact-category mb-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#a6a7a0] sm:mb-7 sm:text-[10px]">
                {formatIndex(activeIndex)} <span className="px-2 text-white/25" aria-hidden="true">/</span> {activeImpact.label}
              </p>
              <h1 className="m-0 max-w-[11ch] text-[clamp(2.65rem,7vw,6.4rem)] font-medium leading-[.92] tracking-[-.065em] sm:max-w-[10ch]">
                <span className="text-[#a6a7a0]">{activeImpact.lead}{" "}</span>
                <span className="impact-highlight text-white">{activeImpact.highlight}</span>
              </h1>
              <p className="mb-0 mt-5 max-w-[470px] text-[clamp(.9rem,1.35vw,1.1rem)] leading-[1.65] text-[#a6a7a0] sm:mt-7">
                {activeImpact.description}
              </p>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {tooltip && (
          <motion.div className="impact-cursor-tooltip" style={{ left: 0, top: 0 }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1, x: tooltip.x, y: tooltip.y }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: "spring", stiffness: 280, damping: 30 }} aria-hidden="true">
            {tooltip.text}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {preview && (
          <motion.div className="impact-image-preview" style={{ left: 0, top: 0 }} initial={{ opacity: 0, scale: 0.9, rotate: -16 }} animate={{ opacity: 1, scale: 1, rotate: 16, x: preview.x, y: preview.y }} exit={{ opacity: 0, scale: 0.94, rotate: 16 }} transition={{ type: "spring", stiffness: 200, damping: 24 }} aria-hidden="true">
            <img src={activeImpact.image} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
