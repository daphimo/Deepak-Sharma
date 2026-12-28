import { useId } from "react";

type WishlistAppArchitectureProps = { paused: boolean };

export function WishlistAppArchitecture({ paused }: WishlistAppArchitectureProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`wishlist-app-architecture${paused ? " is-paused" : ""}`}
      viewBox="0 0 760 260"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
    >
      <title id={`${id}-title`}>Wishlist app request flow</title>
      <desc id={`${id}-description`}>A storefront sends a signed app proxy request to the Node.js app, which validates it and reads or writes the customer wishlist metafield through Shopify.</desc>
      <defs>
        <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8" fill="none" stroke="#c6ff3d" strokeWidth="1.5" /></marker>
      </defs>
      <rect x="12" y="40" width="170" height="150" rx="16" fill="#171a15" stroke="#4a5041" />
      <rect x="295" y="40" width="170" height="150" rx="16" fill="#171a15" stroke="#c6ff3d" />
      <rect x="578" y="40" width="170" height="150" rx="16" fill="#171a15" stroke="#4a5041" />
      <text x="97" y="88" textAnchor="middle" fill="#f1efe8" fontSize="16">Storefront</text>
      <text x="97" y="116" textAnchor="middle" fill="#a9ad9e" fontSize="12">Theme + customer</text>
      <text x="380" y="88" textAnchor="middle" fill="#f1efe8" fontSize="16">Node.js app</text>
      <text x="380" y="116" textAnchor="middle" fill="#a9ad9e" fontSize="12">Validate + authorize</text>
      <text x="663" y="88" textAnchor="middle" fill="#f1efe8" fontSize="16">Shopify Admin API</text>
      <text x="663" y="116" textAnchor="middle" fill="#a9ad9e" fontSize="12">Customer metafield</text>
      <path className="request-path" d="M182 105H287" fill="none" stroke="#c6ff3d" strokeWidth="2" strokeDasharray="7 7" markerEnd={`url(#${id}-arrow)`} />
      <path className="request-path reverse" d="M465 105H570" fill="none" stroke="#c6ff3d" strokeWidth="2" strokeDasharray="7 7" markerEnd={`url(#${id}-arrow)`} />
      <text x="234" y="143" textAnchor="middle" fill="#a9ad9e" fontSize="11">Signed proxy</text>
      <text x="517" y="143" textAnchor="middle" fill="#a9ad9e" fontSize="11">Read / compare / write</text>
      <text x="380" y="226" textAnchor="middle" fill="#a9ad9e" fontSize="11">Identity comes from the verified proxy context, not browser input</text>
      <style>{`
        .wishlist-app-architecture .request-path { animation: wishlist-app-flow 1.8s linear infinite; }
        .wishlist-app-architecture .request-path.reverse { animation-direction: reverse; }
        .wishlist-app-architecture.is-paused .request-path { animation-play-state: paused; }
        @keyframes wishlist-app-flow { to { stroke-dashoffset: -28; } }
        @media (prefers-reduced-motion: reduce) { .wishlist-app-architecture .request-path { animation: none; } }
      `}</style>
    </svg>
  );
}
