import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import type { BlogCategory, BlogEntry } from "./blog-types";

const filters: Array<{ label: string; category: BlogCategory | "All" }> = [
  { label: "All Articles", category: "All" },
  { label: "AI", category: "AI" },
  { label: "Shopify", category: "Shopify" },
  { label: "Shopify Design", category: "Shopify Design" },
  { label: "Shopify Development", category: "Shopify Development" },
  { label: "Shopify Migration", category: "Shopify Migration" },
  { label: "Shopify Support", category: "Shopify Support" },
  { label: "Marketing", category: "Marketing" },
];

export default function BlogList({ blogs, limit = 24 }: { blogs: BlogEntry[]; limit?: number }) {
  const [category, setCategory] = useState<BlogCategory | "All">("All");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const matching = useMemo(() => blogs.filter((blog) => {
    const inCategory = category === "All" || blog.category === category;
    const searchText = `${blog.title} ${blog.description || ""} ${blog.category}`.toLowerCase();
    return inCategory && searchText.includes(query.trim().toLowerCase());
  }), [blogs, category, query]);
  const visible = matching.slice(0, limit);

  return <MotionConfig reducedMotion="user">
    <section id="latest" aria-labelledby="blog-list-heading" className="py-12 pb-[45px] text-[#f6f7f2] max-[800px]:pt-[30px]">
      <div className="mx-auto w-[min(1320px,calc(100%-96px))] max-[1050px]:w-[calc(100%-56px)] max-[480px]:w-[calc(100%-36px)]">
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} className="mb-[27px] flex max-w-[790px] flex-col gap-[10px]">
          <h2 id="blog-list-heading" className="m-0 text-[clamp(32px,3.5vw,46px)] font-bold leading-[1.05] tracking-[-.055em]">Latest Articles</h2>
          <p className="m-0 text-[15px] leading-[1.6] text-[#a7ac9c] max-[480px]:text-sm">Practical development insights, technical breakdowns, and ideas worth exploring.</p>
        </motion.div>

        <div className="mb-7 flex items-center justify-between gap-5 border-b border-white/[.12] pb-[23px] max-[1050px]:items-start max-[800px]:flex-col max-[800px]:gap-3">
          <div role="group" aria-label="Filter articles by category" className="relative flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = category === filter.category;
              return <motion.button layout key={filter.label} type="button" aria-pressed={active} onClick={() => setCategory(filter.category)} className={`whitespace-nowrap rounded-lg border px-4 py-3 text-[13px] font-semibold transition-[background,color,border,transform] duration-200 max-[1050px]:px-3 max-[1050px]:py-[11px] ${active ? "border-[#c6ff3d] bg-[#c6ff3d] text-[#17200a] shadow-[0_5px_20px_#a6ff2120]" : "border-white/[.12] bg-[#1d1f19] text-[#d6dbce]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]`}>
                {filter.label}
              </motion.button>;
            })}
          </div>
          <label className="flex h-[47px] w-[min(100%,310px)] min-w-[220px] items-center gap-[11px] rounded-[9px] border border-white/[.12] bg-[#171913] px-[14px] text-[#a7ac9c] transition-colors focus-within:border-[#c6ff3d] focus-within:bg-[#1c2017] max-[800px]:w-full max-[800px]:min-w-0">
            <Search size={18} aria-hidden="true" className="shrink-0" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search articles" type="search" autoComplete="off" placeholder="Search articles..." className="h-full min-w-0 flex-1 border-0 bg-transparent text-[13px] text-[#f6f7f2] outline-none placeholder:text-[#8f9586] focus-visible:outline-none" />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[#a7ac9c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]"><X size={16} aria-hidden="true" /></button>}
          </label>
        </div>

        {visible.length > 0 ? <div aria-live="polite" className="grid grid-cols-3 gap-[22px] max-[1050px]:gap-4 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-[17px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((blog, index) => <BlogCard key={blog.slug} blog={blog} delay={index % 6 * 0.04} />)}
          </AnimatePresence>
        </div> : <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-7 rounded-[14px] border border-dashed border-[#424b33] bg-[#1a1d15] px-6 py-[55px] text-center leading-[1.7] text-[#a7ac9c]">
          <h3 className="mb-2 text-xl font-bold text-[#f6f7f2]">No matching articles</h3>
          <p className="m-0">Try another search or choose a different category.</p>
          <button type="button" onClick={() => { setCategory("All"); setQuery(""); }} className="mt-[18px] rounded-lg bg-[#c6ff3d] px-4 py-[10px] font-bold text-[#152008] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Reset filters</button>
        </motion.div>}

        <div className="mt-[34px] grid justify-items-center">
          <Link to="/all-blogs" className="inline-flex items-center gap-[22px] rounded-lg bg-[#c6ff3d] px-6 py-[15px] text-[13px] font-bold text-black transition-colors hover:bg-[#ddff89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Explore More Articles <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  </MotionConfig>;
}
