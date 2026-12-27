import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import type { BlogEntry } from "./blog-types";

const pageSize = 18;

export default function BlogArchiveGrid({ blogs, page, pageCount, pageHref }: { blogs: BlogEntry[]; page: number; pageCount: number; pageHref?: (value: number) => string }) {
  const start = (page - 1) * pageSize;
  const visible = blogs.slice(start, start + pageSize);
  const hrefForPage = pageHref ?? ((value: number) => `/all-blogs?page=${value}`);
  const pageNumbers = Array.from({ length: pageCount }, (_, index) => index + 1);

  return <section aria-labelledby="archive-heading" className="py-12 pb-[100px] text-[#f6f7f2] max-[800px]:py-[35px] max-[800px]:pb-[65px]">
    <div className="mx-auto w-[min(1320px,calc(100%-96px))] max-[1050px]:w-[calc(100%-56px)] max-[480px]:w-[calc(100%-36px)]">
      <div className="mb-[27px] flex max-w-[790px] flex-col gap-[10px]">
        <h2 id="archive-heading" className="m-0 text-[clamp(32px,3.5vw,46px)] font-bold leading-[1.05] tracking-[-.055em]">Explore All Articles</h2>
        <p className="m-0 text-[15px] leading-[1.6] text-[#a7ac9c] max-[480px]:text-sm">Browse practical guides on Shopify, ecommerce, design, development, and growth.</p>
      </div>
      <div aria-label={`Articles, page ${page} of ${pageCount}`} className="grid grid-cols-3 gap-[22px] max-[1050px]:gap-4 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-[17px]">
        {visible.map((blog, index) => <BlogCard key={blog.slug} blog={blog} delay={index % 6 * 0.04} />)}
      </div>

      <nav aria-label="Blog archive pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {page > 1 ? <Link rel="prev" aria-label="Previous page" to={hrefForPage(page - 1)} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 bg-[#1d1f19] px-4 text-[13px] font-semibold text-[#e4e8dc] transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Previous</Link> : <span aria-disabled="true" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/[.08] px-4 text-[13px] font-semibold text-white/35">Previous</span>}
        {pageNumbers.map((number) => <Link key={number} aria-label={`Page ${number}`} aria-current={number === page ? "page" : undefined} to={hrefForPage(number)} className={`grid h-11 min-w-11 place-items-center rounded-lg border px-3 text-[13px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] ${number === page ? "border-[#c6ff3d] bg-[#c6ff3d] text-[#17200a]" : "border-white/15 bg-[#1d1f19] text-[#e4e8dc] hover:border-[#c6ff3d] hover:text-[#c6ff3d]"}`}>{number}</Link>)}
        {page < pageCount ? <Link rel="next" aria-label="Next page" to={hrefForPage(page + 1)} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 bg-[#1d1f19] px-4 text-[13px] font-semibold text-[#e4e8dc] transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Next</Link> : <span aria-disabled="true" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/[.08] px-4 text-[13px] font-semibold text-white/35">Next</span>}
      </nav>
      <p role="status" className="mt-3 text-center text-xs text-[#a7ac9c]">Page {page} of {pageCount}</p>
    </div>
  </section>;
}
