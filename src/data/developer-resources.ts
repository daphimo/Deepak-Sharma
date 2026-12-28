export const DEVELOPER_RESOURCES = {
  liquidSections: {
    path: "/resources/shopify-liquid-sections",
    title: "Free Shopify Liquid Sections | CodeNirmata",
    description: "Explore three original Shopify Liquid sections with editable settings, responsive browser previews, accessible patterns, source code and installation notes.",
    reviewedOn: "2026-12-28",
    version: "0.1.0",
    compatibility: "Intended for Online Store 2.0 JSON-template themes; no specific theme has been tested.",
    license: "The original section files carry a scoped MIT license; the project and third-party assets are not covered.",
    sections: [
      { id: "responsive-image-text", title: "Responsive image with text", description: "Place a merchant-uploaded image beside editable heading and rich text content.", sourcePath: "../resources/liquid/responsive-image-text.liquid", download: "/resources/shopify-liquid-sections/responsive-image-text.liquid", preview: "image-text", features: ["Responsive image output", "Optional link", "Scoped settings and styles"], settings: ["Image and image description", "Heading and rich text", "Optional link label and URL", "Image side and text alignment", "Background and text colors", "Top and bottom spacing"], install: "Back up the theme, add a uniquely named file in sections, paste this source, save, and add it to a suitable JSON template in the theme editor.", testEvidence: "Shopify Theme Check passed for the section files in a temporary theme fixture. Real Dawn storefront compatibility testing remains pending." },
      { id: "faq-accordion", title: "Accessible FAQ accordion", description: "Use native details and summary elements for keyboard-operable disclosure that also works without JavaScript.", sourcePath: "../resources/liquid/faq-accordion.liquid", download: "/resources/shopify-liquid-sections/faq-accordion.liquid", preview: "faq", features: ["Native details/summary", "Theme editor question blocks", "No section JavaScript"], settings: ["Heading and introduction", "Question and rich text answer blocks", "Background and text colors", "Top and bottom spacing"], install: "Back up the theme, add a uniquely named file in sections, paste this source, save, and add it to a suitable JSON template in the theme editor.", testEvidence: "Shopify Theme Check passed for the section files in a temporary theme fixture. Real Dawn storefront compatibility testing remains pending." },
      { id: "feature-grid", title: "Benefits and features grid", description: "Arrange editable feature blocks with an optional merchant-selected image or decorative icon.", sourcePath: "../resources/liquid/feature-grid.liquid", download: "/resources/shopify-liquid-sections/feature-grid.liquid", preview: "features", features: ["Two to four desktop columns", "Optional merchant images", "Responsive mobile layout"], settings: ["Heading and introduction", "Two to four desktop columns", "Image, optional description, heading and text per block", "Background and text colors", "Top and bottom spacing"], install: "Back up the theme, add a uniquely named file in sections, paste this source, save, and add it to a suitable JSON template in the theme editor.", testEvidence: "Shopify Theme Check passed for the section files in a temporary theme fixture. Real Dawn storefront compatibility testing remains pending." },
    ],
  },
  redirectValidator: {
    path: "/resources/shopify-redirect-validator",
    title: "Free Shopify Redirect Validator & Migration CSV Tool | CodeNirmata",
    description: "Check a Shopify redirect CSV locally for malformed rows, duplicate mappings, conflicts, chains and loops. Your mapping data stays in your browser.",
    reviewedOn: "2026-12-28",
    version: "0.1.0",
    license: "MIT applies only to the offline CLI and its analyzer source dependency; the website UI and project are not covered.",
    networkContract: "Browser analysis is static and local-only. The companion Node CLI is offline-only; live HTTP checking is not implemented.",
  },
  wishlistApp: {
    path: "/resources/free-code/wishlist-app",
    title: "Wishlist App | CodeNirmata",
    description: "Set up the Shopify backend for account-linked wishlists, review its signed app-proxy API and configure customer metafield storage.",
    repository: "https://github.com/daphimo/wishlist-app",
    kind: "Backend app",
    storage: "Customer metafield",
    proxy: "/apps/wishlist",
    runtime: "Node.js 22.12+",
    apiVersion: "July 2026",
    license: "No license grant is stated. Review the repository's distribution terms before reuse.",
  },
} as const;

export type DeveloperResource = typeof DEVELOPER_RESOURCES[keyof typeof DEVELOPER_RESOURCES];
