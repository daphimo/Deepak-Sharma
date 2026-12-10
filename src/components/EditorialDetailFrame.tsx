import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";
import { Link } from "react-router-dom";

export function EditorialDetailFrame({ children, syncScrollTrigger = false }: { children: ReactNode; syncScrollTrigger?: boolean }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let frame = 0;
    let active = true;
    let gsapApi: typeof import("gsap").gsap | null = null;
    let scrollTriggerApi: typeof import("gsap/ScrollTrigger").ScrollTrigger | null = null;
    let ticker: ((time: number) => void) | null = null;
    let onLenisScroll: (() => void) | null = null;
    const raf = (time: number) => {
      if (!active || !lenis) return;
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    const destroyLenis = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (ticker) {
        gsapApi?.ticker.remove(ticker);
        ticker = null;
        gsapApi?.ticker.lagSmoothing(500, 33);
      }
      if (lenis && onLenisScroll) lenis.off("scroll", onLenisScroll);
      onLenisScroll = null;
      lenis?.destroy();
      lenis = null;
    };
    const startLenis = () => {
      if (!active || preference.matches || lenis) return;
      if (syncScrollTrigger && (!gsapApi || !scrollTriggerApi)) {
        gsapApi = gsap;
        scrollTriggerApi = ScrollTrigger;
        gsapApi.registerPlugin(scrollTriggerApi);
      }
      if (!active || preference.matches || lenis) return;
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: false });
      if (syncScrollTrigger && gsapApi && scrollTriggerApi) {
        onLenisScroll = () => scrollTriggerApi?.update();
        lenis.on("scroll", onLenisScroll);
        const currentLenis = lenis;
        ticker = (time) => currentLenis.raf(time * 1000);
        gsapApi.ticker.add(ticker);
        gsapApi.ticker.lagSmoothing(0);
        frame = window.requestAnimationFrame(() => scrollTriggerApi?.refresh());
      } else {
        frame = window.requestAnimationFrame(raf);
      }
    };
    const syncMotionPreference = () => {
      if (preference.matches) destroyLenis();
      else startLenis();
    };
    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);

    return () => {
      active = false;
      preference.removeEventListener("change", syncMotionPreference);
      destroyLenis();
    };
  }, [syncScrollTrigger]);

  return (
    <div className="editorial-page relative min-h-dvh overflow-clip bg-[#0b0c0b] text-white selection:bg-[#c6ff3d] selection:text-black">
      <div aria-hidden="true" className="editorial-grain pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function EditorialEyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.22em] text-[#c6ff3d] before:h-px before:w-5 before:bg-[#c6ff3d]/70">{children}</span>;
}

export function EditorialCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pb-24">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141614] px-6 py-10 sm:px-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-[radial-gradient(circle,#c6ff3d0d,transparent_70%)]" />
        <EditorialEyebrow>Let’s work together</EditorialEyebrow>
        <div className="mt-5 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
          <div><h2 className="max-w-2xl text-3xl font-medium tracking-[-.045em] sm:text-4xl">Have a project in mind?</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/60 sm:text-base">Let’s create something meaningful together.</p></div>
          <Link to="/contact" className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#c6ff3d] px-5 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] motion-reduce:transition-none">Let’s Talk <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">↗</span></Link>
        </div>
      </div>
    </section>
  );
}

export function EditorialBackLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="inline-flex items-center gap-2 text-xs text-white/55 transition-colors hover:text-[#c6ff3d]">← <span>{children}</span></Link>;
}
