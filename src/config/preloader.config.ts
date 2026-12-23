export const PRELOADER_CONFIG = {
  minimumDisplayDuration: 600,
  exitDuration: 400,
  reducedMotionExitDuration: 140,
  // If WebGL cannot produce its first frame, reveal the semantic DOM hero and
  // its CSS fallback after this readiness window rather than trapping the page.
  maximumReadinessWaitDuration: 1000,
} as const;
