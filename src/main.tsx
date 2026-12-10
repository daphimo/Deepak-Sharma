import { StrictMode, lazy, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";

import ScrollToTop from "./assets/components/ScrollToTop";
import PageLoader from "./assets/components/PageLoader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import CursorFollower from "./components/ui/cursor-follower";
import PortfolioPreloader from "./components/PortfolioPreloader";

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
    /^\/projects\/[^/]+\/?$/.test(location.pathname);

  useEffect(() => {
    if (isAdminRoute) {
      document.documentElement.classList.remove("dark", "light");
    }
  }, [isAdminRoute]);

  return (
    <>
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
