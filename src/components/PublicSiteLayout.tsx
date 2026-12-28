import { useEffect, useMemo } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { Outlet, useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { registerActiveLenis } from "@/lib/lenis-registry";
import OversizedClosingFooter from "./OversizedClosingFooter";
import "lenis/dist/lenis.css";

function RegisterActiveLenis() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    return registerActiveLenis(lenis);
  }, [lenis]);

  return null;
}

function ProjectScrollTriggerSync() {
  const lenis = useLenis();
  const { pathname } = useLocation();
  const isProjectDetail = /^\/projects\/[^/]+\/?$/.test(pathname);

  useEffect(() => {
    if (!isProjectDetail || !lenis) return;

    let active = true;
    let refreshFrame = 0;
    let scrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger | undefined;
    const update = () => scrollTrigger?.update();
    lenis.on("scroll", update);

    void import("gsap").then(async ({ gsap }) => {
      const plugin = await import("gsap/ScrollTrigger");
      if (!active) return;
      scrollTrigger = plugin.ScrollTrigger;
      gsap.registerPlugin(scrollTrigger);
      refreshFrame = window.requestAnimationFrame(() => scrollTrigger?.refresh());
    });

    return () => {
      active = false;
      lenis.off("scroll", update);
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
    };
  }, [isProjectDetail, lenis]);

  return null;
}

export default function PublicSiteLayout() {
  const reduceMotion = useReducedMotion();
  const options = useMemo(() => ({
    anchors: true,
    autoRaf: true,
    lerp: reduceMotion ? 1 : 0.12,
    stopInertiaOnNavigate: true,
    smoothWheel: !reduceMotion,
    syncTouch: false,
  }), [reduceMotion]);

  return (
    <ReactLenis
      root
      options={options}
    >
      <div data-public-site-layout>
        <RegisterActiveLenis />
        <ProjectScrollTriggerSync />
        <Outlet />
        <OversizedClosingFooter />
      </div>
    </ReactLenis>
  );
}
