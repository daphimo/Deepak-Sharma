import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled):not([aria-disabled='true'])",
  "[role='button']:not([aria-disabled='true'])",
  "[role='link']:not([aria-disabled='true'])",
  "[data-cursor='interactive']",
].join(",");

const TEXT_ENTRY_SELECTOR = [
  "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio'])",
  "textarea",
  "[contenteditable='true']",
].join(",");

/** A single, delegated cursor follower for fine-pointer devices. */
export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const dotPositionRef = useRef<HTMLSpanElement>(null);
  const ringPositionRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dotPosition = dotPositionRef.current;
    const ringPosition = ringPositionRef.current;
    const ring = ringRef.current;
    const layer = layerRef.current;
    if (!dotPosition || !ringPosition || !ring || !layer) return;

    document.documentElement.classList.add("has-cursor-follower");

    let targetX = 0;
    let targetY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let initialized = false;
    let frame = 0;
    let isInteractive = false;

    const setInteractive = (target: EventTarget | null) => {
      const element = target instanceof Element ? target.closest(INTERACTIVE_SELECTOR) : null;
      const isTextEntry = target instanceof Element && Boolean(target.closest(TEXT_ENTRY_SELECTOR));
      const nextInteractive = !isTextEntry && Boolean(element);
      if (nextInteractive !== isInteractive) {
        isInteractive = nextInteractive;
        ring.dataset.interactive = String(isInteractive);
      }
      ring.dataset.textEntry = String(isTextEntry);
      layer.dataset.textEntry = String(isTextEntry);
    };

    const animate = () => {
      dotX += (targetX - dotX) * 0.38;
      dotY += (targetY - dotY) * 0.38;
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      dotPosition.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      if (Math.abs(targetX - dotX) > 0.12 || Math.abs(targetY - dotY) > 0.12 || Math.abs(targetX - ringX) > 0.12 || Math.abs(targetY - ringY) > 0.12) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!initialized) {
        dotX = ringX = targetX;
        dotY = ringY = targetY;
        initialized = true;
        dotPosition.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
        ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      ring.dataset.visible = "true";
      setInteractive(event.target);
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const onPointerOver = (event: PointerEvent) => setInteractive(event.target);
    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget instanceof Node) setInteractive(event.relatedTarget);
      else {
        setInteractive(null);
        ring.dataset.visible = "false";
      }
    };
    const onWindowBlur = () => {
      ring.dataset.visible = "false";
      setInteractive(null);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("blur", onWindowBlur);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", onWindowBlur);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor-follower");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} className="cursor-follower-layer" data-text-entry="false" aria-hidden="true">
      <span ref={dotPositionRef} className="cursor-follower-dot-position"><span className="cursor-follower-dot" /></span>
      <span ref={ringPositionRef} className="cursor-follower-ring-position">
        <span ref={ringRef} className="cursor-follower-ring" data-visible="false" data-interactive="false" data-text-entry="false" />
      </span>
    </div>
  );
}
