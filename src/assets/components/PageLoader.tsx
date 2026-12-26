export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] w-full place-items-center bg-[#0b0c0b] px-6 py-16 text-[#f5f5f2]" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm text-white/70">
        <span className="size-4 animate-spin rounded-full border-2 border-white/20 border-t-[#c6ff3d] motion-reduce:animate-none" aria-hidden="true" />
        <span>Loading page…</span>
      </div>
    </div>
  );
}
