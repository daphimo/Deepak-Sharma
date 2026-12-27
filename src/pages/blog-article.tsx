import { Link, useParams } from "react-router-dom";
import BlogContent from "../components/blog/BlogContent";
import OversizedClosingFooter from "../components/OversizedClosingFooter";

export default function BlogArticlePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const resource = slug === "shopify-custom-theme-development"
    ? { path: "/resources/shopify-liquid-sections", label: "View the original Shopify Liquid section examples", note: "Includes responsive image-and-text, FAQ and feature-grid source with a browser-only preview." }
    : slug === "shopify-themes-dawn-design-mobile-ux-guide"
      ? { path: "/resources/shopify-liquid-sections", label: "Explore the Liquid section examples", note: "Review responsive layout and accessible disclosure patterns in the example source." }
      : slug === "woocommerce-to-shopify-migration"
        ? { path: "/resources/shopify-redirect-validator", label: "Check redirect mappings with the local CSV tool", note: "The analyzer checks supplied mappings only. It does not request URLs or verify live HTTP responses." }
        : undefined;
  return <div className="min-h-screen bg-[#0b0c0b] text-white">
    <BlogContent slug={slug} />
    {resource && <section aria-labelledby="related-resource-title" className="mx-auto max-w-4xl border-t border-white/15 px-5 py-10 sm:px-8">
      <h2 className="text-xl font-medium" id="related-resource-title">Related developer resource</h2>
      <p className="mt-2 max-w-2xl leading-7 text-white/65">{resource.note}</p>
      <Link className="mt-4 inline-block text-[#c6ff3d] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]" to={resource.path}>{resource.label}</Link>
    </section>}
    <OversizedClosingFooter />
  </div>;
}
