import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["files/favicon.ico", "robots.txt"],
      manifest: {
        name: "Deepak Sharma Portfolio",
        short_name: "DeepakSharma",
        description:
          "Deepak Sharma is a fullstack developer building modern web applications and ecommerce solutions with React, Node.js, Shopify, WordPress, and headless technologies.",
        theme_color: "#000000",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/files/logo192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/files/logo512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        // Navigation HTML is deliberately not cached so prerendered pages stay current.
        globIgnores: [
          "**/index.html",
          "**/GlobeBackgroundDesktop-*.js",
          "**/three-*.js",
          "**/three.module-*.js",
          "**/Environment-*.js",
        ],
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.codenirmata\.com\/.*$/,
            handler: "NetworkFirst",
            options: {
              cacheName: "api-cache",
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 24 * 60 * 60, // 1 day
              },
              networkTimeoutSeconds: 10,
            },
          },
          // Image caching
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif)$/,
            handler: "NetworkFirst",
            options: {
              cacheName: "image-cache-v2",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
              },
              networkTimeoutSeconds: 3,
            },
          },
          // Optional: Google Fonts caching
          {
            urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year
              },
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    clearMocks: true,
    restoreMocks: true,
  },
  build: {
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          supabase: ["@supabase/supabase-js"],
          editor: ["quill"],
        },
      },
    },
  },
});
