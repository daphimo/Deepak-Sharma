import { useLayoutEffect, useRef } from "react";
import { useSyncExternalStore } from "react";
import { getActiveLenis, subscribeToActiveLenis } from "@/lib/lenis-registry";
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
  const lenis = useSyncExternalStore(subscribeToActiveLenis, getActiveLenis, () => null);
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const positionsRef = useRef<ScrollPositions>({});
  const currentKeyRef = useRef(routeKey(location.pathname, location.search));
  const previousLocationRef = useRef({ pathname: location.pathname, search: location.search, hash: location.hash });
  const initializedRef = useRef(false);
  const restoreTokenRef = useRef(0);
  const currentScroll = () => lenisRef.current?.actualScroll ?? window.scrollY;

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    positionsRef.current = readPositions();

    let saveTimer = 0;
    const persist = () => {
      positionsRef.current[currentKeyRef.current] = currentScroll();
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positionsRef.current));
      } catch {
        // Session storage can be unavailable in private or restricted contexts.
      }
    };
    const onScroll = () => {
      positionsRef.current[currentKeyRef.current] = currentScroll();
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
      if (saveTimer) window.clearTimeout(saveTimer);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const token = ++restoreTokenRef.current;
    const previousKey = currentKeyRef.current;
    const nextKey = routeKey(location.pathname, location.search);
    const previousLocation = previousLocationRef.current;
    const isInitialLocation = !initializedRef.current;
    const pathnameChanged = previousLocation.pathname !== location.pathname;
    const hashChanged = previousLocation.hash !== location.hash;

    if (previousKey !== nextKey) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positionsRef.current));
      } catch {
        // Session storage can be unavailable in private or restricted contexts.
      }
    }
    currentKeyRef.current = nextKey;
    previousLocationRef.current = { pathname: location.pathname, search: location.search, hash: location.hash };
    initializedRef.current = true;

    let cancelled = false;
    let timeoutId = 0;
    let stableFrames = 0;
    let lastHeight = -1;
    let userScrollIntent = false;
    const startTime = performance.now();
    const targetHash = location.hash;
    const savedPosition = positionsRef.current[nextKey];
    const isHistoryNavigation = navigationType === "POP";
    const shouldAnchor = Boolean(targetHash) && (isInitialLocation || pathnameChanged || hashChanged || isHistoryNavigation);
    const shouldRestore = isInitialLocation || isHistoryNavigation;
    const shouldReset = pathnameChanged && !isHistoryNavigation && !shouldAnchor;
    const shouldMove = shouldAnchor || shouldRestore || shouldReset;
    const target = shouldAnchor ? null : isHistoryNavigation || isInitialLocation ? savedPosition ?? 0 : 0;

    const moveToPosition = (position: number) => {
      if (lenis) {
        lenis.reset();
        lenis.resize();
        lenis.scrollTo(position, { force: true, immediate: true });
      }
      else window.scrollTo({ top: position, left: 0, behavior: "instant" });
    };
    const moveToHash = (element: HTMLElement) => {
      if (lenis) {
        lenis.reset();
        lenis.resize();
        lenis.scrollTo(element, { force: true, immediate: true });
      }
      else element.scrollIntoView({ block: "start", behavior: "instant" });
    };

    const restore = () => {
      if (cancelled || token !== restoreTokenRef.current) return;
      if (targetHash) {
        const element = document.getElementById(decodeURIComponent(targetHash.slice(1)));
        if (element) {
          moveToHash(element);
          return;
        }
        if (performance.now() - startTime < RESTORE_TIMEOUT_MS) {
          timeoutId = window.setTimeout(restore, 50);
        }
        return;
      }

      if (target !== null) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        moveToPosition(Math.min(target, maxScroll));
      }
    };

    if (!shouldMove) {
      return () => {
        cancelled = true;
      };
    }
    if (shouldReset) {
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
      const maxScroll = Math.max(0, height - window.innerHeight);
      const targetIsAvailable = target === null || target <= maxScroll;
      if ((stableFrames >= 2 && targetIsAvailable) || timedOut) {
        restore();
        return;
      }
      timeoutId = window.setTimeout(waitForLayout, 80);
    };
    timeoutId = window.setTimeout(waitForLayout, 0);

    // Correct late font/image/content shifts briefly after the initial restore.
    const correctionEndsAt = startTime + RESTORE_TIMEOUT_MS;
    const correctAfterShift = () => {
      if (cancelled || userScrollIntent || token !== restoreTokenRef.current || performance.now() > correctionEndsAt) return;
      if (targetHash) restore();
      else if (target !== null) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (Math.abs(currentScroll() - Math.min(target, maxScroll)) > 2) restore();
      }
    };
    const noteUserScrollIntent = (event: Event) => {
      if (event.type === "keydown") {
        const key = (event as KeyboardEvent).key;
        if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(key)) return;
      }
      userScrollIntent = true;
    };
    const observer = new ResizeObserver(correctAfterShift);
    observer.observe(document.documentElement);
    if (document.body) observer.observe(document.body);
    const onLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) correctAfterShift();
    };
    window.addEventListener("load", onLoad, true);
    window.addEventListener("wheel", noteUserScrollIntent, { passive: true });
    window.addEventListener("touchstart", noteUserScrollIntent, { passive: true });
    window.addEventListener("keydown", noteUserScrollIntent);
    void document.fonts?.ready.then(() => {
      if (cancelled || userScrollIntent || token !== restoreTokenRef.current) return;
      if (targetHash) restore();
      else if (target !== null) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (Math.abs(currentScroll() - Math.min(target, maxScroll)) > 2) restore();
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener("load", onLoad, true);
      window.removeEventListener("wheel", noteUserScrollIntent);
      window.removeEventListener("touchstart", noteUserScrollIntent);
      window.removeEventListener("keydown", noteUserScrollIntent);
    };
  }, [location.pathname, location.search, location.hash, location.key, navigationType, lenis]);

  return null;
}
