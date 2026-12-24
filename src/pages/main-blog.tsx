import BlogHeader from "../components/blog/BlogHeader";
import BlogList from "../components/blog/BlogList";
import blogsData from "../data/blogs.json";
import { isBlogEntry, type BlogEntry } from "../components/blog/blog-types";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import { SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";

const blogs = blogsData.filter(isBlogEntry) as BlogEntry[];
const title = "Shopify Development, Design & Migration Guides | Deepak Sharma";
const description = "Practical Shopify guides on store migrations, custom app and theme development, storefront design, and ongoing developer support.";

export default function MainBlog() {
  usePageSeo({
    title,
    description,
    path: "/blogs",
    structuredData: siteStructuredData({ "@type": "CollectionPage", "@id": `${SITE_URL}/blogs#collection`, url: `${SITE_URL}/blogs`, name: title, description }),
  });
  return <main className="min-h-screen bg-[#121311] text-white"><BlogHeader /><BlogList blogs={blogs} /><OversizedClosingFooter disableHover /></main>;
}

