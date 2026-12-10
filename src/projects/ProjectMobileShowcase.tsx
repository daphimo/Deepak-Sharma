import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { safeImageUrl } from "../lib/portfolio-urls";
import type { ProjectMetric } from "../lib/project-metrics";
import { PROJECT_FEATURES, type ProjectFeature } from "../lib/project-features";

gsap.registerPlugin(ScrollTrigger);

type PositionedProjectFeature = ProjectFeature & {
  index: number;
  title: string;
  subtitle: string;
};

const SVG_SIZE = 1000;

function getConnectorGeometry(
  feature: PositionedProjectFeature,
  frame: DOMRect,
  metric: DOMRect,
  phone: DOMRect,
) {
  const leftSide = feature.connector.direction === "left-to-device";
  const row = { top: 0, middle: 1, bottom: 2 }[feature.verticalPosition];
  const toSvgX = (x: number) => ((x - frame.left) / frame.width) * SVG_SIZE;
  const toSvgY = (y: number) => ((y - frame.top) / frame.height) * SVG_SIZE;
  const metricY = metric.top + Math.min(24, metric.height / 2);
  const phoneY = phone.top + phone.height * [0.18, 0.5, 0.82][row];
  const dotX = leftSide ? metric.right + 14 : metric.left - 14;
  const dotY = toSvgY(metricY);
  const phoneX = toSvgX(leftSide ? phone.left : phone.right);
  const dot = toSvgX(dotX);
  const targetY = toSvgY(phoneY);
  const innerX = dot + (leftSide ? 18 : -18);
  const elbowX = dot + (leftSide ? 36 : -36);
  const d = leftSide
    ? `M ${dot} ${dotY} H ${innerX} L ${elbowX} ${targetY} H ${phoneX}`
    : `M ${phoneX} ${targetY} H ${elbowX} L ${innerX} ${dotY} H ${dot}`;

  return { d, dotX: dot, dotY };
}

function FeatureCallout({ feature }: { feature: PositionedProjectFeature }) {
  return (
    <article
      data-feature
      data-position={feature.index}
      className={`project-feature project-feature-${feature.position} project-feature-${feature.verticalPosition}`}
    >
      <p className="project-feature-title">{feature.title}</p>
      <p data-metric-label className="project-feature-subtitle">{feature.subtitle}</p>
    </article>
  );
}

type Props = {
  projectName: string;
  mobilePreviewImage?: string | null;
  metrics?: readonly ProjectMetric[];
};

