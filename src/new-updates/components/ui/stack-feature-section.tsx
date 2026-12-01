import type { CSSProperties, ComponentType } from "react";
import {
  Braces,
  Boxes,
  Code2,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  Orbit,
  PackageCheck,
  PanelsTopLeft,
  PenTool,
  ServerCog,
  ShoppingBag,
  Sparkles,
  Workflow,
} from "lucide-react";

interface StackItem {
  label: string;
  Icon: ComponentType<{ "aria-hidden"?: boolean }>;
}

const orbitItems: StackItem[][] = [
  [
    { label: "React", Icon: Code2 },
    { label: "Shopify", Icon: ShoppingBag },
    { label: "TypeScript", Icon: Braces },
    { label: "Figma", Icon: PenTool },
    { label: "Git", Icon: GitBranch },
  ],
  [
    { label: "Liquid", Icon: Sparkles },
    { label: "Vite", Icon: Gauge },
    { label: "Tailwind CSS", Icon: Layers3 },
    { label: "Node.js", Icon: ServerCog },
    { label: "APIs", Icon: Database },
  ],
  [
    { label: "Design systems", Icon: Boxes },
    { label: "CI/CD", Icon: Workflow },
    { label: "Components", Icon: PanelsTopLeft },
    { label: "Packages", Icon: PackageCheck },
    { label: "Interaction", Icon: Orbit },
  ],
];

export default function StackFeatureSection() {
  return (
    <section className="relative grid h-full w-full grid-cols-1 items-center overflow-hidden bg-[#0b0c0b] px-5 sm:px-10 md:grid-cols-[minmax(320px,.88fr)_minmax(0,1.12fr)] md:pl-[5vw]" aria-labelledby="stack-feature-title">
      <div className="relative z-[5] py-8 md:py-20">
        <p className="mb-6 text-[11px] uppercase tracking-[.16em] text-[#a6a7a0] md:mb-12">Tools of the trade</p>
        <h2 id="stack-feature-title" className="m-0 max-w-[650px] text-[clamp(3.3rem,15vw,5rem)] font-medium leading-[.84] tracking-[-.065em] md:text-[clamp(3.5rem,6vw,7rem)]">Ideas, built to ship.</h2>
        <p className="mt-6 max-w-[520px] text-base leading-[1.65] text-[#a6a7a0] md:mt-10">
          A focused stack for expressive Shopify storefronts and responsive
          product experiences—from first system sketch to production release.
        </p>
      </div>

      <div className="relative min-h-[300px] self-stretch overflow-hidden sm:min-h-[400px] md:min-h-0" role="img" aria-label="Technology stack orbiting around a code symbol">
        <div className="absolute left-1/2 top-[56%] grid size-[54rem] -translate-x-1/2 -translate-y-1/2 scale-[.58] place-items-center sm:scale-[.7] md:left-[66%] md:top-1/2 md:scale-100">
          <div className="relative z-[4] grid size-[6.5rem] place-items-center rounded-full bg-[#c6ff3d] text-[#10110f] [&_svg]:!size-[2.7rem]"><Code2 aria-hidden="true" /></div>
          {orbitItems.map((items, orbitIndex) => (
            <div
              className="absolute grid h-[var(--orbit-size)] w-[var(--orbit-size)] rounded-full border border-dashed border-[#8b8c84] motion-safe:animate-[stack-orbit-spin_var(--orbit-speed)_linear_infinite] motion-reduce:animate-none [animation-direction:var(--orbit-direction)]"
              key={orbitIndex}
              style={{
                "--orbit-size": `${18 + orbitIndex * 11}rem`,
                "--orbit-speed": `${18 + orbitIndex * 8}s`,
                "--orbit-direction": orbitIndex === 1 ? "reverse" : "normal",
                "--counter-direction": orbitIndex === 1 ? "normal" : "reverse",
              } as CSSProperties}
            >
              {items.map(({ label, Icon }, itemIndex) => (
                <div
                  className="absolute inset-0 motion-safe:[transform:rotate(var(--orbit-angle))]"
                  key={label}
                  style={{ "--orbit-angle": `${itemIndex * (360 / items.length)}deg` } as CSSProperties}
                >
                  <div className="absolute left-1/2 top-[-2.2rem] grid size-[4.4rem] -translate-x-1/2 place-items-center rounded-full border border-[#343630] bg-[#171815] text-[#f1efe8] motion-safe:animate-[stack-orbit-spin_var(--orbit-speed)_linear_infinite_reverse] motion-reduce:animate-none [animation-direction:var(--counter-direction)] [&_svg]:size-6" title={label}>
                    <Icon aria-hidden={true} />
                    <span className="pointer-events-none absolute left-1/2 top-[calc(100%+.5rem)] -translate-x-1/2 whitespace-nowrap bg-[#0b0c0b] px-2 py-1 text-[9px] text-[#f1efe8] opacity-0 transition-opacity hover:opacity-100">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
