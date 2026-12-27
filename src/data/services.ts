export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  fit: string;
  approach: string[];
  deliverables: string[];
  scopeAndHandover: string[];
  quoteFactors: string[];
  technicalFocus: string[];
  eligibilityNote?: string;
  officialResources?: Array<{ label: string; href: string }>;
  projectSlugs: string[];
  projectNotes: Record<string, string>;
  faqs: Array<{ question: string; answer: string }>;
};

export const services: readonly ServicePage[] = [
  {
    slug: "shopify-development",
    title: "Hire a Shopify Developer | Deepak Sharma",
    description: "Shopify development services for store setup, theme work and integrations, scoped around your catalog, current platform and release needs.",
    intro: "Work directly with Deepak Sharma on a defined Shopify task, a sequence of storefront improvements or a larger implementation. The scope starts with your current store and the workflow that needs to change.",
    fit: "For merchants who need a focused development partner for store setup, technical improvements, app selection and implementation, or a combination of related Shopify work.",
    approach: ["Review the current storefront, catalog, integrations and customer journey.", "Choose an implementation path that fits supported Shopify features and the store's operating model.", "Test important page templates, integrations and launch changes against an agreed checklist."],
    deliverables: ["Scoped storefront and integration backlog", "Theme or app implementation plan", "Test notes for agreed customer journeys", "Handover notes for ongoing store maintenance"],
    scopeAndHandover: ["Scope can cover store setup, targeted theme changes, app selection or integration work, with phases agreed before implementation.", "Confirm repository and code ownership, account access, app or hosting costs, change requests and release responsibility before work begins.", "Handover notes identify changed areas, routine editing steps and any follow-up maintenance that remains."],
    quoteFactors: ["Current theme, catalog structure and number of affected templates", "Third-party apps, APIs and systems that need to work together", "Testing, staging, data transfer and handover requirements"],
    technicalFocus: ["Shopify Liquid and Online Store 2.0", "Storefront and Admin APIs where appropriate", "Theme app extensions and supported checkout capabilities", "React, Node.js and third-party API integrations"],
    projectSlugs: ["3-monkeys-publishing", "majesty-fragrance", "american-tile-depot"],
    projectNotes: { "3-monkeys-publishing": "Product-specific Shopify layouts and metafields", "majesty-fragrance": "Custom product-building workflow and storefront redesign", "american-tile-depot": "Custom product filtering and storefront redesign" },
    faqs: [
      { question: "Can you work inside an existing Shopify store?", answer: "Yes. I start by reviewing the theme, apps, integrations and the changes you need, then agree on a scoped implementation and release plan." },
      { question: "Do you build custom Shopify apps for every workflow?", answer: "Only when a supported API or extension can meet the requirement and a custom app is a better fit than an existing app or theme change." },
      { question: "What do you need before estimating the work?", answer: "A store URL or staging access, the workflow or page that needs attention, relevant integrations and any known platform or plan constraints." },
    ],
  },
  {
    slug: "shopify-migration",
    title: "Shopify Migration Services | Deepak Sharma",
    description: "Plan an ecommerce migration to Shopify with source-specific data mapping, URL redirects, storefront rebuild decisions and launch validation.",
    intro: "A store migration is a coordinated change to data, customer journeys and operations. I map the source platform and destination before moving records or rebuilding the storefront.",
    fit: "For teams moving from another commerce platform or consolidating Shopify stores, with clear decisions about what transfers, what gets rebuilt and what stays behind.",
    approach: ["Inventory products, customers, content, integrations and important URLs.", "Map source fields and platform features to Shopify, documenting limits and replacements.", "Validate a representative data sample, test redirects and rehearse the launch and rollback plan."],
    deliverables: ["Source-to-Shopify data mapping", "Content and URL migration checklist", "Sample import and reconciliation notes", "Cutover, redirect and rollback plan"],
    scopeAndHandover: ["The source-platform audit separates products, customers, orders, content, plugins, subscriptions and integrations because each may have different transfer limits.", "The launch plan covers field mapping, sample imports, URL destinations, DNS timing, final data changes and rollback ownership.", "Handover records exclusions and manual follow-up, including customer account steps where passwords or other records cannot transfer."],
    quoteFactors: ["Source platform, record counts, product options and custom fields", "Plugin or app behavior, subscription workflows and external integrations", "URL count, content rebuild, trial imports, cutover and post-launch checks"],
    technicalFocus: ["Catalog and customer data mapping", "CSV and API-based transfer options", "Shopify metafields and product structure", "Redirect validation and launch checks"],
    projectSlugs: ["bastion-core"],
    projectNotes: { "bastion-core": "WordPress-to-React platform migration; not a Shopify migration" },
    faqs: [
      { question: "Can every record and feature be moved to Shopify?", answer: "No. Transfer depends on the source platform, data quality, Shopify capabilities and third-party app access. We document what can move, what needs rebuilding and any exclusions before work begins." },
      { question: "Will the existing URLs and search visibility be preserved?", answer: "Important URLs can be mapped and redirects tested, but a migration cannot guarantee unchanged rankings. Search engines may need time to process the new site." },
      { question: "How do you reduce launch risk?", answer: "Use a representative test import, reconcile key records, verify the redirect map and rehearse the cutover and rollback steps before launch." },
    ],
  },
  {
    slug: "shopify-theme-development",
    title: "Custom Shopify Theme Development Services | Deepak Sharma",
    description: "Shopify Liquid development for custom templates, reusable Online Store 2.0 sections and careful customization of an existing theme.",
    intro: "A custom theme should express the brand while giving the merchant a clear way to maintain pages. I build around real catalog and content needs, then test responsive behavior and editor controls.",
    fit: "For merchants who need a custom storefront, a theme redesign, Online Store 2.0 migration or help improving an existing theme.",
    approach: ["Define page templates, content fields and reusable section boundaries.", "Implement Liquid, responsive layouts and supported app blocks with accessibility in mind.", "Review the theme in staging across key products, collections, breakpoints and editor states."],
    deliverables: ["Reusable page and section layouts", "Theme editor settings and content guidance", "Responsive and keyboard interaction review", "Staging checks for selected product and collection templates"],
    scopeAndHandover: ["Choose between customizing the current theme, adapting a suitable paid theme or building a more bespoke theme after reviewing requirements.", "For Figma-to-Shopify work, review approved responsive layouts and interaction states before mapping them to templates, sections and editor settings; a design file does not convert directly into a finished theme.", "Versioned theme changes, preview review, editing notes and release ownership are agreed for the handover."],
    quoteFactors: ["Design readiness, number of templates and layout variations", "Catalog complexity, product options, metafields and app blocks", "Accessibility, responsive, performance and browser QA requirements"],
    technicalFocus: ["Liquid, JSON templates and section schemas", "Theme app blocks and dynamic sources", "Accessible HTML, CSS and JavaScript", "Performance checks for theme assets and third-party scripts"],
    officialResources: [{ label: "Shopify theme architecture", href: "https://shopify.dev/docs/storefronts/themes/architecture" }],
    projectSlugs: ["3-monkeys-publishing", "house-of-brims", "genone-luthier-services", "handme"],
    projectNotes: { "3-monkeys-publishing": "Product-specific Shopify layouts and metafields", "house-of-brims": "Variant-driven galleries and Liquid theme changes", "genone-luthier-services": "Custom Shopify variant selector", handme: "Shopify theme and responsive storefront improvements" },
    faqs: [
      { question: "Can you customize an existing theme instead of replacing it?", answer: "Yes. After reviewing the theme structure and customizations, I can scope targeted changes or a larger redesign." },
      { question: "Will the merchant still be able to edit the pages?", answer: "The implementation can use reusable sections and editor settings where Shopify supports them. The final editing experience is reviewed as part of the agreed scope." },
      { question: "Do you test mobile layouts?", answer: "Responsive behavior and key interactions are included in the review plan, with the target templates and breakpoints agreed for the project." },
    ],
  },
  {
    slug: "shopify-payment-integration",
    title: "Shopify Payment Gateway Integration Services | Deepak Sharma",
    description: "Review Shopify gateway setup, manual payments and checkout customization. New Payments Partner applications are paused; recheck intake status before extension work.",
    intro: "Payment work starts with eligibility. Provider availability, country, plan and checkout requirements determine which supported setup is appropriate; a theme change cannot create an arbitrary payment processor.",
    fit: "For merchants reviewing payment methods, supported provider setup, manual payment workflows or eligible checkout payment customizations.",
    approach: ["Confirm the merchant's market, Shopify plan and supported provider options.", "Configure the supported payment experience and document operational dependencies.", "Test authorization, failure, refund and reconciliation scenarios before release."],
    deliverables: ["Provider and feature eligibility review", "Configuration notes for supported payment methods", "Test cases for successful and failed payment paths", "Operational notes for refunds and reconciliation"],
    scopeAndHandover: ["Provider setup, manual methods, payment-method customization and a new payment-processing extension are different scopes with different eligibility rules.", "Use provider-owned test tools and merchant-controlled accounts; document who owns credentials, settlement checks and provider support.", "Agree on success, decline, refund, cancellation and reconciliation checks before making a live configuration change."],
    quoteFactors: ["Merchant country, Shopify plan and provider onboarding status", "Whether the request is configuration, method rules, troubleshooting or an extension", "Test environment access, refund flows and reconciliation requirements"],
    technicalFocus: ["Provider availability by market and plan", "Shopify checkout extensibility where eligible", "Manual payment settings and order workflows", "Transaction, refund and failure-state testing"],
    eligibilityNote: "Supported third-party gateway configuration, Shopify manual payment methods and permitted Payment Customization Functions are separate from creating a new payment-processing extension. Only approved Payments Partners can build extensions on Shopify's payments platform, and custom payment extensions are limited to eligible Shopify Plus merchants. Shopify says new Payments Partner applications are paused until March 1, 2027; that date is when to recheck application availability, not a guaranteed reopening. The platform remains invitation-only. All work depends on Shopify's current rules, merchant eligibility and provider availability.",
    officialResources: [
      { label: "Shopify payment extensions and eligibility", href: "https://shopify.dev/docs/apps/build/payments" },
      { label: "Payment extension approval requirements", href: "https://shopify.dev/docs/apps/build/payments/payments-extension-review" },
      { label: "Payment Customization Function API", href: "https://shopify.dev/docs/api/functions/2026-04/payment-customization" },
      { label: "Shopify manual payment methods", href: "https://help.shopify.com/en/manual/payments/manual-payments/" },
    ],
    projectSlugs: ["bastion-core"],
    projectNotes: { "bastion-core": "Payment gateway integration in a custom React platform; not Shopify checkout" },
    faqs: [
      { question: "Can a theme add any payment gateway to Shopify checkout?", answer: "No. Theme changes cannot add an arbitrary processor. Supported provider configuration, manual payment methods and permitted Payment Customization Functions are separate from a new payment-processing extension." },
      { question: "Can you help test a payment setup?", answer: "The scoped test plan can cover successful authorization, rejected payments, refunds and the merchant’s reconciliation workflow using the provider’s supported test tools." },
      { question: "Can you build a new Shopify payment-processing extension?", answer: "Only approved Payments Partners can build payments extensions, and custom payment extensions are limited to eligible Shopify Plus merchants. Shopify currently says new Payments Partner applications are paused until March 1, 2027; recheck availability then, because reopening is not guaranteed and the platform remains invitation-only." },
      { question: "What does payment integration work depend on?", answer: "All work is subject to Shopify's current platform rules, merchant eligibility, country and provider availability, plus any provider onboarding or approval requirements." },
    ],
  },
  {
    slug: "shopify-app-development",
    title: "Custom Shopify App Development Services | Deepak Sharma",
    description: "Build a merchant-specific Shopify integration or assess a public app idea with an API, permission, distribution, testing and maintenance plan.",
    intro: "When existing apps do not fit a workflow, a focused integration can connect Shopify to the systems and operations a merchant already relies on.",
    fit: "For businesses that need order automation, inventory synchronization, ERP or CRM integration, or a custom admin workflow.",
    approach: ["Specify the workflow, data ownership, user roles and app distribution model.", "Choose supported Shopify APIs and implement secure, observable processing.", "Test permissions, retries, rate limits and API version updates before handover."],
    deliverables: ["Workflow and data ownership outline", "API and permission plan", "Implementation and failure-path notes", "Deployment and maintenance handover"],
    scopeAndHandover: ["First compare an existing app, theme capability and a custom integration against the workflow and ongoing operating cost.", "Choose merchant-specific custom distribution or public distribution before architecture; Shopify does not let an app change its distribution method later, and public distribution requires Shopify approval.", "The handover covers repository, hosting, data retention, permissions, API version updates, monitoring and who responds to failures."],
    quoteFactors: ["Number of stores and the intended distribution model", "APIs, data volume, external systems, authentication and failure recovery", "Admin or storefront interface, hosting, review requirements and ongoing support"],
    technicalFocus: ["Shopify Admin API and GraphQL", "Webhooks, retries and rate limits", "App authentication and least-privilege access", "Node.js services and operational monitoring"],
    officialResources: [{ label: "Shopify app distribution models and requirements", href: "https://shopify.dev/docs/apps/launch/distribution" }],
    projectSlugs: ["bastion-core"],
    projectNotes: { "bastion-core": "Custom React application and backend workflows; not a Shopify App Store app" },
    faqs: [
      { question: "When is a custom app the right choice?", answer: "A custom app can fit a workflow that existing apps and theme capabilities do not support. We first check platform APIs, permissions, maintenance needs and distribution requirements." },
      { question: "Do custom apps need ongoing maintenance?", answer: "Yes. Shopify API versions, permissions and connected systems can change, so the handover should include an owner and a plan for updates and monitoring." },
      { question: "Can you connect Shopify to an ERP or CRM?", answer: "Integration scope depends on the systems’ APIs, data ownership, synchronization direction and failure handling. Those details are assessed before choosing an architecture." },
    ],
  },
  {
    slug: "shopify-store-design",
    title: "Shopify Store Design | Deepak Sharma",
    description: "Shape Shopify storefront navigation, product pages and responsive shopping journeys around customer needs and a merchant's catalog.",
    intro: "Store design connects brand expression with product discovery and purchase. The design should help customers understand the offer and move through the store on any screen.",
    fit: "For new stores and redesigns that need clearer information architecture, product merchandising and mobile shopping flows.",
    approach: ["Review the catalog, customer questions and existing navigation.", "Plan page structure, product information and reusable visual patterns.", "Check responsive layouts, accessible interactions and the path to checkout."],
    deliverables: ["Navigation and information-architecture recommendations", "Product and collection page content structure", "Responsive storefront design direction", "Review notes for key browsing and checkout journeys"],
    scopeAndHandover: ["Agree whether the engagement covers a UX review, design direction, theme implementation or a combination.", "Document approved page structures, reusable patterns, editable content and any implementation items that remain out of scope.", "A design or usability change is not a promise of a particular conversion result."],
    quoteFactors: ["Number of page types, products and navigation paths", "Whether approved designs and brand assets already exist", "Responsive and accessibility review, theme implementation and content entry"],
    technicalFocus: ["Product discovery and collection organization", "Product information hierarchy", "Responsive layout and interaction patterns", "Accessible navigation and storefront components"],
    projectSlugs: ["3-monkeys-publishing", "eywa-beauty", "amara-beauty-care", "bellanomi"],
    projectNotes: { "3-monkeys-publishing": "Editorial product pages and content controls", "eywa-beauty": "Product storytelling and custom page structures", "amara-beauty-care": "Storefront layout and navigation redesign", bellanomi: "Storefront layout and product discovery improvements" },
    faqs: [
      { question: "Can store design include implementation?", answer: "Yes. The scope can cover design direction and theme implementation, or focus on a review and prioritized recommendations." },
      { question: "Do you redesign product pages?", answer: "Product pages can be included where catalog structure, product information and customer questions support a clearer layout." },
      { question: "Can you promise a conversion increase?", answer: "No. Design work can improve clarity and usability, but commercial outcomes depend on traffic, products, pricing and other factors." },
    ],
  },
  {
    slug: "shopify-support",
    title: "Shopify Developer Support | Deepak Sharma",
    description: "Get ongoing Shopify development support for theme maintenance, troubleshooting, integrations and planned storefront improvements.",
    intro: "Ongoing support gives a live store a clear way to address issues and make changes without losing track of code, staging or release checks.",
    fit: "For merchants who need a developer for recurring theme fixes, app maintenance, performance investigation or a prioritized improvement backlog.",
    approach: ["Review the storefront, current issues, access boundaries and release workflow.", "Prioritize maintenance and improvements against customer and operational impact.", "Use staging and focused regression checks before deploying agreed changes."],
    deliverables: ["Prioritized maintenance and improvement list", "Scoped fixes with a change summary", "Staging and regression-check notes", "Handover notes for access and future maintenance"],
    scopeAndHandover: ["Start with a reviewed issue list and agree priority, owner and acceptance check for each task.", "Work may include a one-off fix or planned follow-up; response times and availability are agreed per request rather than implied as an SLA.", "Use staging and version history where available, and record changes, unresolved dependencies and next actions."],
    quoteFactors: ["Issue severity, reproduction steps and affected templates or workflows", "Access to the theme, app vendors, integrations and staging", "Whether the request needs investigation, implementation, regression testing or ongoing follow-up"],
    technicalFocus: ["Liquid and theme debugging", "App and integration troubleshooting", "Version control and staging workflows", "Regression checks for affected templates and journeys"],
    projectSlugs: ["house-of-brims", "genone-luthier-services", "handme"],
    projectNotes: { "house-of-brims": "Theme and product gallery improvements", "genone-luthier-services": "Custom variant selector implementation", handme: "Theme, mobile layout and storefront improvements" },
    faqs: [
      { question: "Can support be arranged around a backlog?", answer: "Yes. Work can be prioritized from an agreed list of maintenance items and improvements, with scope and availability set before each task." },
      { question: "Do you make changes directly on a live theme?", answer: "The release approach is agreed per store. Where available, staging themes and focused checks help review changes before publishing." },
      { question: "Can you support a store built by another developer?", answer: "Yes, after reviewing the theme, integrations, available documentation and access. That review helps identify dependencies before changes begin." },
    ],
  },
];

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}
