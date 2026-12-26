export default function CertificatePaginationIcon({ className = "", size = 24, strokeWidth = 1.7 }: { className?: string; size?: number; strokeWidth?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3.75h9l4 4v8.5" />
      <path d="M15 3.75v4h4" />
      <path d="M6 3.75h-.5a2 2 0 0 0-2 2v12.5a2 2 0 0 0 2 2h6" />
      <path d="M7.5 11h6M7.5 14h4" />
      <circle cx="17" cy="17" r="3.25" />
      <path d="m15.2 19.7-.4 2.1 2.2-1.2 2.2 1.2-.4-2.1" />
    </svg>
  );
}
