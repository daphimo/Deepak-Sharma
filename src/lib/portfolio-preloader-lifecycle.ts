let initialPageReady = false;
const readinessListeners = new Set<() => void>();
let portfolioPreloaderComplete = false;
const completionListeners = new Set<() => void>();

/** Lightweight lifecycle diagnostics for local development only. */
export function logHomepageStartupDiagnostic(event: string, detail?: Record<string, unknown>) {
  if (!import.meta.env.DEV || typeof window === "undefined") return;
  console.debug("[homepage-startup]", event, {
    elapsedMs: Math.round(performance.now()),
    ...detail,
  });
}

export function markInitialPageReady() {
  if (initialPageReady) return;

  initialPageReady = true;
  readinessListeners.forEach((listener) => listener());
  readinessListeners.clear();
}

export function subscribeToInitialPageReady(listener: () => void) {
  if (initialPageReady) {
    listener();
    return () => undefined;
  }

  readinessListeners.add(listener);
  return () => readinessListeners.delete(listener);
}

export function notifyPortfolioPreloaderComplete() {
  if (portfolioPreloaderComplete) return;
  portfolioPreloaderComplete = true;
  logHomepageStartupDiagnostic("preloader completion signaled", { listeners: completionListeners.size });
  completionListeners.forEach((listener) => listener());
  completionListeners.clear();
}

export function subscribeToPortfolioPreloaderComplete(listener: () => void) {
  if (portfolioPreloaderComplete) {
    listener();
    return () => undefined;
  }

  completionListeners.add(listener);
  return () => completionListeners.delete(listener);
}
