import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categoryAnimations, StorefrontPerformanceArt } from "../../animations/blog";
import type { BlogEntry } from "./blog-types";

const excerpt = (text = "", limit = 190) => text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;

export default function BlogResources({ articles }: { articles: BlogEntry[] }) {
  if (!articles.length) return null;
  const preferredMain = articles.find((article) => article.slug === "shopify-store-design") ?? articles[0];
  const sideArticles = articles.filter((article) => article.slug !== preferredMain.slug).slice(0, 2);

  return <section id="features" aria-label="Featured development articles" className="py-[88px] pb-[72px] max-[800px]:py-12 max-[480px]:py-[35px]">
    <div className={`mx-auto grid w-[min(1320px,calc(100%-96px))] gap-[22px] max-[1050px]:w-[calc(100%-56px)] max-[800px]:grid-cols-1 max-[480px]:w-[calc(100%-36px)] ${sideArticles.length ? "grid-cols-[1.25fr_1fr]" : "grid-cols-1"}`}>
      <Link to={`/blogs/${preferredMain.slug}`} aria-label={`Read article: ${preferredMain.title}`} className="group relative isolate flex min-h-[355px] flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[radial-gradient(ellipse_at_72%_85%,#34401e_0%,#1d2218_40%,#181b15_76%)] px-[30px] pb-1 pt-[30px] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] max-[800px]:min-h-0 max-[800px]:px-[25px] max-[800px]:pb-2 max-[480px]:px-5">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,#b2d16740_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(135deg,transparent,#000)]" />
        <div className="relative z-10 max-w-[520px]">
          <span className="mb-3 inline-flex rounded-[5px] bg-[#c6ff3d] px-[9px] py-2 text-[9px] font-extrabold uppercase tracking-[.045em] text-[#243410]">Featured · {preferredMain.category}</span>
          <h2 className="max-w-[470px] text-[clamp(25px,2.7vw,37px)] font-bold leading-[1.1] tracking-[-.04em]">{preferredMain.title}</h2>
          <p className="mt-3 max-w-[440px] text-sm leading-[1.62] text-[#c2c8b5]">{excerpt(preferredMain.description)}</p>
        </div>
        <div aria-hidden="true" className="relative mt-3 flex min-h-[170px] flex-1 items-end justify-end overflow-hidden">
          <div className="pointer-events-none absolute bottom-5 right-5 w-[min(68%,480px)] opacity-80"><StorefrontPerformanceArt /></div>
        </div>
        <span className="absolute bottom-5 left-[30px] z-20 inline-flex items-center gap-2 text-[13px] font-bold text-[#c6ff3d] max-[480px]:left-5">Read the featured guide <ArrowRight size={15} aria-hidden="true" /></span>
      </Link>
      {sideArticles.length > 0 && <div className={`grid gap-[18px] ${sideArticles.length > 1 ? "grid-rows-2" : "grid-cols-1"}`}>
        {sideArticles.map((article) => {
          const Art = categoryAnimations[article.category];
          return <Link key={article.slug} to={`/blogs/${article.slug}`} aria-label={`Read article: ${article.title}`} className="grid min-h-[150px] w-full grid-cols-[92px_1fr_40px] items-center gap-[18px] rounded-[14px] border border-white/10 bg-[#191b16] p-[23px] text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] max-[1050px]:grid-cols-[68px_1fr_34px] max-[1050px]:gap-[13px] max-[1050px]:p-[18px] max-[480px]:min-h-[120px] max-[480px]:grid-cols-[60px_1fr_30px] max-[480px]:gap-[11px] max-[480px]:p-[15px]">
            <span aria-hidden="true" className="grid aspect-square w-[92px] place-items-center overflow-hidden rounded-[10px] bg-[linear-gradient(140deg,#e5efd5,#cbdcb8)] max-[1050px]:w-[68px] max-[480px]:w-[60px]"><Art className="h-full w-full scale-[1.45]" /></span>
            <span className="min-w-0"><span className="mb-1 block text-[9px] font-extrabold uppercase tracking-[.07em] text-[#c6ff3d]">{article.category}</span><span className="block text-[clamp(17px,1.65vw,23px)] font-bold leading-[1.25] tracking-[-.025em] max-[480px]:text-[17px]">{article.title}</span><span className="mt-[13px] inline-flex items-center gap-2 text-[13px] font-bold text-[#c6ff3d]">Read the guide</span></span>
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-[#526a2a] bg-[#29341d] text-[#c6ff3d] max-[480px]:h-[30px] max-[480px]:w-[30px]"><ArrowRight size={17} /></span>
          </Link>;
        })}
      </div>}
    </div>
  </section>;
}
