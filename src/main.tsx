import { StrictMode, lazy, Suspense, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";

import ScrollToTop from "./assets/components/ScrollToTop";
import PageLoader from "./assets/components/PageLoader";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import CursorFollower from "./components/ui/cursor-follower";
import PortfolioPreloader from "./components/PortfolioPreloader";
import PublicHeader from "./components/PublicHeader";
import { getAdminTheme } from "./lib/admin-theme";

// autoUpdate activates a new worker immediately and forces controlled pages
// to reload when it takes control. Keep updates waiting for a user initiated
// page load so an active browsing session is not interrupted.
registerSW({ immediate: true, onNeedRefresh: () => console.info("A site update is ready and will apply on the next page load.") });
// Clear the legacy offline navigation cache, which could surface stale HTML.
if ("caches" in window) void window.caches.delete("document-cache-v1");
if (window.location.pathname.startsWith("/admin")) {
  document.documentElement.dataset.adminTheme = getAdminTheme();
}

const AppRouter = lazy(() => import("./routes/AppRouter"));
const AdminRoutes = lazy(() => import("./routes/AdminRoutes"));

const Root = () => {
  const location = useLocation();
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const completePreloader = useCallback(() => setPreloaderComplete(true), []);
  const isAdminRoute =
    location.pathname.startsWith("/admin") || location.pathname.startsWith("/login");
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
      {!isAdminRoute && <CursorFollower />}
      {!isAdminRoute && !preloaderComplete && <PortfolioPreloader onComplete={completePreloader} />}
      <RouteErrorBoundary resetKey={location.key}>
        <Suspense fallback={isAdminRoute ? <div className="admin-loading-card" role="status">Loading admin…</div> : <PageLoader />}>
          {isAdminRoute ? <AdminRoutes /> : <AppRouter />}
        </Suspense>
      </RouteErrorBoundary>
      <SpeedInsights />
    </>
  );
};

export { Root };

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Root />
    </BrowserRouter>
  </StrictMode>,
);