function DraggableScreenshot({ projectName, image }: { projectName: string; image?: string | null }) {
  const imageUrl = safeImageUrl(image);
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ pointerId: number; startY: number; scrollTop: number } | null>(null);
  const [imageState, setImageState] = useState<"loading" | "loaded" | "missing" | "failed">(imageUrl ? "loading" : "missing");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setImageState(imageUrl ? "loading" : "missing");
    if (!imageUrl) return;
    const currentImage = imageRef.current;
    if (currentImage?.complete) setImageState(currentImage.naturalWidth > 0 ? "loaded" : "failed");
  }, [imageUrl]);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0 || imageState !== "loaded") return;
    dragRef.current = { pointerId: event.pointerId, startY: event.clientY, scrollTop: event.currentTarget.scrollTop };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.currentTarget.scrollTop = drag.scrollTop - (event.clientY - drag.startY);
  };
  const stopDrag = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const statusMessage = imageState === "missing"
    ? "Full-page mobile screenshot not configured yet."
    : "This preview screenshot could not be loaded.";

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-[#090a0a]">
      <div
        ref={viewportRef}
        data-lenis-prevent
        data-phone-preview-scroll
        role="region"
        aria-label={`${projectName} full-page mobile screenshot. Scroll or drag to explore.`}
        tabIndex={0}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onDragStart={(event) => event.preventDefault()}
        className={`project-phone-screen absolute inset-0 overflow-y-auto overflow-x-hidden pt-7 ${imageState === "loaded" ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"}`}
      >
        {imageUrl && imageState !== "failed" && <img ref={imageRef} src={imageUrl} alt={`${projectName} full-page website screenshot`} loading="lazy" draggable={false} onLoad={() => setImageState("loaded")} onError={() => setImageState("failed")} className="project-phone-preview-image pointer-events-none block h-auto w-full max-w-full select-none" />}
        {(imageState === "missing" || imageState === "failed") && <div role="status" className="grid min-h-full place-items-center px-5 py-8 text-center text-[10px] leading-5 text-white/45"><span>{statusMessage}</span></div>}
      </div>

      {imageState === "loading" && <div role="status" className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-[#090a0a] text-[10px] text-white/45"><span className="flex items-center gap-2"><span className="size-3 animate-spin rounded-full border border-white/20 border-t-[#c6ff3d] motion-reduce:animate-none" />Loading preview screenshot</span></div>}

      <div aria-hidden="true" className="project-phone-camera pointer-events-none absolute left-1/2 top-[7px] z-20 flex -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-white/[.08] bg-[#020303] shadow-[0_1px_2px_#000]">
        <span className="h-1 w-7 rounded-full bg-[#202321]" /><span className="size-1.5 rounded-full bg-[#0c1420] ring-1 ring-[#26313d]" />
      </div>
    </div>
  );
}

export default function ProjectMobileShowcase({ projectName, mobilePreviewImage, metrics }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const featureList = useMemo<PositionedProjectFeature[]>(() => PROJECT_FEATURES.map((feature, index) => ({
    ...feature,
    index,
    title: metrics?.[index]?.title.trim() || feature.title,
    subtitle: metrics?.[index]?.description.trim() || feature.subtitle,
  })), [metrics]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const frame = section.querySelector<HTMLElement>("[data-showcase-frame]");
        const phone = frame?.querySelector<HTMLElement>("[data-showcase-phone]");
        if (!frame || !phone) return;
        const paths = gsap.utils.toArray<SVGPathElement>(frame.querySelectorAll("[data-connector]"));
        const endpoints = gsap.utils.toArray<SVGCircleElement>(frame.querySelectorAll("[data-endpoint]"));
        const metricElements = gsap.utils.toArray<HTMLElement>(frame.querySelectorAll("[data-feature]"));
        const pathByPosition = new Map(paths.map((path) => [Number(path.dataset.position), path]));
        const endpointByPosition = new Map(endpoints.map((endpoint) => [Number(endpoint.dataset.position), endpoint]));
        const metricByPosition = new Map(metricElements.map((metric) => [Number(metric.dataset.position), metric]));
        const updateConnectorGeometry = () => {
          const frameRect = frame.getBoundingClientRect();
          const phoneRect = phone.getBoundingClientRect();
          paths.forEach((path) => {
          const position = Number(path.dataset.position);
          const metric = metricByPosition.get(position);
          const endpoint = endpointByPosition.get(position);
          if (!metric || !endpoint) return;
          const feature = featureList[position];
          if (!feature) return;
          const geometry = getConnectorGeometry(feature, frameRect, metric.getBoundingClientRect(), phoneRect);
          path.setAttribute("d", geometry.d);
          endpoint.setAttribute("cx", String(geometry.dotX));
          endpoint.setAttribute("cy", String(geometry.dotY));
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 });
          });
        };
        updateConnectorGeometry();
        gsap.set(endpoints, { autoAlpha: 0, scale: 0, transformOrigin: "center" });
        metricElements.forEach((metric, index) => gsap.set(metric, {
          autoAlpha: 0,
          x: index % 2 === 0 ? -16 : 16,
          y: index < 2 ? 8 : index > 3 ? -8 : 0,
          filter: "blur(4px)",
        }));
        const metricLabels = metricElements.map((metric) => metric.querySelector<HTMLElement>("[data-metric-label]")).filter((label): label is HTMLElement => Boolean(label));
        gsap.set(metricLabels, { autoAlpha: 0, y: 5 });

        // The long runway is natural document flow. Its sticky frame enters from
        // below, sticks only for the metric sequence, then releases at the
        // runway boundary and travels upward with the document.
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 5.4)}`,
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });
        featureList.forEach((feature, order) => {
          const position = feature.index;
          const path = pathByPosition.get(position);
          const endpoint = endpointByPosition.get(position);
          const element = metricByPosition.get(position);
          if (!path || !endpoint || !element) return;
          const stage = order * 0.88;
          timeline.to(path, { opacity: 1, duration: 0.01, ease: "none" }, stage);
          timeline.to(path, { strokeDashoffset: 0, duration: 0.48, ease: "power2.inOut" }, stage);
          timeline.to(endpoint, { autoAlpha: 1, scale: 1, duration: 0.14, ease: "power2.out" }, stage + 0.44);
          timeline.to(element, { autoAlpha: 1, x: 0, y: 0, filter: "blur(0px)", duration: 0.34, ease: "power3.out" }, stage + 0.48);
          const label = element.querySelector<HTMLElement>("[data-metric-label]");
          if (label) timeline.to(label, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" }, stage + 0.66);
        });

        const refresh = () => ScrollTrigger.refresh();
        const observer = new ResizeObserver(() => {
          updateConnectorGeometry();
          refresh();
        });
        observer.observe(section);
        window.addEventListener("load", refresh, { once: true });
        document.addEventListener("load", refresh, true);
        const refreshFrame = window.requestAnimationFrame(refresh);
        return () => {
          observer.disconnect();
          window.removeEventListener("load", refresh);
          document.removeEventListener("load", refresh, true);
          window.cancelAnimationFrame(refreshFrame);
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (!featureList.length) return;
        const metricElements = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-feature]"));
        const reveal = gsap.fromTo(metricElements, { autoAlpha: 0, y: 12 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: { trigger: section.querySelector("[data-feature-layout]"), start: "top 84%", once: true },
        });
        return () => reveal.scrollTrigger?.kill();
      });
      return () => media.revert();
    }, section);

    return () => ctx.revert();
  }, [featureList]);

  return (
    <section ref={sectionRef} data-project-mobile-showcase className="project-mobile-showcase relative isolate border-y border-white/[.07] bg-[#0d0f0e]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,#ffffff05,transparent_48%)]" />
      <header className="relative z-30 mx-auto w-full max-w-[1440px] px-5 pb-3 pt-6 text-center sm:pt-9 md:pb-7 md:pt-10">
        <p className="font-mono text-[9px] uppercase tracking-[.24em] text-[#c6ff3d]/80">Responsive experience</p>
        <p className="mt-2 text-[11px] text-white/50">{projectName} <span className="px-1.5 text-white/20">/</span> interactive mobile preview</p>
      </header>

      <div className="project-showcase-runway">
        <div data-showcase-frame className="project-showcase-frame">
          <svg aria-hidden="true" className="project-feature-connectors" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            {featureList.map((feature) => <g key={`connector-${feature.id}`}>
              <path data-connector data-position={feature.index} className={`project-feature-connector project-feature-connector-${feature.connector.tone}`} d="" fill="none" vectorEffect="non-scaling-stroke" />
              <circle data-endpoint data-position={feature.index} className="project-feature-dot" cx="0" cy="0" r="3.5" />
            </g>)}
          </svg>

          <div className="project-showcase-device">
            <div data-showcase-phone className="project-phone relative aspect-[.51] rounded-[2.6rem] border border-[#515653]/45 bg-[linear-gradient(145deg,#252927_0%,#111312_18%,#070808_54%,#202321_100%)] p-[4px] shadow-[0_24px_65px_#0008,inset_0_0_0_1px_#ffffff0b]">
              <span aria-hidden="true" className="project-phone-button project-phone-button-left-one" /><span aria-hidden="true" className="project-phone-button project-phone-button-left-two" /><span aria-hidden="true" className="project-phone-button project-phone-button-right" />
              <div className="project-phone-inner relative h-full w-full overflow-hidden rounded-[2.35rem] border border-black bg-[#030404] p-[2px]">
                <DraggableScreenshot projectName={projectName} image={mobilePreviewImage} />
              </div>
            </div>
          </div>

          <div data-feature-layout className="project-feature-layout">
            {featureList.map((feature) => <FeatureCallout key={feature.id} feature={feature} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
