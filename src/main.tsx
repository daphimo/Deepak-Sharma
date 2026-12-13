import { StrictMode, lazy, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";

import ScrollToTop from "./assets/components/ScrollToTop";
import PageLoader from "./assets/components/PageLoader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import CursorFollower from "./components/ui/cursor-follower";
import PortfolioPreloader from "./components/PortfolioPreloader";
import PublicHeader from "./components/PublicHeader";

// A newly activated worker must reload clients so they don't keep running an
// old JavaScript bundle after a deployment.
registerSW({ immediate: true });

const AppRouter = lazy(() => import("./routes/AppRouter"));
const AdminRoutes = lazy(() => import("./routes/AdminRoutes"));

const Root = () => {
  const location = useLocation();
  const isAdminRoute =
    location.pathname.startsWith("/admin") || location.pathname.startsWith("/login");
  const isApprovedPublicRoute =
    location.pathname === "/" ||
    location.pathname === "/projects" ||
    location.pathname === "/projects/" ||
    location.pathname === "/contact" ||
    location.pathname === "/blogs" ||
    /^\/(projects|blogs)\/[^/]+\/?$/.test(location.pathname);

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
      <CursorFollower />
      {!isApprovedPublicRoute && <ScrollProgress />}
      <RouteErrorBoundary resetKey={location.key}>
        <Suspense fallback={<PageLoader />}>
          {isAdminRoute ? <AdminRoutes /> : <AppRouter />}
        </Suspense>
      </RouteErrorBoundary>
      <SpeedInsights />
    </>
  );
};

export { Root };

const preloaderRoot = document.getElementById("portfolio-preloader-root");
if (preloaderRoot) {
  createRoot(preloaderRoot).render(
    <StrictMode>
      <PortfolioPreloader />
    </StrictMode>,
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Root />
    </BrowserRouter>
  </StrictMode>,
);
