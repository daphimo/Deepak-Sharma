import { useId } from "react";

export function LocalWishlistWorkflow({ paused }: { paused: boolean }) {
  const patternId = `wishlist-local-grid-${useId().replaceAll(":", "")}`;
  return (
    <svg
      aria-hidden="true"
      data-paused={paused}
      viewBox="0 0 680 230"
      className="wishlist-local-art h-auto w-full rounded-lg"
    >
      <style>{`@keyframes wishlist-local-flow{to{stroke-dashoffset:-56}}@keyframes wishlist-local-pulse{50%{opacity:.45}}.wishlist-local-art .wishlist-local-flow{stroke-dasharray:5 9;animation:wishlist-local-flow 4s linear infinite}.wishlist-local-art .wishlist-local-pulse{transform-box:fill-box;transform-origin:center;animation:wishlist-local-pulse 3s ease-in-out infinite}.wishlist-local-art[data-paused="true"] .wishlist-local-flow,.wishlist-local-art[data-paused="true"] .wishlist-local-pulse{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.wishlist-local-art .wishlist-local-flow,.wishlist-local-art .wishlist-local-pulse{animation:none}}`}</style>
      <defs>
        <pattern
          id={patternId}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path d="M22 0H0V22" fill="none" stroke="#343830" strokeWidth=".7" />
        </pattern>
      </defs>
      <rect width="680" height="230" rx="10" fill="#11140e" />
      <rect width="680" height="230" rx="10" fill={`url(#${patternId})`} />
      <g fill="#191d15" stroke="#566344">
        <rect x="22" y="77" width="162" height="76" rx="8" />
        <rect x="258" y="77" width="162" height="76" rx="8" />
        <rect x="494" y="77" width="162" height="76" rx="8" />
      </g>
      <g
        fill="none"
        stroke="#c6ff3d"
        strokeWidth="2"
        className="wishlist-local-flow"
      >
        <path d="M184 115H258" />
        <path d="M420 115H494" />
      </g>
      <g
        fill="#f1efe8"
        fontFamily="monospace"
        fontSize="15"
        textAnchor="middle"
      >
        <text x="103" y="109">
          Theme UI
        </text>
        <text x="339" y="109">
          Local storage
        </text>
        <text x="575" y="109">
          Browser
        </text>
      </g>
      <g
        fill="#b5b9ae"
        fontFamily="monospace"
        fontSize="11"
        textAnchor="middle"
      >
        <text x="103" y="130">
          Product handle
        </text>
        <text x="339" y="130">
          Handle list
        </text>
        <text x="575" y="130">
          Same profile
        </text>
      </g>
    </svg>
  );
}
