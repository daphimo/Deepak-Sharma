import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type TransitionEvent } from "react";
import { createPortal } from "react-dom";
import { PRELOADER_CONFIG } from "@/config/preloader.config";
import { logHomepageStartupDiagnostic, markInitialPageReady, notifyPortfolioPreloaderComplete, subscribeToInitialPageReady } from "@/lib/portfolio-preloader-lifecycle";
import "./PortfolioPreloader.css";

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
  const restoreInteraction = useRef<() => void>(() => undefined);
  const [phase, setPhase] = useState<PreloaderPhase>("waiting");

  useEffect(() => {
    logHomepageStartupDiagnostic("preloader mounted");
    const appRoot = document.getElementById("root");
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousInert = appRoot?.inert ?? false;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (appRoot) appRoot.inert = true;
    restoreInteraction.current = () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      if (appRoot) appRoot.inert = previousInert;
    };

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
      restoreInteraction.current();
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      logHomepageStartupDiagnostic("preloader removed");
      restoreInteraction.current();
      notifyPortfolioPreloaderComplete();
      onComplete?.();
    }
  }, [onComplete, phase]);

  const handleExitTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (phase === "exiting" && event.target === event.currentTarget && event.propertyName === "transform") {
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
      className={`portfolio-preloader${phase === "exiting" ? " is-exiting" : ""}`}
      role="status"
      style={timingStyles}
      onTransitionEnd={handleExitTransitionEnd}
    >
      <div className="portfolio-preloader__content">
        <h1 className="portfolio-preloader__name">
          <span>Fantastic</span>
          <span>Fullstack Developer</span>
        </h1>
        <div className="portfolio-preloader__track" aria-hidden="true">
          <span className="portfolio-preloader__indicator" />
        </div>
      </div>
    </div>,
    host,
  );
}
