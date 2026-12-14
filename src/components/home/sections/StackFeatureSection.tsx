import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Code2 } from "lucide-react";
import { technologies } from "@/assets/components/technologies.data";
import { portfolioButtonClass } from "@/components/ui/button-variants";

type StackFeatureSectionProps = { isActive?: boolean };

export default function StackFeatureSection({ isActive = true }: StackFeatureSectionProps) {
  const [activeTechnology, setActiveTechnology] = useState<string | null>(null);
  const [showCoreMessage, setShowCoreMessage] = useState(false);
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateLayout = () => setIsMobileLayout(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  const orbitGroups = useMemo(() => {
    if (isMobileLayout) {
      const mobileRings = [[], [], []] as (typeof technologies)[number][][];
      technologies.forEach((technology, index) => {
        const ringIndex = index < 8 ? 0 : 1 + ((index - 8) % 2);
        mobileRings[ringIndex].push(technology);
      });
      return mobileRings.map((items, index) => ({
        categories: [...new Set(items.map(({ category }) => category))],
        diameter: [35, 63, 88][index],
        items,
      }));
    }

    const categories = [...new Set(technologies.map(({ category }) => category))];
    const categoryGroups = categories.map((category) => ({
      category,
      items: technologies.filter((technology) => technology.category === category),
    }));
    const rings = [18, 29, 40].map((diameter) => ({
      diameter,
      load: 0,
      categories: [] as string[],
      items: [] as (typeof technologies)[number][],
    }));

    [...categoryGroups]
      .sort((a, b) => b.items.length - a.items.length)
      .forEach((group, index) => {
        const ringIndex = index < rings.length
          ? rings.length - index - 1
          : rings.reduce((lightestIndex, ring, candidateIndex) =>
              ring.load / ring.diameter < rings[lightestIndex].load / rings[lightestIndex].diameter
                ? candidateIndex
                : lightestIndex,
            0);
        const ring = rings[ringIndex];
        ring.categories.push(group.category);
        ring.items.push(...group.items);
        ring.load += group.items.length;
      });

    return rings;
  }, [isMobileLayout]);

  return (
    <section
      className="technology-slide relative grid h-full w-full grid-cols-1 items-center overflow-hidden bg-transparent px-5 sm:px-10 md:grid-cols-[minmax(320px,.88fr)_minmax(0,1.12fr)] md:pl-[5vw]"
      aria-labelledby="stack-feature-title"
    >
      <div className="technology-copy relative z-[5] py-8 md:py-20">
        <h2
          id="stack-feature-title"
          className="m-0 max-w-[650px] text-[clamp(3.3rem,15vw,5rem)] font-medium leading-[.84] tracking-[-.065em] md:text-[clamp(3.5rem,6vw,7rem)]"
        >
          Fullstack interfaces, ecommerce included.
        </h2>
        <p className="mt-6 max-w-[520px] text-base leading-[1.65] text-[#a6a7a0] md:mt-10">
          Modern web applications from React interfaces and Node.js integrations to custom storefronts, Shopify, WordPress, and headless commerce.
        </p>
      </div>

      <div className="technology-orbit-wrap relative flex min-h-[min(42vh,24rem)] self-stretch items-center justify-center overflow-visible sm:min-h-[min(42vh,26rem)] md:min-h-0">
        <div className={`technology-orbit-stage${isActive ? " is-active" : ""}`}>
          <button
            type="button"
            className={portfolioButtonClass("primary", `technology-orbit-center rounded-full absolute left-1/2 top-1/2 z-[5] grid size-[clamp(3.6rem,12vw,6.5rem)] -translate-x-1/2 -translate-y-1/2 p-0${showCoreMessage ? " is-message-visible" : ""}`)}
            aria-label="Code and development: Yeah I Know all this"
            aria-pressed={showCoreMessage}
            onClick={() => setShowCoreMessage((visible) => !visible)}
          >
            <Code2 aria-hidden="true" className="!size-[2.7rem]" strokeWidth={1.8} />
            <span className="technology-orbit-center-message" aria-hidden="true">Yeah I Know<br />all this</span>
          </button>

          {orbitGroups.map(({ categories, diameter, items }, groupIndex) => {
            const speed = 18 + groupIndex * 8;
            const direction = groupIndex % 2 === 0 ? "normal" : "reverse";
            return (
              <div
                key={categories.join("|")}
                className="technology-orbit-placement"
                style={{
                  "--orbit-diameter": `${(100 * diameter) / 54}%`,
                  "--orbit-mobile-diameter": `${diameter}%`,
                  "--orbit-speed": `${speed}s`,
                  "--orbit-direction": direction,
                } as CSSProperties}
              >
                <div
                  className="technology-orbit-ring"
                  style={{
                    "--orbit-speed": `${speed}s`,
                    "--orbit-direction": direction,
                  } as CSSProperties}
                  role="group"
                  aria-label={`${categories.join(", ")} technologies`}
                >
                  {items.map((technology, itemIndex) => {
                    const angle = (itemIndex * 360) / items.length;
                    const Logo = technology.Icon;
                    const selected = activeTechnology === technology.name;
                    return (
                      <div
                        className="technology-orbit-position"
                        key={technology.name}
                        style={{ "--node-angle": `${angle}deg` } as CSSProperties}
                      >
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                          <div
                            className="technology-orbit-counter-angle"
                            style={{
                              "--node-counter-angle": `${-angle}deg`,
                              "--node-delay": `${groupIndex * 35 + itemIndex * 24}ms`,
                            } as CSSProperties}
                          >
                            <button
                              type="button"
                              className={`technology-node${selected ? " is-selected" : ""}`}
                              aria-label={`${technology.name}, ${technology.category}`}
                              aria-pressed={selected}
                              onClick={() =>
                                setActiveTechnology((current) =>
                                  current === technology.name ? null : technology.name,
                                )
                              }
                            >
                              <span className="grid size-[55%] place-items-center" aria-hidden="true">
                                <Logo className="block size-full flex-none" color={technology.color} />
                              </span>
                              <span className="technology-node-label" aria-hidden="true">
                                <strong>{technology.name}</strong>
                                <small>{technology.category}</small>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
