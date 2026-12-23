import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Plus, Search, X } from "lucide-react";
import BlogCard from "./BlogCard";
import BlogResources from "./BlogResources";
import type { BlogCategory, BlogEntry } from "./blog-types";

const filters: Array<{ label: string; category: BlogCategory | "All" }> = [
  { label: "All Articles", category: "All" },
  { label: "Migration", category: "Migration" },
  { label: "Development", category: "Development" },
  { label: "Design", category: "Design" },
  { label: "Support", category: "Support" },
];
const featuredSlugs = new Set([
  "shopify-store-design",
  "custom-shopify-app-development",
  "shopify-data-and-customer-migration",
]);
const initialMoreCount = 3;
const loadStep = 3;

export default function BlogList({ blogs }: { blogs: BlogEntry[] }) {
  const [category, setCategory] = useState<BlogCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [moreCount, setMoreCount] = useState(initialMoreCount);
  const [allLoaded, setAllLoaded] = useState(false);
  const reduceMotion = useReducedMotion();
  const matching = useMemo(() => blogs.filter((blog) => {
    const inCategory = category === "All" || blog.category === category;
    const searchText = `${blog.title} ${blog.description || ""} ${blog.category}`.toLowerCase();
    return inCategory && searchText.includes(query.trim().toLowerCase());
  }), [blogs, category, query]);
  const firstBatch = matching.slice(0, 3);
  const moreArticles = matching.slice(3, 3 + moreCount);
  const hasMore = matching.length > 3 + moreCount;
  const featuredArticles = blogs.filter((blog) => featuredSlugs.has(blog.slug) && matching.includes(blog));
  const hasResults = matching.length > 0 || featuredArticles.length > 0;
  const tabTransition = { duration: reduceMotion ? 0 : 0.25, ease: [0.2, 0.8, 0.2, 1] as const };
  const reset = () => {
    setCategory("All");
    setQuery("");
    setMoreCount(initialMoreCount);
    setAllLoaded(false);
  };
  const updateQuery = (value: string) => {
    setQuery(value);
    setMoreCount(initialMoreCount);
    setAllLoaded(false);
  };
  const selectCategory = (value: BlogCategory | "All") => {
    setCategory(value);
    setMoreCount(initialMoreCount);
    setAllLoaded(false);
  };
  const loadMore = () => {
    const next = moreCount + loadStep;
    setMoreCount(next);
    setAllLoaded(matching.length <= 3 + next);
  };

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
              return <motion.button layout key={filter.label} type="button" aria-pressed={active} onClick={() => selectCategory(filter.category)} transition={tabTransition} className={`whitespace-nowrap rounded-lg border px-4 py-3 text-[13px] font-semibold transition-[background,color,border,transform] duration-200 max-[1050px]:px-3 max-[1050px]:py-[11px] ${active ? "border-[#c6ff3d] bg-[#c6ff3d] text-[#17200a] shadow-[0_5px_20px_#a6ff2120]" : "border-white/[.12] bg-[#1d1f19] text-[#d6dbce]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]`}>
                {filter.label}
              </motion.button>;
            })}
          </div>
          <label className="flex h-[47px] w-[min(100%,310px)] min-w-[220px] items-center gap-[11px] rounded-[9px] border border-white/[.12] bg-[#171913] px-[14px] text-[#a7ac9c] transition-colors focus-within:border-[#c6ff3d] focus-within:bg-[#1c2017] max-[800px]:w-full max-[800px]:min-w-0">
            <Search size={18} aria-hidden="true" className="shrink-0" />
            <input value={query} onChange={(event) => updateQuery(event.target.value)} aria-label="Search articles" type="search" autoComplete="off" placeholder="Search articles..." className="h-full min-w-0 flex-1 border-0 bg-transparent text-[13px] text-[#f6f7f2] outline-none placeholder:text-[#8f9586] focus-visible:outline-none" />
            {query && <button type="button" aria-label="Clear search" onClick={() => updateQuery("")} className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[#a7ac9c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]"><X size={16} aria-hidden="true" /></button>}
          </label>
        </div>

        <div aria-live="polite" className="grid grid-cols-3 gap-[22px] max-[1050px]:gap-4 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-[17px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {firstBatch.map((blog, index) => <BlogCard key={blog.slug} blog={blog} delay={index * 0.06} />)}
          </AnimatePresence>
        </div>
        {!hasResults && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-7 rounded-[14px] border border-dashed border-[#424b33] bg-[#1a1d15] px-6 py-[55px] text-center leading-[1.7] text-[#a7ac9c]">
          <h3 className="mb-2 text-xl font-bold text-[#f6f7f2]">No matching articles</h3>
          <p className="m-0">Try another search or choose a different category.</p>
          <button type="button" onClick={reset} className="mt-[18px] rounded-lg bg-[#c6ff3d] px-4 py-[10px] font-bold text-[#152008] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Reset filters</button>
        </motion.div>}
      </div>
    </section>

    {featuredArticles.length > 0 && <BlogResources articles={featuredArticles} />}

    {moreArticles.length > 0 && <section id="more" aria-labelledby="more-articles-heading" className="py-[52px] pb-[100px] text-[#f6f7f2] max-[800px]:py-[35px] max-[800px]:pb-[65px]">
      <div className="mx-auto w-[min(1320px,calc(100%-96px))] max-[1050px]:w-[calc(100%-56px)] max-[480px]:w-[calc(100%-36px)]">
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} className="mb-[27px] flex flex-col gap-[10px]">
          <h2 id="more-articles-heading" className="m-0 text-[clamp(32px,3.5vw,46px)] font-bold leading-[1.05] tracking-[-.055em]">More Developer Insights</h2>
          <p className="m-0 max-w-[790px] text-[15px] leading-[1.6] text-[#a7ac9c] max-[480px]:text-sm">From storefront architecture to frontend systems, performance, and the experiences people love using.</p>
        </motion.div>
        <div aria-live="polite" className="grid grid-cols-3 gap-[22px] max-[1050px]:gap-4 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-[17px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {moreArticles.map((blog, index) => <BlogCard key={blog.slug} blog={blog} delay={(index % loadStep) * 0.06} />)}
          </AnimatePresence>
        </div>
        <div className="mt-[34px] grid justify-items-center gap-3">
          {hasMore ? <button type="button" onClick={loadMore} className="inline-flex items-center gap-[22px] rounded-lg bg-[#c6ff3d] px-6 py-[15px] text-[13px] font-bold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Load More Articles <Plus size={16} aria-hidden="true" /></button> : allLoaded && <p role="status" className="m-0 text-sm text-[#a7ac9c]">You’re all caught up.</p>}
        </div>
      </div>
    </section>}
  </MotionConfig>;
}
