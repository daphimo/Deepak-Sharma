import { forwardRef } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import type { BlogEntry } from "./blog-types";
import { categoryAnimations } from "../../animations/blog";

const BlogCard = forwardRef<HTMLElement, { blog: BlogEntry; delay?: number }>(function BlogCard({ blog, delay = 0 }, ref) {
  const CategoryArt = categoryAnimations[blog.category];
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.4;

  return <motion.article ref={ref} layout initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }} transition={{ duration, delay: reduceMotion ? 0 : delay, ease: [0.2, 0.8, 0.2, 1] }} className="article-card relative flex min-w-0 flex-col overflow-visible rounded-[14px] border border-[#cbd7af] bg-[#f6f8f0] text-[#10170c]">
    <Link to={`/blogs/${blog.slug}`} aria-label={`Read article: ${blog.title}`} className="flex h-full flex-col rounded-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">
      <div className="card-art relative bg-[#121311] isolate aspect-[1.68] overflow-hidden rounded-t-[13px]">
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden"><CategoryArt className="block h-full w-full max-w-full overflow-visible" /></div>
        <div className="meta pointer-events-none absolute inset-x-[13px] top-[13px] z-10 flex items-center justify-between gap-2">
          <span className="tag inline-flex items-center gap-[5px] rounded-[5px] bg-[#c6ff3d] px-[9px] py-2 text-[9px] font-extrabold uppercase leading-[1.1] tracking-[.045em] text-[#243410]">{blog.category}</span>
          <span className="read-time inline-flex items-center gap-[5px] whitespace-nowrap rounded-[5px] bg-[rgba(246,252,229,.88)] px-[9px] py-2 text-[10px] font-extrabold leading-[1.1] text-[#243410] backdrop-blur-[10px]"><Clock3 size={12} aria-hidden="true" />{blog.minToRead} min read</span>
        </div>
      </div>
      <div className="card-body flex flex-1 flex-col justify-between gap-[19px] px-5 pb-5 pt-[22px] max-[1050px]:px-4 max-[1050px]:pt-[18px] max-[480px]:gap-[17px] max-[480px]:px-[17px] max-[480px]:pb-4">
        <h3 className="text-[clamp(17px,1.65vw,22px)] font-bold leading-[1.29] tracking-[-.035em] max-[480px]:text-xl">{blog.title}</h3>
        <div className="card-cta flex items-center justify-between gap-2 border-t border-[#d8dfce] pt-[15px] text-[13px] font-bold text-[#43562a]">Read article <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full border border-[#d1dcc0] bg-[#eaf1dc] text-[#43562a]"><ArrowRight size={16} /></span></div>
      </div>
    </Link>
  </motion.article>;
});

export default BlogCard;
