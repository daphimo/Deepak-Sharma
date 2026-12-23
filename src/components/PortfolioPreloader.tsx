import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type TransitionEvent } from "react";
import { createPortal } from "react-dom";
import { PRELOADER_CONFIG } from "@/config/preloader.config";
import { logHomepageStartupDiagnostic, markInitialPageReady, notifyPortfolioPreloaderComplete, subscribeToInitialPageReady } from "@/lib/portfolio-preloader-lifecycle";

/** Signals once, after the first resolved public or admin route has committed. */
export function InitialPageReady({ children }: { children: ReactNode }) {
  useEffect(() => {
    markInitialPageReady();
  }, []);

  return children;
}

type PreloaderPhase = "waiting" | "exiting" | "done";

export default function PortfolioPreloader({ onComplete }: { onComplete?: () => void }) {
  const host = document.getElementById("portfolio-preloader-root");
  const startedAt = useRef(Date.now());
  const [phase, setPhase] = useState<PreloaderPhase>("waiting");

  useEffect(() => {
    const appRoot = document.getElementById("root");
    if (!appRoot) return;
    appRoot.inert = true;
    return () => { appRoot.inert = false; };
  }, []);

  useEffect(() => {
    logHomepageStartupDiagnostic("preloader mounted");
    let ready = false;
    let exitStarted = false;
    let minimumTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (exitStarted) return;
      exitStarted = true;
      logHomepageStartupDiagnostic("preloader exit started");
      setPhase("exiting");
    };

    const markReady = () => {
      if (ready) return;
      ready = true;

      const remaining = Math.max(
        0,
        PRELOADER_CONFIG.minimumDisplayDuration - (Date.now() - startedAt.current),
      );
      if (remaining === 0) {
        finish();
      } else {
        minimumTimer = setTimeout(finish, remaining);
      }
    };

    const unsubscribe = subscribeToInitialPageReady(markReady);
    const minimumDurationTimer = setTimeout(
      () => logHomepageStartupDiagnostic("preloader minimum duration elapsed"),
      PRELOADER_CONFIG.minimumDisplayDuration,
    );
    // This is a failure fallback (for example, WebGL unavailable), not a
    // competing completion timer. Normal completion still waits for readiness.
    const maximumWaitTimer = setTimeout(() => {
      logHomepageStartupDiagnostic("preloader readiness safety timeout");
      markReady();
    }, PRELOADER_CONFIG.maximumReadinessWaitDuration);

    return () => {
      unsubscribe();
      clearTimeout(minimumTimer);
      clearTimeout(minimumDurationTimer);
      if (maximumWaitTimer) clearTimeout(maximumWaitTimer);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      logHomepageStartupDiagnostic("preloader removed");
      notifyPortfolioPreloaderComplete();
      onComplete?.();
    }
  }, [onComplete, phase]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion
      ? PRELOADER_CONFIG.reducedMotionExitDuration
      : PRELOADER_CONFIG.exitDuration;
    // A transition event normally completes the exit. Keep a duration-based
    // fallback in case the browser skips transitionend (for example, after a
    // rapid visibility change or when transitions are disabled by the OS).
    const fallback = window.setTimeout(() => {
      const appRoot = document.getElementById("root");
      if (appRoot) appRoot.inert = false;
      setPhase("done");
    }, duration + 100);
    return () => window.clearTimeout(fallback);
  }, [phase]);

  const handleExitTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (
      phase === "exiting" &&
      event.target === event.currentTarget &&
      (event.propertyName === "transform" || event.propertyName === "translate")
    ) {
      const appRoot = document.getElementById("root");
      if (appRoot) appRoot.inert = false;
      setPhase("done");
    }
  };

  const timingStyles = {
    "--preloader-exit-duration": `${PRELOADER_CONFIG.exitDuration}ms`,
    "--preloader-reduced-exit-duration": `${PRELOADER_CONFIG.reducedMotionExitDuration}ms`,
  } as CSSProperties;

  if (!host || phase === "done") return null;

  return createPortal(
    <div
      aria-label="Loading portfolio"
      aria-live="polite"
      className={`portfolio-preloader fixed inset-0 z-[10000] grid place-items-center overflow-hidden bg-[#090a08] text-[#f5f5f2] opacity-100 translate-y-0 [will-change:transform] transition-transform duration-[var(--preloader-exit-duration)] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:duration-[var(--preloader-reduced-exit-duration)]${phase === "exiting" ? " is-exiting -translate-y-full" : ""}`}
      role="status"
      style={timingStyles}
      onTransitionEnd={handleExitTransitionEnd}
    >
      <div className="grid w-[min(88vw,820px)] justify-items-center p-6 max-[520px]:w-[calc(100%_-_48px)]">
        <h1 className="mb-[clamp(26px,4vh,42px)] grid justify-items-center gap-[0.08em] text-center font-['Inter_Tight',sans-serif] text-[clamp(42px,8.5vw,104px)] font-bold leading-[0.98] tracking-[-0.055em] max-[520px]:text-[clamp(42px,11vw,66px)]">
          <span className="block">Fantastic</span>
          <span className="block text-[#c6ff3d] text-[0.54em] leading-[1.15] tracking-[-0.025em]">Fullstack Developer</span>
        </h1>
        <div className="relative h-[2px] w-[min(100%,310px)] overflow-hidden bg-[rgb(255_255_255_/_18%)]" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 w-[34%] bg-[#c6ff3d] animate-[portfolio-preloader-progress_1.6s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:animate-none motion-reduce:translate-x-[195%]" />
        </div>
      </div>
    </div>,
    host,
  );
}
