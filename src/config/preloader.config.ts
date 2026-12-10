export const PRELOADER_CONFIG = {
  minimumDisplayDuration: 1200,
  exitDuration: 700,
  reducedMotionExitDuration: 140,
  // If WebGL cannot produce its first frame, reveal the semantic DOM hero and
  // its CSS fallback after this readiness window rather than trapping the page.
  maximumReadinessWaitDuration: 4000,
} as const;
