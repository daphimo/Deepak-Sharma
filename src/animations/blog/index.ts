import type { ComponentType } from "react";
import type { BlogCategory } from "../../components/blog/blog-types";
import MigrationArt from "./categories/shopify-migration/MigrationArt";
import DevelopmentArt from "./categories/shopify-development/DevelopmentArt";
import DesignArt from "./categories/shopify-design/DesignArt";
import GrowthReliabilityRetainersArt from "./categories/shopify-support/GrowthReliabilityRetainersArt";

export const categoryAnimations: Record<BlogCategory, ComponentType<{ className?: string }>> = {
  AI: DevelopmentArt,
  Development: DevelopmentArt,
  Marketing: DevelopmentArt,
  Shopify: DevelopmentArt,
  "Shopify Design": DesignArt,
  "Shopify Development": DevelopmentArt,
  "Shopify Migration": MigrationArt,
  "Shopify Support": GrowthReliabilityRetainersArt,
};

type LegacyAnimationKey = "shopify-migration" | "shopify-development" | "shopify-design" | "shopify-support";
interface LegacyAnimationPair { card: ComponentType<{ className?: string }>; hero: ComponentType<{ className?: string }>; }

// Keep the previous named export available for dev HMR and any older consumers.
export const blogAnimations: Record<LegacyAnimationKey, LegacyAnimationPair> = {
  "shopify-migration": { card: MigrationArt, hero: MigrationArt },
  "shopify-development": { card: DevelopmentArt, hero: DevelopmentArt },
  "shopify-design": { card: DesignArt, hero: DesignArt },
  "shopify-support": { card: GrowthReliabilityRetainersArt, hero: GrowthReliabilityRetainersArt },
};

export { default as ConversionRateOptimizationArt } from "./featured/ConversionRateOptimizationArt";
export { default as CommerceHeroArt } from "./featured/CommerceHeroArt";
export { default as StorefrontPerformanceArt } from "./featured/StorefrontPerformanceArt";
