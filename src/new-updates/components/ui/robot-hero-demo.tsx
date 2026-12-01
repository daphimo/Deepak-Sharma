import { useState } from "react";
import ParticleText from "@/components/ParticleText";
import { RobotHero } from "@new/components/ui/robot-hero";

type IntroTab = "introduction" | "beyond";

export default function RobotHeroDemo() {
  const [activeTab, setActiveTab] = useState<IntroTab>("introduction");

  return (
    <section className="intro-slide relative isolate h-full min-h-0 w-full overflow-hidden bg-[#0b0c0b] text-[#f1efe8]">
      <div className="intro-name-wrap pointer-events-none absolute inset-x-0 top-[clamp(28px,7vh,76px)] z-20 px-4 text-center sm:px-8">
        <h1 className="intro-name mx-auto max-w-[96vw] text-[#f1efe8]" aria-label="Deepak Sharma">
          <span className="intro-name-desktop">
            <ParticleText text="DEEPAK SHARMA" particleSize={2.2} density={4} color="currentColor" highlightColor="#c6ff3d" highlightMode="motion" shape="circle" intro="gather" scatter={190} gatherDuration={1600} stagger={420} clickBurst burstStrength={1} pointerRepel={42} repelRadius={120} idleDrift={0.8} trigger="mount" fontSize="clamp(3.5rem, 13vw, 9rem)" fontWeight={800} fontFamily="inherit" glow />
          </span>
          <span className="intro-name-mobile">
            <ParticleText text="DEEPAK" particleSize={2.2} density={4} color="currentColor" highlightColor="#c6ff3d" highlightMode="motion" shape="circle" intro="gather" scatter={190} gatherDuration={1600} stagger={420} clickBurst burstStrength={1} pointerRepel={42} repelRadius={120} idleDrift={0.8} trigger="mount" fontSize="clamp(4rem, 18vw, 7rem)" fontWeight={800} fontFamily="inherit" glow />
            <ParticleText text="SHARMA" particleSize={2.2} density={4} color="currentColor" highlightColor="#c6ff3d" highlightMode="motion" shape="circle" intro="gather" scatter={190} gatherDuration={1600} stagger={420} clickBurst burstStrength={1} pointerRepel={42} repelRadius={120} idleDrift={0.8} trigger="mount" fontSize="clamp(4rem, 18vw, 7rem)" fontWeight={800} fontFamily="inherit" glow />
          </span>
        </h1>
      </div>

      <div className="intro-robot absolute inset-x-0 top-[15%] bottom-[7%] z-10">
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

      <div id="intro-panel" role="tabpanel" aria-labelledby={`intro-tab-${activeTab}`} className="intro-content absolute z-30">
        <div className="intro-content-inner" key={activeTab}>
          {activeTab === "introduction" ? (
            <>
              <p className="intro-eyebrow mb-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#c6ff3d]">A little introduction</p>
              <p className="intro-description max-w-[38ch] text-[clamp(.9rem,1.2vw,1.05rem)] leading-[1.6] text-white/80">
                IT student at SVMIT, Bharuch, pursuing B.Tech with a passion for fullstack development, crafting digital experiences, and turning ideas into functional products.
              </p>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Areas of interest">
                {["Fullstack development", "Web", "Software", "Interfaces"].map((item) => (
                  <span key={item} className="intro-tag rounded-full border border-white/12 px-3 py-1.5 text-[9px] uppercase tracking-[.11em] text-white/55">{item}</span>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-[34ch]">
              <p className="intro-eyebrow mb-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#c6ff3d]">Beyond the work</p>
              <p className="intro-description text-sm leading-relaxed text-white/65">A space for the things that make me, me.</p>
              <p className="mt-4 border-l border-[#c6ff3d]/50 pl-3 text-xs leading-relaxed text-white/40">Personal details coming soon.</p>
            </div>
          )}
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
              className={`min-h-10 rounded-full px-4 text-[9px] font-semibold uppercase tracking-[.12em] transition-[background,color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d] ${selected ? "bg-[#c6ff3d] text-[#10110f]" : "text-white/55 hover:text-white"}`}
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
