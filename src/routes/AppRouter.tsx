// src/routes/AppRouter.tsx
import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import PageLoader from "../assets/components/PageLoader";
import NotFoundPage from "./NotFoundPage";
import { InitialPageReady } from "../components/PortfolioPreloader";

// Route-level code splitting
const HomePage = lazy(() => import("../components/home/HomePage"));
const ProjectsListingPage = lazy(() => import("../components/projects/ProjectsListingPage"));
const ContactPage = lazy(() => import("../components/contact/ContactPage"));
const SupabaseProjectDetail = lazy(() => import("../projects/ProjectDetail.tsx"));
const BlogsPage = lazy(() => import("../components/blogs/BlogsPage"));
// Admin routes are handled separately in AdminRoutes

const AppRouter = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Main routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<InitialPageReady><ProjectsListingPage /></InitialPageReady>} />
        <Route path="/contact" element={<InitialPageReady><ContactPage /></InitialPageReady>} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogsPage />} />

        {/* Project detail */}
        <Route path="/projects/:slug" element={<InitialPageReady><SupabaseProjectDetail /></InitialPageReady>} />

        <Route path="*" element={<InitialPageReady><NotFoundPage /></InitialPageReady>} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
