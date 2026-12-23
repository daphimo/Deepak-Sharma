import type Lenis from "lenis";

let activeLenis: Lenis | null = null;
const listeners = new Set<() => void>();

export function getActiveLenis() {
  return activeLenis;
}

export function subscribeToActiveLenis(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function registerActiveLenis(lenis: Lenis) {
  activeLenis = lenis;
  listeners.forEach((listener) => listener());
  return () => {
    if (activeLenis !== lenis) return;
    activeLenis = null;
    listeners.forEach((listener) => listener());
  };
}
