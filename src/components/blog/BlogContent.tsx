import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import blogsData from "../../data/blogs.json";
import { isBlogEntry, type BlogEntry } from "./blog-types";
import { InitialPageReady } from "../PortfolioPreloader";

const blogs = blogsData.filter(isBlogEntry) as BlogEntry[];
const contentBySlug: Record<string, LazyExoticComponent<ComponentType>> = {
  "custom-shopify-app-development": lazy(() => import("../../content/blogs/custom-shopify-app-development")),
  "dedicated-shopify-partners-support": lazy(() => import("../../content/blogs/dedicated-shopify-partners-support")),
  "etsy-to-shopify-migration": lazy(() => import("../../content/blogs/etsy-to-shopify-migration")),
  "godaddy-to-shopify-migration": lazy(() => import("../../content/blogs/godaddy-to-shopify-migration")),
  "magento-to-shopify-migration": lazy(() => import("../../content/blogs/magento-to-shopify-migration")),
  "opencart-to-shopify-migration": lazy(() => import("../../content/blogs/opencart-to-shopify-migration")),
  "shopify-2-0-migration": lazy(() => import("../../content/blogs/shopify-2-0-migration")),
  "shopify-custom-payment-gateway-integration": lazy(() => import("../../content/blogs/shopify-custom-payment-gateway-integration")),
  "shopify-custom-theme-development": lazy(() => import("../../content/blogs/shopify-custom-theme-development")),
  "shopify-data-and-customer-migration": lazy(() => import("../../content/blogs/shopify-data-and-customer-migration")),
  "shopify-migration-freelance-developer": lazy(() => import("../../content/blogs/shopify-migration-freelance-developer")),
  "shopify-plus-migration": lazy(() => import("../../content/blogs/shopify-plus-migration")),
  "shopify-store-design": lazy(() => import("../../content/blogs/shopify-store-design")),
  "shopify-to-shopify-store-migration": lazy(() => import("../../content/blogs/shopify-to-shopify-store-migration")),
  "squarespace-to-shopify-migration": lazy(() => import("../../content/blogs/squarespace-to-shopify-migration")),
  "webflow-to-shopify-migration": lazy(() => import("../../content/blogs/webflow-to-shopify-migration")),
  "wix-to-shopify-migration": lazy(() => import("../../content/blogs/wix-to-shopify-migration")),
  "woocommerce-to-shopify-migration": lazy(() => import("../../content/blogs/woocommerce-to-shopify-migration")),
  "wordpress-to-shopify-migration": lazy(() => import("../../content/blogs/wordpress-to-shopify-migration")),
  "shopify-seo-apps-ai-search-guide": lazy(() => import("../../content/blogs/shopify-seo-apps-ai-search-guide")),
  "shopify-platform-comparison-migration-guide": lazy(() => import("../../content/blogs/shopify-platform-comparison-migration-guide")),
  "shopify-dropshipping-supplier-guide": lazy(() => import("../../content/blogs/shopify-dropshipping-supplier-guide")),
  "shopify-payments-pos-fulfillment-guide": lazy(() => import("../../content/blogs/shopify-payments-pos-fulfillment-guide")),
  "shopify-pricing-store-setup-guide": lazy(() => import("../../content/blogs/shopify-pricing-store-setup-guide")),
  "shopify-themes-dawn-design-mobile-ux-guide": lazy(() => import("../../content/blogs/shopify-themes-dawn-design-mobile-ux-guide")),
};

function ArticleFallback() {
  return <div className="min-h-[50vh] animate-pulse bg-[#121311]" aria-label="Loading article" />;
}

export default function BlogContent({ slug }: { slug: string }) {
  const blog = blogs.find((entry) => entry.slug === slug);
  const Content = blog ? contentBySlug[blog.slug] : undefined;
  if (!Content || !blog) return <section className="mx-auto max-w-3xl py-24 text-center"><h1 className="text-3xl font-semibold text-white">Article not found</h1><p className="mt-3 text-white/60">This blog article could not be found.</p></section>;
  return <Suspense fallback={<ArticleFallback />}><InitialPageReady><Content /></InitialPageReady></Suspense>;
}
