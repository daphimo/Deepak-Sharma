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
const ScopedLenisLayout = lazy(() => import("../components/ScopedLenisLayout"));
const MainBlog = lazy(() => import("../pages/main-blog"));
const AllBlogsPage = lazy(() => import("../pages/all-blogs"));
const BlogArticlePage = lazy(() => import("../pages/blog-article"));
const CertificatesPage = lazy(() => import("./CertificatesPage"));
const ServicePage = lazy(() => import("../pages/service-page"));
const AboutPage = lazy(() => import("../pages/about-page"));
const ShopifyLiquidSectionsPage = lazy(() => import("../pages/ShopifyLiquidSectionsPage"));
const ShopifyRedirectValidatorPage = lazy(() => import("../pages/ShopifyRedirectValidatorPage"));
const ResourcesPage = lazy(() => import("../resources/ResourcesPage"));
const ResourceCategoryPage = lazy(() => import("../resources/CategoryPage"));
// Admin routes are handled separately in AdminRoutes

const AppRouter = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Main routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<InitialPageReady><ContactPage /></InitialPageReady>} />
          <Route path="/about" element={<InitialPageReady><AboutPage /></InitialPageReady>} />
        <Route element={<ScopedLenisLayout />}>
          <Route path="/resources" element={<InitialPageReady><ResourcesPage /></InitialPageReady>} />
          <Route path="/resources/free-code" element={<InitialPageReady><ResourceCategoryPage categoryId="free-code" /></InitialPageReady>} />
          <Route path="/resources/guides" element={<InitialPageReady><ResourceCategoryPage categoryId="guides" /></InitialPageReady>} />
          <Route path="/resources/tools" element={<InitialPageReady><ResourceCategoryPage categoryId="tools" /></InitialPageReady>} />
          <Route path="/resources/instructions" element={<InitialPageReady><ResourceCategoryPage categoryId="instructions" /></InitialPageReady>} />
          <Route path="/resources/shopify-liquid-sections" element={<InitialPageReady><ShopifyLiquidSectionsPage /></InitialPageReady>} />
          <Route path="/resources/shopify-redirect-validator" element={<InitialPageReady><ShopifyRedirectValidatorPage /></InitialPageReady>} />
          <Route path="/services/:slug" element={<InitialPageReady><ServicePage /></InitialPageReady>} />
          <Route path="/projects" element={<InitialPageReady><ProjectsListingPage /></InitialPageReady>} />
          <Route path="/projects/:slug" element={<SupabaseProjectDetail />} />
          <Route path="/certificate" element={<InitialPageReady><CertificatesPage /></InitialPageReady>} />
          <Route path="/blogs" element={<InitialPageReady><MainBlog /></InitialPageReady>} />
          <Route path="/all-blogs" element={<InitialPageReady><AllBlogsPage /></InitialPageReady>} />
          <Route path="/all-blogs/page/:page" element={<InitialPageReady><AllBlogsPage /></InitialPageReady>} />
          <Route path="/blogs/:slug" element={<BlogArticlePage />} />
        </Route>

        <Route path="*" element={<InitialPageReady><NotFoundPage /></InitialPageReady>} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
