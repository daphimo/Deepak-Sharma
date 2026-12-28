import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

const appBuildId = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12)
  || process.env.VERCEL_DEPLOYMENT_ID
  || process.env.GITHUB_SHA?.slice(0, 12)
  || process.env.BUILD_ID
  || "local";

export default defineConfig({
  define: { __PORTFOLIO_BUILD_ID__: JSON.stringify(appBuildId) },
  optimizeDeps: {
    // These dependencies sit behind lazy routes or a lazy WebGL engine. Pre-bundle
    // them on startup so Vite does not replace the optimizer graph mid-navigation.
    include: [
      "react-dom/client",
      "react-router-dom",
      "lucide-react",
      "framer-motion",
      "clsx",
      "tailwind-merge",
      "@vercel/speed-insights/react",
      "swiper/modules",
      "swiper/react",
      "@react-three/fiber",
      "@react-three/drei",
      "lenis/react",
      "motion/react",
      "topojson-client",
      "d3",
      "@supabase/supabase-js",
      "react-icons/fa",
      "react-icons/si",
      "react-icons/hi",
      "react-icons/md",
      "react-icons/ri",
      "react-icons/tb",
      "gsap",
      "gsap/ScrollTrigger",
      "three",
      "three/examples/jsm/controls/OrbitControls.js",
      "three/examples/jsm/postprocessing/EffectComposer.js",
      "three/examples/jsm/postprocessing/RenderPass.js",
      "three/examples/jsm/postprocessing/UnrealBloomPass.js",
      "three/examples/jsm/postprocessing/ShaderPass.js",
      "three/examples/jsm/postprocessing/OutputPass.js",
    ],
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.ts",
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
      injectManifest: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        // Navigation HTML stays network-fresh, including all admin routes.
        globIgnores: [
          "**/index.html",
          "**/GlobeBackgroundDesktop-*.js",
          "**/three-*.js",
          "**/three.module-*.js",
          "**/Environment-*.js",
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
