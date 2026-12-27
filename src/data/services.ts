export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  fit: string;
  approach: string[];
};

export const services: readonly ServicePage[] = [
  {
    slug: "shopify-development",
    title: "Shopify Development Services | Deepak Sharma",
    description: "Plan and build Shopify improvements across storefront performance, search foundations, platform integrations and practical store setup.",
    intro: "A reliable store connects customer experience with operational workflows. I work from the merchant's actual requirements and Shopify's supported capabilities to plan improvements that can be maintained after launch.",
    fit: "For merchants who need a focused development partner for store setup, technical improvements, app selection and implementation, or a combination of related Shopify work.",
    approach: ["Review the current storefront, catalog, integrations and customer journey.", "Choose an implementation path that fits supported Shopify features and the store's operating model.", "Test important page templates, integrations and launch changes against an agreed checklist."],
  },
  {
    slug: "shopify-migration",
    title: "Shopify Migration Services | Deepak Sharma",
    description: "Plan a Shopify migration around product data, customer records, storefront behavior, integrations, URLs and a verifiable launch plan.",
    intro: "A store migration is a coordinated change to data, customer journeys and operations. I map the source platform and destination before moving records or rebuilding the storefront.",
    fit: "For teams moving from another commerce platform or consolidating Shopify stores, with clear decisions about what transfers, what gets rebuilt and what stays behind.",
    approach: ["Inventory products, customers, content, integrations and important URLs.", "Map source fields and platform features to Shopify, documenting limits and replacements.", "Validate a representative data sample, test redirects and rehearse the launch and rollback plan."],
  },
  {
    slug: "shopify-theme-development",
    title: "Shopify Theme Development | Deepak Sharma",
    description: "Build and maintain Shopify themes with reusable sections, thoughtful Liquid, accessible storefronts and a practical theme editor experience.",
    intro: "A custom theme should express the brand while giving the merchant a clear way to maintain pages. I build around real catalog and content needs, then test responsive behavior and editor controls.",
    fit: "For merchants who need a custom storefront, a theme redesign, Online Store 2.0 migration or help improving an existing theme.",
    approach: ["Define page templates, content fields and reusable section boundaries.", "Implement Liquid, responsive layouts and supported app blocks with accessibility in mind.", "Review the theme in staging across key products, collections, breakpoints and editor states."],
  },
  {
    slug: "shopify-payment-integration",
    title: "Shopify Payment Integration | Deepak Sharma",
    description: "Configure and test eligible Shopify payment providers and supported checkout customizations around market, plan and business requirements.",
    intro: "Payment work starts with eligibility. Provider availability, country, plan and checkout requirements determine which supported setup is appropriate; a theme change cannot create an arbitrary payment processor.",
    fit: "For merchants reviewing payment methods, supported provider setup, manual payment workflows or eligible checkout payment customizations.",
    approach: ["Confirm the merchant's market, Shopify plan and supported provider options.", "Configure the supported payment experience and document operational dependencies.", "Test authorization, failure, refund and reconciliation scenarios before release."],
  },
  {
    slug: "shopify-app-development",
    title: "Shopify App Development | Deepak Sharma",
    description: "Develop Shopify apps and integrations for specific merchant workflows, with considered permissions, API usage, hosting and maintenance.",
    intro: "When existing apps do not fit a workflow, a focused integration can connect Shopify to the systems and operations a merchant already relies on.",
    fit: "For businesses that need order automation, inventory synchronization, ERP or CRM integration, or a custom admin workflow.",
    approach: ["Specify the workflow, data ownership, user roles and app distribution model.", "Choose supported Shopify APIs and implement secure, observable processing.", "Test permissions, retries, rate limits and API version updates before handover."],
  },
  {
    slug: "shopify-store-design",
    title: "Shopify Store Design | Deepak Sharma",
    description: "Shape Shopify storefront navigation, product pages and responsive shopping journeys around customer needs and a merchant's catalog.",
    intro: "Store design connects brand expression with product discovery and purchase. The design should help customers understand the offer and move through the store on any screen.",
    fit: "For new stores and redesigns that need clearer information architecture, product merchandising and mobile shopping flows.",
    approach: ["Review the catalog, customer questions and existing navigation.", "Plan page structure, product information and reusable visual patterns.", "Check responsive layouts, accessible interactions and the path to checkout."],
  },
  {
    slug: "shopify-support",
    title: "Shopify Developer Support | Deepak Sharma",
    description: "Get ongoing Shopify development support for theme maintenance, troubleshooting, integrations and planned storefront improvements.",
    intro: "Ongoing support gives a live store a clear way to address issues and make changes without losing track of code, staging or release checks.",
    fit: "For merchants who need a developer for recurring theme fixes, app maintenance, performance investigation or a prioritized improvement backlog.",
    approach: ["Review the storefront, current issues, access boundaries and release workflow.", "Prioritize maintenance and improvements against customer and operational impact.", "Use staging and focused regression checks before deploying agreed changes."],
  },
];

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}
