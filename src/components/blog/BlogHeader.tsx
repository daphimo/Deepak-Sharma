import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CommerceHeroArt } from "../../animations/blog";

export default function BlogHeader() {
  const progressRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <>
    <div ref={progressRef} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-[#c6ff3d] shadow-[0_0_12px_#baff4b80]" />
    <section aria-labelledby="blog-hero-title" className="relative isolate grid min-h-[610px] items-center overflow-hidden bg-[#121310] py-[90px] max-[1050px]:min-h-[520px] max-[1050px]:py-[65px] max-[800px]:min-h-0 max-[800px]:py-[60px] max-[480px]:py-[48px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_44%,rgba(155,215,46,.09),transparent_53%)] after:absolute after:inset-0 after:bg-[linear-gradient(rgba(195,255,80,.022)_1px,transparent_1px),linear-gradient(90deg,rgba(195,255,80,.022)_1px,transparent_1px)] after:bg-[size:52px_52px] after:[mask-image:radial-gradient(ellipse_at_76%_50%,#000,transparent_68%)]" />
      <div className="mx-auto grid w-[min(1320px,calc(100%-96px))] grid-cols-[1.02fr_1fr] items-center gap-9 max-[1050px]:w-[calc(100%-56px)] max-[1050px]:gap-4 max-[800px]:grid-cols-1 max-[800px]:gap-6 max-[480px]:w-[calc(100%-36px)]">
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.2, 0.8, 0.2, 1] }} className="relative z-10 max-w-[760px]">
          <h1 id="blog-hero-title" className="text-balance text-[clamp(45px,5.3vw,79px)] font-[750] leading-[.99] tracking-[-.065em] max-[800px]:max-w-[640px] max-[800px]:text-[clamp(43px,8.7vw,67px)] max-[480px]:text-[clamp(39px,10.5vw,54px)]">Ideas that move <em className="not-italic text-[#c6ff3d]">digital commerce</em> forward.</h1>
          <p className="mt-7 max-w-[545px] text-[clamp(15px,1.23vw,18px)] leading-[1.75] text-[#c3c6bc] max-[800px]:mt-[18px] max-[480px]:text-sm">Practical insights on Shopify development, headless commerce, frontend engineering, performance and modern web technologies — drawn from real development experience.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.08 }} className="relative min-w-0 overflow-visible max-[800px]:mx-auto max-[800px]:w-full max-[800px]:max-w-[590px] max-[800px]:justify-self-center max-[480px]:mb-[10px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-[20%_12%_16%] rounded-full bg-[#c6ff3d]/10 blur-[52px]" />
          <CommerceHeroArt className="relative block h-auto w-full max-w-full overflow-visible" />
        </motion.div>
      </div>
    </section>
  </>;
}
