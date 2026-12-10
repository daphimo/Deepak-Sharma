let initialPageReady = false;
const readinessListeners = new Set<() => void>();
let portfolioPreloaderComplete = false;
const completionListeners = new Set<() => void>();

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
