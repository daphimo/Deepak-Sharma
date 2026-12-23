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
 * Design — an original, standalone animated SVG.
 * No dependencies beyond React; Tailwind handles responsive sizing and overflow.
 */
export default function DesignArt({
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
      <title id={id("title")}>Design</title>
      <desc id={id("description")}>An artboard, mobile design, swatches and animated Bézier path show digital product design.</desc>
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
      <rect x="91" y="71" width="350" height="248" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
      <path d="M92 99 L440 99" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="105" cy="85" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="116" cy="85" r="3" fill="#647550" stroke="none" strokeWidth="1" />
      <circle cx="127" cy="85" r="3" fill="#647550" stroke="none" strokeWidth="1" />
      <rect x="383" y="81" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
      <rect x="108" y="115" width="316" height="185" rx="9" fill="#e9f1dc" stroke="none" strokeWidth="1.3" />
      <rect x="119" y="127" width="126" height="161" rx="6" fill="#b9cfa1" stroke="none" strokeWidth="1.3" />
      <circle cx="183" cy="183" r="44" fill="#779b4d" stroke="none" strokeWidth="1" />
      <path d="M144 236l33-54 19 25 20-35 25 64z" fill="#dce9c6" stroke="#dce9c6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M260 145 L403 145" fill="none" stroke="#466335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M260 162 L367 162" fill="none" stroke="#466335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M260 179 L348 179" fill="none" stroke="#466335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="260" y="208" width="74" height="20" rx="6" fill="#83af4b" stroke="none" strokeWidth="1.3" />
      <rect x="260" y="244" width="140" height="33" rx="6" fill="#cadcb7" stroke="none" strokeWidth="1.3" />
      <rect x="182" y="148" width="20" height="20" rx="3" fill="none" stroke="#527944" strokeWidth="1.4" strokeDasharray="3 3"/>
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="5.7s" begin="-1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="411" y="105" width="110" height="213" rx="17" fill={paint("raised")} stroke="#a8ba94" strokeWidth="2" />
        <rect x="420" y="120" width="92" height="183" rx="10" fill="#dce9c9" stroke="none" strokeWidth="1.3" />
        <rect x="433" y="133" width="65" height="57" rx="7" fill="#96bc6d" stroke="none" strokeWidth="1.3" />
        <path d="M434 201 L489 201" fill="none" stroke="#536e3e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M434 215 L481 215" fill="none" stroke="#536e3e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M434 229 L494 229" fill="none" stroke="#536e3e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="433" y="249" width="65" height="19" rx="6" fill="currentColor" stroke="none" strokeWidth="1.3" />
        <rect x="448" y="293" width="36" height="4" rx="2" fill="#5d7542" stroke="none" strokeWidth="1.3" />
      </g>
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="5s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="58" y="260" width="143" height="72" rx="10" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <rect x="70" y="276" width="23" height="40" rx="5" fill="#C1FF4C" stroke="none" strokeWidth="1.3" />
        <rect x="100" y="276" width="23" height="40" rx="5" fill="#84b64a" stroke="none" strokeWidth="1.3" />
        <rect x="130" y="276" width="23" height="40" rx="5" fill="#d8e7bd" stroke="none" strokeWidth="1.3" />
        <rect x="160" y="276" width="23" height="40" rx="5" fill="#627b4e" stroke="none" strokeWidth="1.3" />
      </g>
      <path d="M101 81C139 24 247 26 284 79S365 126 405 63" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 5"/>
      <path d="M101 81 L139 24" fill="none" stroke="#8fb45c" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M284 79 L247 26" fill="none" stroke="#8fb45c" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="101" cy="81" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="139" cy="24" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="247" cy="26" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="405" cy="63" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="284" cy="79" r="6" fill="#233319" stroke="currentColor" strokeWidth="2" />
      {playing &&
        <circle r="3" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M101 81C139 24 247 26 284 79S365 126 405 63" dur="5s" begin="-1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="5s" begin="-1s" repeatCount="indefinite"/>
        </circle>
      }
    </svg>
  );
}
