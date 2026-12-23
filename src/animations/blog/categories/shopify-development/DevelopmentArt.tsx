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
 * Development — an original, standalone animated SVG.
 * No dependencies beyond React; Tailwind handles responsive sizing and overflow.
 */
export default function DevelopmentArt({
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
      <title id={id("title")}>Development</title>
      <desc id={id("description")}>A coding workspace with a responsive preview, animated terminal and build status.</desc>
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
      <path d="M375 164 C430 164 420 105 490 105" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="3" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M375 164 C430 164 420 105 490 105" dur="3s" begin="-1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="3s" begin="-1s" repeatCount="indefinite"/>
        </circle>
      }
      <path d="M374 252 C427 252 410 298 493 298" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="3" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M374 252 C427 252 410 298 493 298" dur="4s" begin="-2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4s" begin="-2s" repeatCount="indefinite"/>
        </circle>
      }
      <g filter={paint("shadow")}>
        <rect x="65" y="74" width="365" height="247" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
        <path d="M66 102 L429 102" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="79" cy="88" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
        <circle cx="90" cy="88" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <circle cx="101" cy="88" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <rect x="372" y="84" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
        <rect x="82" y="118" width="72" height="186" rx="8" fill="#202b1b" stroke="none" strokeWidth="1.3" />
        <path d="M95 136 L136 136" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 158 L127 158" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 180 L136 180" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 202 L127 202" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 224 L136 224" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 246 L127 246" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M95 268 L136 268" fill="none" stroke="#8ba66d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="165" y="118" width="247" height="133" rx="9" fill="#111a10" stroke="none" strokeWidth="1.3" />
        <path d="M200 151l-14 13 14 13m33-26 14 13-14 13m-14-35-9 44" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M267 143 L385 143" fill="none" stroke="#6e9952" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M267 158 L350 158" fill="none" stroke="#6e9952" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M267 173 L370 173" fill="none" stroke="#6e9952" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M267 188 L333 188" fill="none" stroke="#6e9952" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M188 206 L339 206" fill="none" stroke="#b5c6a6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M188 219 L281 219" fill="none" stroke="#b5c6a6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M188 232 L367 232" fill="none" stroke="#b5c6a6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="165" y="261" width="247" height="43" rx="7" fill="#18251a" stroke="none" strokeWidth="1.3" />
        <path d="M177 279l8 8-8 8m16-1h17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M229 281 L355 281" fill="none" stroke="#9cb48a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="365" y="278" width="6" height="14" rx="2" fill="currentColor" stroke="none" strokeWidth="1.3" opacity=".8"/>
      </g>
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="5s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="451" y="62" width="127" height="126" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
        <path d="M452 90 L577 90" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="465" cy="76" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
        <circle cx="476" cy="76" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <circle cx="487" cy="76" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <rect x="520" y="72" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
        <rect x="464" y="102" width="101" height="46" rx="6" fill="#dce9ca" stroke="none" strokeWidth="1.3" />
        <rect x="472" y="112" width="31" height="27" rx="5" fill="#a8c58c" stroke="none" strokeWidth="1.3" />
        <path d="M512 114 L554 114" fill="none" stroke="#526e3a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M512 123 L545 123" fill="none" stroke="#526e3a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M512 132 L540 132" fill="none" stroke="#526e3a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="464" y="157" width="101" height="15" rx="4" fill="#7ba94e" stroke="none" strokeWidth="1.3" />
      </g>
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="6s" begin="-2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="461" y="246" width="117" height="68" rx="12" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <path d="M475 275l10 9-10 9m20 0h22" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(553 280) scale(0.75)">
          <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {playing &&
        <rect x="365" y="278" width="6" height="14" rx="2" fill="currentColor">
          <animate attributeName="opacity" values="1;0;1" dur="1.4s" repeatCount="indefinite"/>
        </rect>
      }
    </svg>
  );
}
