import VanteHero from "./VanteHero";
import { SITE_URL, usePageSeo, siteStructuredData } from "@/lib/seo";
import OversizedClosingFooter from "@/components/OversizedClosingFooter";

export default function ProjectsListingPage() {
  usePageSeo({
    title: "Fullstack Web Development & Ecommerce Projects | Deepak Sharma",
    description: "Explore web application and ecommerce case studies by Deepak Sharma, including frontend engineering, backend integrations, custom storefronts, Shopify, and headless commerce.",
    path: "/projects",
    structuredData: siteStructuredData({ "@type": "CollectionPage", "@id": `${SITE_URL}/projects#collection`, url: `${SITE_URL}/projects`, name: "Fullstack Web Development & Ecommerce Projects | Deepak Sharma", description: "Selected web development and ecommerce case studies." }),
  });

  return (
    <div className="portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_a]:no-underline [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]">
      <VanteHero />
      <OversizedClosingFooter />
    </div>
  );
}
