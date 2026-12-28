import { useId } from "react";

export function AccountWishlistWorkflow({ paused }: { paused: boolean }) {
  const patternId = `wishlist-account-grid-${useId().replaceAll(":", "")}`;
  return (
    <svg
      aria-hidden="true"
      data-paused={paused}
      viewBox="0 0 680 230"
      className="wishlist-account-art h-auto w-full rounded-lg"
    >
      <style>{`@keyframes wishlist-account-flow{to{stroke-dashoffset:-56}}.wishlist-account-art .wishlist-account-flow{stroke-dasharray:5 9;animation:wishlist-account-flow 4s linear infinite}.wishlist-account-art[data-paused="true"] .wishlist-account-flow{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.wishlist-account-art .wishlist-account-flow{animation:none}}`}</style>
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
        className="wishlist-account-flow"
      >
        <path d="M184 108H258 M258 123H184" />
        <path d="M420 108H494 M494 123H420" />
      </g>
      <g
        fill="#f1efe8"
        fontFamily="monospace"
        fontSize="15"
        textAnchor="middle"
      >
        <text x="103" y="109">
          Theme sync
        </text>
        <text x="339" y="109">
          App proxy
        </text>
        <text x="575" y="109">
          Metafield
        </text>
      </g>
      <g
        fill="#b5b9ae"
        fontFamily="monospace"
        fontSize="11"
        textAnchor="middle"
      >
        <text x="103" y="138">
          Signed-in UI
        </text>
        <text x="339" y="138">
          Signed request
        </text>
        <text x="575" y="138">
          Customer JSON
        </text>
      </g>
    </svg>
  );
}
