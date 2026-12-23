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
 * Conversion Rate Optimization (CRO) — an original, standalone animated SVG.
 * No dependencies beyond React; Tailwind handles responsive sizing and overflow.
 */
export default function ConversionRateOptimizationArt({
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
      <title id={id("title")}>Conversion Rate Optimization (CRO)</title>
      <desc id={id("description")}>Visitors move through a conversion funnel into a checkout success signal and uplift chart.</desc>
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
      <circle cx="252" cy="200" r="126" fill="none" stroke="#72904b" strokeWidth="1" strokeDasharray="4 9" opacity=".65"/>
      <circle cx="252" cy="200" r="137" fill="none" stroke="#465c34" strokeWidth="1" opacity=".45"/>
      <path d="M95 84H405L356 145H144Z" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M144 154H356L314 210H186Z" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M186 220H314L284 275H216Z" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M216 285H284L268 315H232Z" fill={paint("accent")} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="178" cy="113" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="218" cy="113" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="258" cy="113" r="8" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="298" cy="113" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="338" cy="113" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="220" cy="181" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="250" cy="181" r="8" fill="currentColor" stroke="none" strokeWidth="1" />
      <circle cx="280" cy="181" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="237" cy="248" r="8" fill="#dce9c9" stroke="none" strokeWidth="1" />
      <circle cx="263" cy="248" r="8" fill="currentColor" stroke="none" strokeWidth="1" />
      <path d="M250 85V319" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="4" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M250 85V319" dur="4.2s" begin="-1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4.2s" begin="-1s" repeatCount="indefinite"/>
        </circle>
      }
      <g transform="translate(250 341) scale(1.3)">
        <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
        <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M268 341 C347 341 365 275 420 275" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="3" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M268 341 C347 341 365 275 420 275" dur="3.8s" begin="-0.7s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="3.8s" begin="-0.7s" repeatCount="indefinite"/>
        </circle>
      }
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="5.5s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="417" y="112" width="147" height="158" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
        <path d="M418 140 L563 140" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="431" cy="126" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
        <circle cx="442" cy="126" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <circle cx="453" cy="126" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <rect x="506" y="122" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
        <path d="M435 231H548M435 231V151" fill="none" stroke="#82916d" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="446" y="208" width="11" height="16" rx="3" fill="#70964a" stroke="none" strokeWidth="1.3" />
        <rect x="465" y="198" width="11" height="26" rx="3" fill="#70964a" stroke="none" strokeWidth="1.3" />
        <rect x="484" y="206" width="11" height="18" rx="3" fill="#70964a" stroke="none" strokeWidth="1.3" />
        <rect x="503" y="181" width="11" height="43" rx="3" fill="#70964a" stroke="none" strokeWidth="1.3" />
        <rect x="522" y="166" width="11" height="58" rx="3" fill="currentColor" stroke="none" strokeWidth="1.3" />
        <path d="M444 188l20-15 20 7 19-28 20-9" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="523" cy="143" r="4" fill="currentColor" stroke="none" strokeWidth="1" />
        <g transform="translate(546 128) scale(0.7)">
          <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
