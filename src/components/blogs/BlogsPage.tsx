import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { Link, useParams } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { SITE_URL, usePageSeo } from "@/lib/seo";
import { serializeRichContentToHtml } from "@/lib/rich-content";
import type { Tables } from "@/types/database.types";
import { safeImageUrl } from "@/lib/portfolio-urls";

type Blog = Tables<"blog">;

export default function BlogsPage() {
  const { slug } = useParams();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setMissing(false);
    const query = supabase.from("blog").select("*").eq("is_published", true).order("date", { ascending: false });
    void (async () => {
      const { data, error } = slug
        ? await query.eq("slug", slug).maybeSingle()
        : await query;
      if (!active) return;
      if (slug) {
        setBlog(!error && data ? data as Blog : null);
        setMissing(Boolean(error || !data));
      } else {
        setBlogs(!error && data ? data as Blog[] : []);
      }
      setLoading(false);
    })();
    return () => { active = false; };
  }, [slug]);

  const articleText = blog ? DOMPurify.sanitize(serializeRichContentToHtml(blog.content), { ALLOWED_TAGS: [] }).replace(/\s+/g, " ").trim() : "";
  const title = slug ? blog?.seo_title?.trim() || (blog ? `${blog.title} | Deepak Sharma` : "Article not found | Deepak Sharma") : "Shopify and Web Development Articles | Deepak Sharma";
  const description = slug ? blog?.seo_description?.trim() || articleText.slice(0, 280) || blog?.title || "Read articles by Deepak Sharma about Shopify, ecommerce, and web development." : "Notes and guides by Deepak Sharma on Shopify development, ecommerce, and frontend engineering.";
  const shouldIndex = Boolean(blog) || (!slug && !loading && blogs.length > 0);
  usePageSeo({ title, description, path: slug ? `/blogs/${encodeURIComponent(slug)}` : "/blogs", image: safeImageUrl(blog?.image) || undefined, socialTitle: blog?.social_title || undefined, socialDescription: blog?.social_description || undefined, socialImage: safeImageUrl(blog?.social_image) || undefined, type: slug ? "article" : "website", robots: missing || !shouldIndex ? "noindex,follow" : "index,follow" });

  if (loading) return <main className="min-h-dvh bg-[#0b0c0b] px-6 py-24 text-white"><p>Loading articles…</p></main>;
  if (missing) return <main className="min-h-dvh bg-[#0b0c0b] px-6 py-24 text-white"><h1 className="text-4xl">Article not found</h1><Link className="mt-6 inline-block" to="/blogs">Back to articles</Link></main>;

  if (blog) {
    const content = DOMPurify.sanitize(serializeRichContentToHtml(blog.content), { USE_PROFILES: { html: true } });
    const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: blog.title, description, datePublished: blog.date, dateModified: blog.updated_at || undefined, author: { "@type": "Person", name: blog.author || "Deepak Sharma", url: SITE_URL }, mainEntityOfPage: `${SITE_URL}/blogs/${encodeURIComponent(blog.slug)}`, ...(blog.image ? { image: blog.image } : {}) };
    return <main className="min-h-dvh bg-[#0b0c0b] px-6 py-24 text-white"><article className="mx-auto max-w-3xl"><Link to="/blogs" className="text-sm text-white/60">All articles</Link><p className="mt-10 text-xs uppercase tracking-widest text-[#c6ff3d]">{blog.category}</p><h1 className="mt-3 text-4xl font-medium sm:text-6xl">{blog.title}</h1><p className="mt-5 text-white/65">{description}</p>{blog.image && <img className="mt-10 w-full rounded-xl" src={blog.image} alt={blog.title} />}{blog.video && <p className="mt-4"><a href={blog.video}>Watch the video</a></p>}<div className="editorial-richtext mt-10" dangerouslySetInnerHTML={{ __html: content }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} /></article></main>;
  }

  return <main className="min-h-dvh bg-[#0b0c0b] px-6 py-24 text-white"><section className="mx-auto max-w-6xl"><p className="text-xs uppercase tracking-widest text-[#c6ff3d]">Journal</p><h1 className="mt-3 text-5xl font-medium">Shopify and web development articles</h1><p className="mt-5 max-w-2xl text-white/65">Practical notes on ecommerce, Shopify storefronts, and frontend engineering.</p><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{blogs.map((item) => <article key={item.id} className="border-t border-white/15 pt-5">{item.image && <img className="mb-5 aspect-video w-full object-cover" src={item.image} alt={item.title} loading="lazy" />}<p className="text-xs text-white/50">{item.category}</p><h2 className="mt-2 text-2xl"><Link to={`/blogs/${encodeURIComponent(item.slug)}`}>{item.title}</Link></h2><p className="mt-3 text-sm text-white/60">{item.seo_description}</p></article>)}</div>{blogs.length === 0 && <p className="mt-8 text-white/60">No published articles yet.</p>}</section></main>;
}
