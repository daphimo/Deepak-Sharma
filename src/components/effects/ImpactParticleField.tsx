import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { ParticleStudio } from "./particle-field/engine";
import type { ParticleFieldSettings } from "./particle-field/settings";

const IMPACT_FORMS = [
  { kind: "horizon", seed: 1858858088 },
  { kind: "cosmicWeb", seed: 3294337977 },
  { kind: "lotus", seed: 2034131209 },
  { kind: "armillary", seed: 3295780063 },
  { kind: "vortex", seed: 3229622012 },
] as const;

function getImpactForm(index: number) {
  return IMPACT_FORMS[index] ?? IMPACT_FORMS[0];
}

const SETTINGS: ParticleFieldSettings = {
  count: 28000,
  size: 1.95,
  speed: 0.45,
  opacity: 0.7,
  bloomStrength: 0.35,
  bloomRadius: 0.08,
  bloomThreshold: 0.21,
  colorA: "#ffdddd",
  colorB: "#d9ffd2",
  autorotate: false,
};

type ImpactParticleFieldProps = {
  activeIndex: number;
  enabled?: boolean;
};

export default function ImpactParticleField({ activeIndex, enabled = true }: ImpactParticleFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const studioRef = useRef<ParticleStudio | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const previousIndexRef = useRef(activeIndex);
  const enabledRef = useRef(enabled);
  const inViewRef = useRef(false);
  const playingRef = useRef(false);
  const syncAnimationRef = useRef<() => void>(() => {});
  const initializeStudioRef = useRef<() => void>(() => {});
  const reduceMotion = useReducedMotion();
  const reduceMotionRef = useRef(Boolean(reduceMotion));

  activeIndexRef.current = activeIndex;
  enabledRef.current = enabled;
  reduceMotionRef.current = Boolean(reduceMotion);

  useEffect(() => {
    playingRef.current = enabled && inViewRef.current;
    if (playingRef.current) initializeStudioRef.current();
    syncAnimationRef.current();
  }, [enabled]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let frame = 0;
    let last = performance.now();
    let loading = false;
    let StudioClass: typeof import("./particle-field/engine").ParticleStudio | null = null;
    let studio: ParticleStudio | null = null;

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width && height) {
        studio?.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (disposed || !playingRef.current || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      studio?.renderFrame(dt);
      frame = requestAnimationFrame(tick);
    };

    const syncAnimation = () => {
      const shouldPlay = !disposed && Boolean(studio) && playingRef.current && !document.hidden;
      if (shouldPlay && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!shouldPlay && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    syncAnimationRef.current = syncAnimation;

    const mountStudio = (Studio: typeof import("./particle-field/engine").ParticleStudio) => {
      if (disposed || studio || !inViewRef.current || !enabledRef.current) return;

      try {
        studio = new Studio(canvas, {
          ...SETTINGS,
          speed: reduceMotionRef.current ? 0.12 : SETTINGS.speed,
        });
        studioRef.current = studio;
        resize();
        const form = getImpactForm(activeIndexRef.current);
        void studio.showForm(form.kind, form.seed, "gather").catch(() => {});
        syncAnimation();
      } catch {
        try {
          studio?.dispose();
        } catch {
          // Preserve the empty-canvas fallback if renderer cleanup also fails.
        }
        studio = null;
        studioRef.current = null;
      }
    };

    const initializeStudio = () => {
      if (disposed || !inViewRef.current || !enabledRef.current || studio || loading) return;
      if (StudioClass) {
        mountStudio(StudioClass);
        return;
      }

      loading = true;
      void import("./particle-field/engine")
        .then(({ ParticleStudio: Studio }) => {
          if (disposed) return;
          StudioClass = Studio;
          mountStudio(Studio);
        })
        .catch(() => {
          // Leave the reserved visual slot empty if WebGL or the renderer is unavailable.
        })
        .finally(() => {
          loading = false;
        });
    };
    initializeStudioRef.current = initializeStudio;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inViewRef.current = Boolean(entry?.isIntersecting);
      playingRef.current = inViewRef.current && enabledRef.current;
      if (playingRef.current) initializeStudio();
      syncAnimation();
    }, { threshold: 0.01 });
    intersectionObserver.observe(container);

    const onVisibilityChange = () => syncAnimation();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      disposed = true;
      initializeStudioRef.current = () => {};
      cancelAnimationFrame(frame);
      syncAnimationRef.current = () => {};
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      studio?.dispose();
      studioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (previousIndexRef.current === activeIndex) return;
    previousIndexRef.current = activeIndex;
    const form = getImpactForm(activeIndex);
    if (studioRef.current) void studioRef.current.showForm(form.kind, form.seed, "morph");
  }, [activeIndex]);

  return (
    <div ref={containerRef} className="impact-particle-field">
      <canvas ref={canvasRef} className="impact-particle-canvas" aria-hidden="true" />
    </div>
  );
}
