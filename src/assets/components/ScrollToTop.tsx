import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORAGE_KEY = "deepak-portfolio:scroll-positions:v1";
const SAVE_INTERVAL_MS = 150;
const RESTORE_TIMEOUT_MS = 2500;

type ScrollPositions = Record<string, number>;

function readPositions(): ScrollPositions {
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    if (!value) return {};
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object" ? (parsed as ScrollPositions) : {};
  } catch {
    return {};
  }
}

function routeKey(pathname: string, search: string) {
  return `${pathname}${search}`;
}

export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positionsRef = useRef<ScrollPositions>({});
  const currentKeyRef = useRef(routeKey(location.pathname, location.search));
  const restoreTokenRef = useRef(0);

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    positionsRef.current = readPositions();

    let saveTimer = 0;
    const persist = () => {
      positionsRef.current[currentKeyRef.current] = window.scrollY;
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positionsRef.current));
      } catch {
        // Session storage can be unavailable in private or restricted contexts.
      }
    };
    const onScroll = () => {
      if (saveTimer) return;
      saveTimer = window.setTimeout(() => {
        saveTimer = 0;
        persist();
      }, SAVE_INTERVAL_MS);
    };
    const onPageHide = () => persist();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onPageHide);

    return () => {
      persist();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
      if (saveTimer) window.clearTimeout(saveTimer);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const token = ++restoreTokenRef.current;
    const previousKey = currentKeyRef.current;
    if (previousKey !== routeKey(location.pathname, location.search)) {
      positionsRef.current[previousKey] = window.scrollY;
    }
    const key = routeKey(location.pathname, location.search);
    currentKeyRef.current = key;

    let cancelled = false;
    let timeoutId = 0;
    let stableFrames = 0;
    let lastHeight = -1;
    const startTime = performance.now();
    const targetHash = location.hash;
    const savedPosition = positionsRef.current[key];
    const shouldRestore = navigationType === "POP" || Boolean(targetHash) || typeof savedPosition === "number";
    const target = targetHash
      ? null
      : navigationType === "POP" && typeof savedPosition === "number"
        ? savedPosition
        : typeof savedPosition === "number"
          ? savedPosition
          : 0;

    const restore = () => {
      if (cancelled || token !== restoreTokenRef.current) return;
      if (targetHash) {
        const element = document.getElementById(decodeURIComponent(targetHash.slice(1)));
        if (element) {
          element.scrollIntoView({ block: "start", behavior: "instant" });
          return;
        }
        if (performance.now() - startTime < RESTORE_TIMEOUT_MS) {
          timeoutId = window.setTimeout(restore, 50);
        }
        return;
      }

      if (shouldRestore && target !== null) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.min(target, maxScroll), left: 0, behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };

    if (!shouldRestore) {
      restore();
      return () => {
        cancelled = true;
      };
    }

    const waitForLayout = () => {
      if (cancelled || token !== restoreTokenRef.current) return;
      const height = document.documentElement.scrollHeight;
      stableFrames = height === lastHeight ? stableFrames + 1 : 0;
      lastHeight = height;
      const timedOut = performance.now() - startTime >= RESTORE_TIMEOUT_MS;
      if (stableFrames >= 2 || timedOut) {
        restore();
        return;
      }
      timeoutId = window.setTimeout(waitForLayout, 80);
    };
    timeoutId = window.setTimeout(waitForLayout, 0);

    // Correct late font/image/content shifts briefly after the initial restore.
    const correctionEndsAt = startTime + RESTORE_TIMEOUT_MS;
    const correctAfterShift = () => {
      if (cancelled || token !== restoreTokenRef.current || performance.now() > correctionEndsAt) return;
      if (targetHash) restore();
      else if (target !== null) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (Math.abs(window.scrollY - Math.min(target, maxScroll)) > 2) restore();
      }
    };
    const observer = new ResizeObserver(correctAfterShift);
    observer.observe(document.documentElement);
    const onLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) correctAfterShift();
    };
    window.addEventListener("load", onLoad, true);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener("load", onLoad, true);
    };
  }, [location.pathname, location.search, location.hash, location.key, navigationType]);

  return null;
}
