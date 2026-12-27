import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import TechText from "@/components/TechText";
import { logHomepageStartupDiagnostic, markInitialPageReady } from "@/lib/portfolio-preloader-lifecycle";

const RobotHero = lazy(() => import("./RobotHero").then((module) => ({ default: module.RobotHero })));

type IntroTab = "why-me" | "introduction" | "beyond";

export default function RobotHeroDemo() {
  const [activeTab, setActiveTab] = useState<IntroTab>("why-me");
  const [sceneReady, setSceneReady] = useState(false);
  const [loadScene, setLoadScene] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const readinessSignaled = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    markInitialPageReady();
    const timer = window.setTimeout(() => setLoadScene(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const signalHeroContentReady = () => {
    if (readinessSignaled.current) return;
    readinessSignaled.current = true;
    logHomepageStartupDiagnostic("hero layout ready");
    markInitialPageReady();
  };

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    logHomepageStartupDiagnostic("hero DOM mounted");

    const checkLayout = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        signalHeroContentReady();
        observer.disconnect();
      }
    };
    const observer = new ResizeObserver(checkLayout);
    observer.observe(hero);
    checkLayout();
    return () => observer.disconnect();
  }, []);

  const handleSceneReady = () => {
    logHomepageStartupDiagnostic("robot scene first frame ready");
    setSceneReady(true);
  };

  return (
    <section ref={heroRef} className="intro-slide relative isolate h-full min-h-0 w-full overflow-hidden bg-[#0b0c0b] text-[#f1efe8]">
      <Link to="/" aria-label="Deepak Sharma, Introduction" className="intro-name-wrap absolute inset-x-0 top-[clamp(28px,7vh,76px)] z-0 block px-4 sm:px-8">
        <div className="intro-name mx-auto max-w-[96vw] text-[#f1efe8]">
          <div className="intro-name-desktop">
          <TechText
            text="DEEPAK SHARMA"
            fontWeight={700}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="assemble"
            introDuration={2}
            clickKick
            guides={false}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
            letterSpacing={-0.05}
            accentColor="#C6FF3D"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={0.08}
            bounce={0.4}
            selection
            labels
            color="currentColor"
            align="center"
            draggable
            sweep
          />
          </div>
          <div className="intro-name-mobile" aria-hidden="true">
            {["DEEPAK", "SHARMA"].map((name) => (
              <TechText
                key={name}
                text={name}
                fontWeight={700}
                fontSize={110}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="assemble"
                introDuration={2}
                clickKick
                guides={false}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                letterSpacing={-0.05}
                accentColor="#C6FF3D"
                reach={200}
                softness={0.7}
                lineStyle="dashed"
                strokeWidth={1.5}
                speed={0.08}
                bounce={0.4}
                sweepDirection={name === "SHARMA" ? "reverse" : "forward"}
                selection
                labels
                color="currentColor"
                align="center"
                draggable
                sweep
              />
            ))}
          </div>
        </div>
      </Link>

      <div data-cursor="interactive" className="intro-robot absolute inset-x-0 top-[15%] bottom-[7%] z-10">
        {loadScene && <Suspense fallback={<div className="absolute inset-0" aria-hidden="true" />}>
          <RobotHero
            showNavigation={false}
            backgroundText=""
            scale={1.4}
            color="#d7d5ce"
            pantallaColor="#c6ff3d"
            pantallaBrillo={1.05}
            blinkCycle={3.4}
            metalness={0.04}
            onSceneReady={handleSceneReady}
            sceneReady={sceneReady}
            showSceneFallback
          />
        </Suspense>}
      </div>

      <div className="intro-content absolute z-30">
        <h1 className="sr-only">Deepak Sharma, freelance Shopify developer at CodeNirmata</h1>
        <div id="intro-panel" className="intro-panel-window" role="tabpanel" aria-labelledby={`intro-tab-${activeTab}`} tabIndex={0}>
          <div className={`intro-panel-track is-${activeTab} ${reducedMotion ? "motion-reduced" : ""}`}>
            <div className={`intro-content-inner intro-panel-slide ${activeTab === "why-me" ? "is-active" : ""}`} aria-hidden={activeTab !== "why-me"}>
              <div className="intro-why-me-layout">
                <h2 className="intro-why-me-heading">Freelance Shopify development for real store workflows.</h2>
                {/* <ul className="intro-why-me-points" aria-label="How I help brands">
                  <li><strong>Fast</strong><span>Performance-first</span></li>
                  <li><strong>Smart</strong><span>Conversion-focused</span></li>
                  <li><strong>Custom</strong><span>Built for growth</span></li>
                </ul> */}
                <p className="intro-why-me-support">I&apos;m Deepak Sharma at CodeNirmata. I work directly with merchants on Shopify storefronts, theme improvements and platform integrations. My broader full-stack work includes React applications and Node.js services.</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link to="/contact" className="intro-why-me-link">Discuss a project</Link>
                  <Link to="/services/shopify-development" className="text-xs font-medium text-white/75 transition-colors hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Shopify development services</Link>
                  <Link to="/projects" className="text-xs font-medium text-white/75 transition-colors hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">View portfolio</Link>
                </div>
                <p className="mt-4 text-xs leading-6 text-white/65">Shopify project examples: <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" to="/projects/3-monkeys-publishing">3 Monkeys Publishing</Link>, <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" to="/projects/majesty-fragrance">Majesty Fragrance</Link> and <Link className="underline underline-offset-4 hover:text-[#c6ff3d]" to="/projects/american-tile-depot">American Tile Depot</Link>.</p>
              </div>
            </div>
            <div className={`intro-content-inner intro-panel-slide ${activeTab === "introduction" ? "is-active" : ""}`} aria-hidden={activeTab !== "introduction"}>
              <p className="intro-description max-w-[54ch]">
                I&apos;m a fullstack developer specializing in modern web applications and ecommerce. I build responsive React experiences, Node.js integrations, and storefronts with Shopify, WordPress, and headless technologies.
              </p>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Areas of interest">
                {["FULLSTACK", "REACT + NODE.JS", "ECOMMERCE", "SHOPIFY + HEADLESS"].map((item) => (
                  <span key={item} className="intro-tag rounded-full border border-white/12 px-3 py-1.5 text-[9px] uppercase tracking-[.11em]">{item}</span>
                ))}
              </div>
            </div>
            <div className={`intro-content-inner intro-panel-slide ${activeTab === "beyond" ? "is-active" : ""}`} aria-hidden={activeTab !== "beyond"}>
              <p className="intro-description max-w-[52ch]">My work spans frontend engineering, backend integrations, custom web applications, ecommerce development, and storefront architecture. Shopify, headless commerce, and WordPress are specialist tools within that broader practice.</p>
            </div>
          </div>
        </div>

        <div className="intro-tabs mt-5 flex w-fit items-center gap-2 rounded-sm border border-white/10 bg-[#11120f] p-1.5 shadow-[0_12px_40px_#0008]" role="tablist" aria-label="Homepage highlights">
        {(["why-me", "introduction", "beyond"] as const).map((tab) => {
          const selected = activeTab === tab;
          const label = tab === "why-me" ? "Why Me" : tab === "introduction" ? "Introduction" : "Beyond";
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`intro-tab-${tab}`}
              aria-selected={selected}
              aria-controls="intro-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const tabs = ["why-me", "introduction", "beyond"] as const;
                  const next = tabs[(tabs.indexOf(tab) + 1) % tabs.length];
                  setActiveTab(next);
                  document.getElementById(`intro-tab-${next}`)?.focus();
                }
              }}
              className={`intro-tab min-h-10 rounded-sm px-4 text-[9px] font-semibold uppercase tracking-[.12em] transition-[background,color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d] ${selected ? "intro-tab-active bg-[#c6ff3d] text-black" : "intro-tab-inactive text-[#c6ff3d] hover:text-[#c6ff3d]"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      </div>

    </section>
  );
}
