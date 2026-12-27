import { StrictMode, lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";

import ScrollToTop from "./assets/components/ScrollToTop";
import PageLoader from "./assets/components/PageLoader";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import PortfolioPreloader from "./components/PortfolioPreloader";
import PublicHeader from "./components/PublicHeader";
import { getAdminTheme } from "./lib/admin-theme";
import { subscribeToInitialPageReady } from "./lib/portfolio-preloader-lifecycle";

// The registration reports a waiting worker below. Activation uses an explicit
// message understood by this worker so older clients cannot trigger a reload loop.
let notifyUpdateAvailable: (() => void) | undefined;
let hasWaitingUpdate = false;
registerSW({ immediate: true, onNeedRefresh: () => {
  hasWaitingUpdate = true;
  notifyUpdateAvailable?.();
} });
// Clear the legacy offline navigation cache, which could surface stale HTML.
if ("caches" in window) void window.caches.delete("document-cache-v1");
document.documentElement.dataset.portfolioBuild = __PORTFOLIO_BUILD_ID__;
console.info(`[portfolio] build ${__PORTFOLIO_BUILD_ID__}`);

const chunkRecoveryKey = `portfolio:chunk-recovery:${__PORTFOLIO_BUILD_ID__}`;
window.addEventListener("vite:preloadError", (event) => {
  try {
    if (sessionStorage.getItem(chunkRecoveryKey)) return;
    sessionStorage.setItem(chunkRecoveryKey, "attempted");
    event.preventDefault();
    console.warn(`[portfolio] Recovering once from a failed lazy chunk on build ${__PORTFOLIO_BUILD_ID__}.`);
    window.location.reload();
  } catch (storageError) {
    console.error("[portfolio] Chunk recovery could not access session storage", storageError);
  }
});
if (window.location.pathname.startsWith("/admin")) {
  document.documentElement.dataset.adminTheme = getAdminTheme();
}

const AppRouter = lazy(() => import("./routes/AppRouter"));
const AdminRoutes = lazy(() => import("./routes/AdminRoutes"));
const CursorFollower = lazy(() => import("./components/ui/cursor-follower"));

const Root = () => {
  const location = useLocation();
  const pageStartedAt = useRef(Date.now());
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const [cursorCapable, setCursorCapable] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateApplying, setUpdateApplying] = useState(false);
  const completePreloader = useCallback(() => setPreloaderComplete(true), []);
  const isAdminRoute =
    location.pathname.startsWith("/admin") || location.pathname.startsWith("/login");
  useEffect(() => {
    notifyUpdateAvailable = () => setUpdateAvailable(true);
    if (hasWaitingUpdate) setUpdateAvailable(true);
    const reportError = (event: ErrorEvent) => console.error("[portfolio] Unhandled browser error", {
      buildId: __PORTFOLIO_BUILD_ID__, message: event.message, source: event.filename, line: event.lineno,
    });
    const reportRejection = (event: PromiseRejectionEvent) => console.error("[portfolio] Unhandled promise rejection", {
      buildId: __PORTFOLIO_BUILD_ID__, reason: event.reason instanceof Error ? event.reason.message : String(event.reason),
    });
    window.addEventListener("error", reportError);
    window.addEventListener("unhandledrejection", reportRejection);
    return () => {
      notifyUpdateAvailable = undefined;
      window.removeEventListener("error", reportError);
      window.removeEventListener("unhandledrejection", reportRejection);
    };
  }, []);

  const activateUpdate = useCallback(async () => {
    if (!("serviceWorker" in navigator)) return;
    setUpdateApplying(true);
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration?.waiting) {
        setUpdateApplying(false);
        setUpdateAvailable(false);
        return;
      }
      let reloaded = false;
      const reloadAfterActivation = () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
      };
      navigator.serviceWorker.addEventListener("controllerchange", reloadAfterActivation, { once: true });
      registration.waiting.postMessage({ type: "PORTFOLIO_ACTIVATE_UPDATE" });
      window.setTimeout(() => {
        if (!reloaded) {
          navigator.serviceWorker.removeEventListener("controllerchange", reloadAfterActivation);
          setUpdateApplying(false);
        }
      }, 15000);
    } catch (error) {
      console.error("[portfolio] Could not activate the waiting service worker", error);
      setUpdateApplying(false);
    }
  }, []);
  useEffect(() => {
    if (!updateAvailable || Date.now() - pageStartedAt.current > 15000) return;
    const activationKey = `portfolio:sw-activation:${__PORTFOLIO_BUILD_ID__}`;
    try {
      if (sessionStorage.getItem(activationKey)) return;
      sessionStorage.setItem(activationKey, "attempted");
      // Apply an update discovered during a fresh visit automatically once.
      // Updates found in a longer-running tab remain user initiated.
      void activateUpdate();
    } catch (error) {
      console.warn("[portfolio] Automatic update activation is unavailable", error);
    }
  }, [activateUpdate, updateAvailable]);
  useEffect(() => {
    if (isAdminRoute) {
      setCursorCapable(false);
      return;
    }
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCursorCapable(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, [isAdminRoute]);
  useEffect(() => {
    if (isAdminRoute) {
      document.documentElement.classList.remove("dark", "light");
    }
    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    if (robots && isAdminRoute) robots.content = "noindex, nofollow";
    return () => {
      if (robots && previousRobots !== undefined) robots.content = previousRobots;
    };
  }, [isAdminRoute]);

  return (
    <>
      {!isAdminRoute && <PublicHeader />}
      {!isAdminRoute && cursorCapable && <RouteErrorBoundary fallback={null}><Suspense fallback={null}><CursorFollower /></Suspense></RouteErrorBoundary>}
      {!isAdminRoute && !preloaderComplete && <PortfolioPreloader onComplete={completePreloader} />}
      <RouteErrorBoundary resetKey={location.key}>
        <Suspense fallback={isAdminRoute ? <div className="admin-loading-card" role="status">Loading admin…</div> : <PageLoader />}>
          {isAdminRoute ? <AdminRoutes /> : <AppRouter />}
        </Suspense>
      </RouteErrorBoundary>
      {updateAvailable && !isAdminRoute && (
        <aside className="fixed bottom-4 right-4 z-[10001] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl border border-white/15 bg-[#10110f] px-4 py-3 text-sm text-[#f5f5f2] shadow-2xl" role="status">
          <span>{updateApplying ? "Applying site update…" : "A new version is ready."}</span>
          <button type="button" onClick={() => void activateUpdate()} disabled={updateApplying} className="shrink-0 rounded-md bg-[#c6ff3d] px-3 py-1.5 font-semibold text-[#10110f] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">
            {updateApplying ? "Updating" : "Update site"}
          </button>
        </aside>
      )}
      <SpeedInsights />
    </>
  );
};

export { Root };

const initialPrerenderedContent = document.querySelector<HTMLElement>("#root > [data-prerender-snapshot]");
if (initialPrerenderedContent) {
  const preservedHost = document.createElement("div");
  preservedHost.id = "prerender-content-preserved";
  preservedHost.style.cssText = "position:fixed;inset:0;z-index:10;overflow:auto;background:#0b0c0b";
  preservedHost.append(initialPrerenderedContent);
  document.body.append(preservedHost);
  let unsubscribe: () => void = () => {};
  unsubscribe = subscribeToInitialPageReady(() => {
    requestAnimationFrame(() => preservedHost.remove());
    unsubscribe();
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouteErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Root />
      </BrowserRouter>
    </RouteErrorBoundary>
  </StrictMode>,
);
