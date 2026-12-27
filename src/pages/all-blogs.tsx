import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import BlogArchiveGrid from "../components/blog/BlogArchiveGrid";
import BlogHeader from "../components/blog/BlogHeader";
import { isBlogEntry, type BlogEntry } from "../components/blog/blog-types";
import blogsData from "../data/blogs.json";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

const blogs = blogsData.filter(isBlogEntry) as BlogEntry[];
const pageSize = 18;
const description = "Explore every practical article and guide from Deepak Sharma, covering Shopify, ecommerce, design, development, migration, and store growth.";

export default function AllBlogsPage() {
  const { page: routePage } = useParams<{ page?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const pageCount = Math.max(1, Math.ceil(blogs.length / pageSize));
  const requestedPage = Number(routePage ?? searchParams.get("page") ?? 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, pageCount) : 1;
  const path = routePage ? `/all-blogs/page/${page}` : `/all-blogs?page=${page}`;
  const title = page === 1 ? "All Shopify Articles & Guides | Deepak Sharma" : `All Shopify Articles & Guides, Page ${page} | Deepak Sharma`;
  const canonical = new URL(path, SITE_URL).href;

  usePageSeo({
    title,
    description,
    path,
    structuredData: siteStructuredData(
      { "@type": "CollectionPage", "@id": `${canonical}#collection`, url: canonical, name: title, description },
      { "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/blogs` },
        { "@type": "ListItem", position: 3, name: `All Articles, page ${page}`, item: canonical },
      ] },
    ),
  });

  useEffect(() => {
    if (!routePage && searchParams.get("page") !== String(page)) setSearchParams({ page: String(page) }, { replace: true });
  }, [page, routePage, searchParams, setSearchParams]);

  return <main className="min-h-screen bg-[#121311] text-white">
    <BlogHeader />
    <BlogArchiveGrid blogs={blogs} page={page} pageCount={pageCount} pageHref={(value) => value === 1 ? "/all-blogs?page=1" : `/all-blogs/page/${value}`} />
    <OversizedClosingFooter disableHover />
  </main>;
}
