import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function ScrollProgress() {
  const { pathname, search } = useLocation();
  const fillRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const percentageRef = useRef(0);
  const [percentage, setPercentage] = useState(0);

  const updateProgress = useCallback(() => {
    frameRef.current = null;

    const root = document.documentElement;
    const scrollTop = window.scrollY || root.scrollTop;
    const scrollRange = Math.max(0, root.scrollHeight - window.innerHeight);
    const progress = scrollRange > 0 ? clamp(scrollTop / scrollRange) : 0;
    const nextPercentage = Math.round(progress * 100);

    if (fillRef.current) {
      fillRef.current.style.transform = `scaleY(${progress})`;
    }

    if (nextPercentage !== percentageRef.current) {
      percentageRef.current = nextPercentage;
      setPercentage(nextPercentage);
    }
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(updateProgress);
    }
  }, [updateProgress]);

  useEffect(() => {
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);
    if (document.body) resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [scheduleUpdate]);

  useEffect(() => {
    percentageRef.current = -1;
    scheduleUpdate();
  }, [pathname, search, scheduleUpdate]);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <div
      className="scroll-progress-theme pointer-events-none fixed inset-y-0 right-0 z-[45] h-dvh w-0 text-[var(--foreground)] transition-colors duration-300"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
    >
      <div className="pointer-events-none absolute right-0.5 top-0 h-full w-0.5 overflow-hidden bg-[var(--scroll-track)] transition-colors duration-300 max-md:right-px max-md:w-px" aria-hidden="true">
        <div ref={fillRef} className="h-full w-full origin-top scale-y-0 bg-[linear-gradient(to_bottom,rgba(var(--scroll-accent),0.45),rgba(var(--scroll-accent),1)_55%,color-mix(in_srgb,rgb(var(--scroll-accent))_68%,white))] shadow-[0_0_8px_rgba(var(--scroll-accent),0.72)] [will-change:transform]" />
      </div>
      <button
        type="button"
        className="group pointer-events-auto absolute right-3 top-1/2 min-h-[3.8rem] w-[1.8rem] -translate-y-1/2 overflow-hidden rounded-[var(--radius)] border border-[var(--scroll-border)] bg-[var(--scroll-surface)] px-[.3rem] py-[.48rem] text-[var(--foreground)] shadow-[0_5px_20px_var(--scroll-shadow)] backdrop-blur-[12px] backdrop-saturate-[140%] transition-[color,background-color,border-color,box-shadow,transform] duration-300 hover:border-[rgba(var(--scroll-accent),0.48)] hover:text-[rgb(var(--scroll-accent))] hover:shadow-[0_5px_24px_rgba(var(--scroll-accent),0.34)] focus-visible:border-[rgba(var(--scroll-accent),0.48)] focus-visible:text-[rgb(var(--scroll-accent))] focus-visible:shadow-[0_5px_24px_rgba(var(--scroll-accent),0.34)] active:scale-[0.96] motion-reduce:transition-none max-md:right-2 max-md:min-h-[3.3rem] max-md:w-[1.55rem] max-md:px-[.22rem] max-md:py-[.38rem]"
        onClick={scrollToTop}
        aria-label={`Back to top. Page is ${percentage}% scrolled.`}
        title="Back to top"
      >
        <span className="absolute inset-0 grid place-items-center text-[.7rem] font-bold leading-none tracking-[.04em] [font-variant-numeric:tabular-nums] [text-align:center] [writing-mode:vertical-rl] [transform:rotate(180deg)] transition-[opacity,transform] duration-[220ms] group-hover:translate-y-[7px] group-hover:opacity-0 group-hover:[transform:rotate(180deg)_translateY(7px)] group-focus-visible:translate-y-[7px] group-focus-visible:opacity-0 group-focus-visible:[transform:rotate(180deg)_translateY(7px)] motion-reduce:transition-none max-md:text-[.625rem]" aria-hidden="true">
          {percentage}%
        </span>
        <svg
          className="absolute inset-0 m-auto translate-y-[7px] opacity-0 transition-[opacity,transform] duration-[220ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 15L12 9L18 15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
