import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./PortfolioPreloader.css";

const MINIMUM_INTRO_MS = 720;
const REDUCED_MINIMUM_INTRO_MS = 180;
const MAXIMUM_WAIT_MS = 4000;
const EXIT_ANIMATION_MS = 640;
const REDUCED_EXIT_MS = 140;

let initialPageReady = false;
const readinessListeners = new Set<() => void>();

function notifyInitialPageReady() {
  if (initialPageReady) return;

  initialPageReady = true;
  readinessListeners.forEach((listener) => listener());
  readinessListeners.clear();
}

function subscribeToInitialPageReady(listener: () => void) {
  if (initialPageReady) {
    listener();
    return () => undefined;
  }

  readinessListeners.add(listener);
  return () => readinessListeners.delete(listener);
}

/** Signals once, after the first resolved public or admin route has committed. */
export function InitialPageReady({ children }: { children: ReactNode }) {
  useEffect(() => {
    notifyInitialPageReady();
  }, []);

  return children;
}

type PreloaderPhase = "waiting" | "exiting" | "done";

export default function PortfolioPreloader() {
  const host = document.getElementById("portfolio-preloader-root");
  const startedAt = useRef(Date.now());
  const restoreInteraction = useRef<() => void>(() => undefined);
  const [phase, setPhase] = useState<PreloaderPhase>("waiting");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (exitStarted) return;
      exitStarted = true;
      setPhase("exiting");
      exitTimer = setTimeout(
        () => setPhase("done"),
        mediaQuery.matches ? REDUCED_EXIT_MS : EXIT_ANIMATION_MS,
      );
    };

    const markReady = () => {
      if (ready) return;
      ready = true;

      const minimumDuration = mediaQuery.matches
        ? REDUCED_MINIMUM_INTRO_MS
        : MINIMUM_INTRO_MS;
      const remaining = Math.max(0, minimumDuration - (Date.now() - startedAt.current));
      if (remaining === 0) {
        finish();
      } else {
        minimumTimer = setTimeout(finish, remaining);
      }
    };

    const unsubscribe = subscribeToInitialPageReady(markReady);
    const maximumWaitTimer = setTimeout(markReady, MAXIMUM_WAIT_MS);

    return () => {
      unsubscribe();
      clearTimeout(minimumTimer);
      clearTimeout(maximumWaitTimer);
      clearTimeout(exitTimer);
      restoreInteraction.current();
    };
  }, []);

  useEffect(() => {
    if (phase === "done") restoreInteraction.current();
  }, [phase]);

  if (!host || phase === "done") return null;

  return createPortal(
    <div
      aria-label="Loading portfolio"
      aria-live="polite"
      className={`portfolio-preloader${phase === "exiting" ? " is-exiting" : ""}`}
      role="status"
    >
      <div className="portfolio-preloader__content">
        <p className="portfolio-preloader__eyebrow">SHOPIFY &amp; WEB DEVELOPER</p>
        <h1 className="portfolio-preloader__name">
          <span>DEEPAK</span>
          <span>SHARMA</span>
        </h1>
        <div className="portfolio-preloader__track" aria-hidden="true">
          <span className="portfolio-preloader__indicator" />
        </div>
        <p className="portfolio-preloader__status">A portfolio in progress</p>
      </div>
    </div>,
    host,
  );
}
