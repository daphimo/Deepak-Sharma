import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import TechText from "@/components/TechText";
import { RobotHero } from "./RobotHero";

type IntroTab = "introduction" | "beyond";

export default function RobotHeroDemo() {
  const [activeTab, setActiveTab] = useState<IntroTab>("introduction");
  const highlightRef = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const hasCounted = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const highlight = highlightRef.current;
    const output = countRef.current;
    if (!highlight || !output || hasCounted.current) return;

    let animationFrame = 0;
    const showFinalCount = () => {
      hasCounted.current = true;
      output.textContent = "50";
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasCounted.current) return;
      observer.disconnect();
      if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showFinalCount();
        return;
      }

      hasCounted.current = true;
      const startedAt = performance.now();
      const duration = 700;
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        output.textContent = String(Math.round(50 * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) animationFrame = window.requestAnimationFrame(tick);
      };
      animationFrame = window.requestAnimationFrame(tick);
    }, { threshold: 0.2 });

    observer.observe(highlight);
    return () => {
      observer.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [reducedMotion]);

  return (
    <section className="intro-slide relative isolate h-full min-h-0 w-full overflow-hidden bg-[#0b0c0b] text-[#f1efe8]">
      <div className="intro-name-wrap absolute inset-x-0 top-[clamp(28px,7vh,76px)] z-20 px-4 sm:px-8">
        <div className="intro-name mx-auto max-w-[96vw] text-[#f1efe8]">
          <TechText
            text="DEEPAK SHARMA"
            fontWeight={700}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            fontFamily=""
            letterSpacing={-0.05}
            accentColor="currentColor"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={0.09}
            bounce={0.4}
            selection
            labels
            color="currentColor"
            align="center"
            draggable
            sweep
          />
        </div>
      </div>

      <div data-cursor="interactive" className="intro-robot absolute inset-x-0 top-[15%] bottom-[7%] z-10">
        <RobotHero
          showNavigation={false}
          backgroundText=""
          scale={1.4}
          color="#d7d5ce"
          pantallaColor="#c6ff3d"
          pantallaBrillo={1.05}
          blinkCycle={3.4}
          metalness={0.04}
        />
      </div>

      <div className="intro-content absolute z-30">
        <div id="intro-panel" className="intro-panel-window" role="tabpanel" aria-labelledby={`intro-tab-${activeTab}`} tabIndex={0}>
          <div className={`intro-panel-track ${activeTab === "beyond" ? "is-beyond" : "is-introduction"}`}>
            <div className="intro-content-inner intro-panel-slide" aria-hidden={activeTab !== "introduction"}>
              <p className="intro-eyebrow mb-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#c6ff3d]">A little introduction</p>
              <p className="intro-description max-w-[38ch] text-[clamp(.9rem,1.2vw,1.05rem)] leading-[1.6] text-white/80">
                IT student at SVMIT, Bharuch, pursuing B.Tech with a passion for fullstack development, crafting digital experiences, and turning ideas into functional products.
              </p>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Areas of interest">
                {["Fullstack development", "Web", "Software", "Interfaces"].map((item) => (
                  <span key={item} className="intro-tag rounded-full border border-white/12 px-3 py-1.5 text-[9px] uppercase tracking-[.11em] text-white/55">{item}</span>
                ))}
              </div>
            </div>
            <div className="intro-content-inner intro-panel-slide" aria-hidden={activeTab !== "beyond"}>
              <div className="max-w-[34ch]">
                <p className="intro-eyebrow mb-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#c6ff3d]">Beyond the work</p>
                <p className="intro-description text-sm leading-relaxed text-white/65">A space for the things that make me, me.</p>
                <p className="mt-4 border-l border-[#c6ff3d]/50 pl-3 text-xs leading-relaxed text-white/40">Personal details coming soon.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="intro-tabs mt-5 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#11120fd9] p-1.5 shadow-[0_12px_40px_#0008] backdrop-blur-xl" role="tablist" aria-label="Introduction sections">
        {(["introduction", "beyond"] as const).map((tab) => {
          const selected = activeTab === tab;
          const label = tab === "introduction" ? "Introduction" : "Beyond";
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
                  const next = tab === "introduction" ? "beyond" : "introduction";
                  setActiveTab(next);
                  document.getElementById(`intro-tab-${next}`)?.focus();
                }
              }}
              className={`intro-tab min-h-10 rounded-full px-4 text-[9px] font-semibold uppercase tracking-[.12em] transition-[background,color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d] ${selected ? "intro-tab-active bg-[#c6ff3d]" : "intro-tab-inactive hover:text-white"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      </div>

      <aside ref={highlightRef} className="intro-why-me" aria-label="Why me: 50 plus clients helped">
        <p className="intro-why-me-label">WHY ME</p>
        <div className="intro-why-me-metric">
          <p aria-label="50 plus"><span ref={countRef}>0</span>+</p>
          <p className="intro-why-me-description">
            Helping brands improve ecommerce experiences through better design, development and conversion-focused solutions.
          </p>
        </div>
        <Link to="/projects" className="intro-why-me-link">
          See How <ArrowUpRight aria-hidden="true" />
        </Link>
      </aside>
    </section>
  );
}
