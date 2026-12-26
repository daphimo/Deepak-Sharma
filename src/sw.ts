// A waiting worker must ignore SKIP_WAITING messages. Tabs running the legacy
// autoUpdate bundle send that message automatically; accepting it would
// recreate the production reload loop during migration.
import { cleanupOutdatedCaches, precacheAndRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { ExpirationPlugin } from "workbox-expiration";
import { CacheFirst, NetworkFirst } from "workbox-strategies";

type PortfolioWorkerEvent = {
  data?: { type?: string };
  waitUntil: (promise: Promise<unknown>) => void;
};
type PortfolioWorker = {
  addEventListener: (type: "message" | "activate", listener: (event: PortfolioWorkerEvent) => void) => void;
  skipWaiting: () => Promise<void>;
  clients: { claim: () => Promise<void> };
};
const worker = self as unknown as PortfolioWorker;

worker.addEventListener("message", (event) => {
  // Deliberately accept only our namespaced update signal, never generic
  // SKIP_WAITING messages sent by already-open legacy tabs.
  if (event.data?.type === "PORTFOLIO_ACTIVATE_UPDATE") {
    event.waitUntil(worker.skipWaiting());
  }
});

worker.addEventListener("activate", (event) => {
  event.waitUntil(worker.clients.claim());
});

// @ts-expect-error Workbox injects this manifest symbol into the service worker build.
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

registerRoute(
  /^https:\/\/api\.codenirmata\.com\/.*$/,
  new NetworkFirst({
    cacheName: "api-cache",
    networkTimeoutSeconds: 10,
    plugins: [new ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 24 * 60 * 60 })],
  }),
);

registerRoute(
  /\.(?:png|jpg|jpeg|svg|gif)$/,
  new NetworkFirst({
    cacheName: "image-cache-v2",
    networkTimeoutSeconds: 3,
    plugins: [new ExpirationPlugin({ maxEntries: 60, maxAgeSeconds: 30 * 24 * 60 * 60 })],
  }),
);

registerRoute(
  /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*$/i,
  new CacheFirst({
    cacheName: "google-fonts-cache",
    plugins: [new ExpirationPlugin({ maxEntries: 20, maxAgeSeconds: 365 * 24 * 60 * 60 })],
  }),
);
