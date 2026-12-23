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
 * Migration — an original, standalone animated SVG.
 * No dependencies beyond React; Tailwind handles responsive sizing and overflow.
 */
export default function MigrationArt({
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
      <title id={id("title")}>Migration</title>
      <desc id={id("description")}>Data packets travel from a legacy server to a fresh storefront through a controlled transfer bridge.</desc>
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
      <circle cx="320" cy="200" r="130" fill="none" stroke="#72904b" strokeWidth="1" strokeDasharray="4 9" opacity=".65"/>
      <circle cx="320" cy="200" r="141" fill="none" stroke="#465c34" strokeWidth="1" opacity=".45"/>
      <path d="M195 139 C235 139 240 102 280 102 S351 102 391 139" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="4" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M195 139 C235 139 240 102 280 102 S351 102 391 139" dur="4s" begin="-1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4s" begin="-1s" repeatCount="indefinite"/>
        </circle>
      }
      <path d="M195 200 C253 200 268 200 320 200 S368 200 391 200" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="4" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M195 200 C253 200 268 200 320 200 S368 200 391 200" dur="3.5s" begin="-0.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="3.5s" begin="-0.5s" repeatCount="indefinite"/>
        </circle>
      }
      <path d="M195 262 C235 262 240 300 280 300 S351 300 391 262" fill="none" stroke="#72904b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 7" opacity=".72"/>
      {playing &&
        <circle r="4" fill="currentColor" filter={paint("glow")} opacity="0">
          <animateMotion path="M195 262 C235 262 240 300 280 300 S351 300 391 262" dur="4.5s" begin="-2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4.5s" begin="-2s" repeatCount="indefinite"/>
        </circle>
      }
      <g filter={paint("shadow")}>
        <rect x="62" y="105" width="144" height="190" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
        <path d="M63 133 L205 133" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="76" cy="119" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
        <circle cx="87" cy="119" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <circle cx="98" cy="119" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <rect x="148" y="115" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
        <rect x="77" y="150" width="114" height="33" rx="7" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <circle cx="91" cy="166" r="5" fill="#739750" stroke="none" strokeWidth="1" />
        <path d="M105 165 L168 165" fill="none" stroke="#a7bb90" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="77" y="192" width="114" height="33" rx="7" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <circle cx="91" cy="208" r="5" fill="currentColor" stroke="none" strokeWidth="1" />
        <path d="M105 207 L168 207" fill="none" stroke="#a7bb90" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="77" y="234" width="114" height="33" rx="7" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <circle cx="91" cy="250" r="5" fill="#739750" stroke="none" strokeWidth="1" />
        <path d="M105 249 L168 249" fill="none" stroke="#a7bb90" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="388" y="91" width="189" height="213" rx="13" fill={paint("panel")} stroke="#576344" strokeWidth="1.3" />
        <path d="M389 119 L576 119" fill="none" stroke="#576344" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="402" cy="105" r="3" fill="currentColor" stroke="none" strokeWidth="1" />
        <circle cx="413" cy="105" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <circle cx="424" cy="105" r="3" fill="#647550" stroke="none" strokeWidth="1" />
        <rect x="519" y="101" width="42" height="7" rx="4" fill="#46563a" stroke="none" strokeWidth="1.3" />
        <rect x="403" y="134" width="159" height="83" rx="9" fill="#dceac7" stroke="none" strokeWidth="1.3" />
        <rect x="415" y="146" width="60" height="56" rx="7" fill="#a5c47f" stroke="none" strokeWidth="1.3" />
        <path d="M425 182h39m-31-17 8-10 13 14" fill="none" stroke="#48712b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M487 153 L547 153" fill="none" stroke="#53743c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M487 166 L530 166" fill="none" stroke="#53743c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M487 179 L535 179" fill="none" stroke="#53743c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="488" y="191" width="49" height="13" rx="5" fill="currentColor" stroke="none" strokeWidth="1.3" />
        <rect x="404" y="230" width="47" height="43" rx="6" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <rect x="459" y="230" width="47" height="43" rx="6" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
        <rect x="514" y="230" width="47" height="43" rx="6" fill={paint("raised")} stroke="#576344" strokeWidth="1.3" />
      </g>
      <g>
        {playing &&
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="5s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" additive="sum"/>
        }
        <rect x="277" y="166" width="86" height="69" rx="13" fill={paint("raised")} stroke="currentColor" strokeWidth="1.6" />
        <path d="M296 195h49m-12-13 13 13-13 13" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M343 213h-47m12-10-12 10 12 10" fill="none" stroke="#dce9c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(555 295) scale(1)">
        <circle cx="0" cy="0" r="15" fill="#283c1e" stroke="currentColor" strokeWidth="1.5" />
        <path d="M-6 0l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
