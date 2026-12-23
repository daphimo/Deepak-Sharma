"use client";

import { useEffect, useId, useState } from "react";

export interface ArtProps {
  /** Tailwind classes for layout and sizing; illustration is transparent. */
  className?: string;
  /** Accent can be any CSS color. */
  accent?: string;
  /** Turn continuous animation off without losing the illustration. */
  animated?: boolean;
}

/**
 * Growth &amp; Reliability Retainers — an original, standalone animated SVG.
 * No dependencies beyond React; Tailwind handles responsive sizing and overflow.
 */
export default function GrowthReliabilityRetainersArt({
  className = "",
  accent = "#C1FF4C",
  animated = true,
}: ArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (key: string) => `${uid}-${key}`;
  const paint = (key: string) => `url(#${id(key)})`;
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const playing = animated && !reducedMotion;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 400"
      width="640"
      height="400"
      overflow="visible"
      role="img"
      aria-labelledby={`${id("title")} ${id("description")}`}
      className={`block h-auto w-full max-w-full overflow-visible ${className}`}
      style={{ color: accent }}
    >
      <title id={id("title")}>Growth &amp; Reliability Retainers</title>
      <desc id={id("description")}>A compounding growth chart and reliability heartbeat connect to a continuous improvement and maintenance cycle.</desc>
      <defs>
        <linearGradient id={id("panel")} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#303c25" />
          <stop offset="1" stopColor="#171e13" />
        </linearGradient>
        <linearGradient id={id("raised")} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#465638" />
          <stop offset="1" stopColor="#222e1c" />
        </linearGradient>
        <linearGradient id={id("accent")} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="#6eaa35" />
        </linearGradient>
        <radialGradient id={id("ambient")}>
          <stop stopColor="currentColor" stopOpacity=".12" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("fade")}>
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <pattern id={id("grid")} width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#b4d78e" opacity=".25" />
        </pattern>
        <mask id={id("mask")}>
          <ellipse cx="320" cy="200" rx="312" ry="195" fill={paint("fade")} />
        </mask>
        <filter id={id("glow")} x="-130%" y="-130%" width="360%" height="360%">
          <feGaussianBlur stdDeviation="2.3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id={id("shadow")} x="-25%" y="-30%" width="150%" height="185%">
          <feDropShadow dx="0" dy="12" stdDeviation="11" floodColor="#050802" floodOpacity=".48" />
        </filter>
      </defs>
      <ellipse cx="320" cy="201" rx="302" ry="191" fill={paint("ambient")} />
      <rect width="640" height="400" fill={paint("grid")} mask={paint("mask")} />
      <rect x="83" y="66" width="354" height="254" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
      <path d="M84 94 L436 94" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="97" cy="80" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="108" cy="80" r="3" fill="#647550" stroke="none" strokeWidth="1" />
      <circle cx="119" cy="80" r="3" fill="#647550" stroke="none" strokeWidth="1" />
      <rect x="379" y="76" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
      <rect x="100" y="110" width="320" height="137" rx="9" fill="#172414" stroke="none" strokeWidth="1.3" />
      <path d="M115 136 L404 136" fill="none" stroke="#405333" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M115 167 L404 167" fill="none" stroke="#405333" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M115 198 L404 198" fill="none" stroke="#405333" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M115 229 L404 229" fill="none" stroke="#405333" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M115 225L153 213 190 219 225 193 261 198 296 165 332 172 369 129 403 117 L403 229H115Z" fill="#4e712e" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" opacity=".45"/>
      <path d="M115 225L153 213 190 219 225 193 261 198 296 165 332 172 369 129 403 117" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {playing &&
        <circle r="5" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M115 225L153 213 190 219 225 193 261 198 296 165 332 172 369 129 403 117" dur="4.5s" begin="-1.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4.5s" begin="-1.2s" repeatCount="indefinite"/>
        </circle>
      }
      <rect x="100" y="259" width="148" height="45" rx="8" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
      <path d="M113 282h18l12-11 11 21 12-15 13 5h54" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="260" y="259" width="160" height="45" rx="8" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
      <g transform="translate(280 281) scale(0.72)">
        <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
        <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M301 276 L402 276" fill="none" stroke="#9eb78b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M301 287 L373 287" fill="none" stroke="#9eb78b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="5.5s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <circle cx="483" cy="176" r="79" fill="#202f1a" stroke="#576344" strokeWidth="1.7" />
        <circle cx="483" cy="176" r="61" fill="none" stroke="#527537" strokeWidth="9" />
        <path d="M483 115a61 61 0 1 1-58 80" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M424 181l-5 16 16-2" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(483 176) scale(2.1)">
          <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <path d="M437 276 C489 306 540 290 562 247" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="3" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M437 276 C489 306 540 290 562 247" dur="4.2s" begin="-0.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4.2s" begin="-0.6s" repeatCount="indefinite"/>
        </circle>
      }
      <circle cx="483" cy="176" r="80" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".52"/>
      {playing &&
        <circle cx="483" cy="176" r="80" fill="none" stroke="currentColor" strokeWidth="1.5">
          <animate attributeName="r" values="80;96" dur="2.8s" begin="-1.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values=".68;0" dur="2.8s" begin="-1.2s" repeatCount="indefinite"/>
        </circle>
      }
    </svg>
  );
}
