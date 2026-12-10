import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PageLoader from "../assets/components/PageLoader";
import { InitialPageReady } from "../components/PortfolioPreloader";

const AdminLayout = lazy(() => import("../admin/AdminLayout"));
const Dashboard = lazy(() => import("../admin/Dashboard"));
const BlogsList = lazy(() => import("../admin/BlogsList"));
const BlogEditor = lazy(() => import("../admin/BlogEditor"));
const ProjectsList = lazy(() => import("../admin/ProjectsList"));
const ProjectEditor = lazy(() => import("../admin/ProjectEditor"));
const ContentEditor = lazy(() => import("../admin/ContentEditor"));
const Login = lazy(() => import("../admin/Login"));
const AdminNotFound = lazy(() => import("../admin/AdminNotFound"));

const AdminRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<InitialPageReady><Login /></InitialPageReady>} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<InitialPageReady><Dashboard /></InitialPageReady>} />
          <Route path="/admin/blogs" element={<InitialPageReady><BlogsList /></InitialPageReady>} />
          <Route path="/admin/blogs/blog-editor" element={<InitialPageReady><BlogEditor /></InitialPageReady>} />
          <Route path="/admin/projects" element={<InitialPageReady><ProjectsList /></InitialPageReady>} />
          <Route path="/admin/projects/project-editor" element={<InitialPageReady><ProjectEditor /></InitialPageReady>} />
          <Route path="/admin/content" element={<InitialPageReady><ContentEditor /></InitialPageReady>} />
          <Route path="/admin/*" element={<InitialPageReady><AdminNotFound /></InitialPageReady>} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AdminRoutes;
