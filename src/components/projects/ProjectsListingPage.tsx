import VanteHero from "./VanteHero";
import { usePageSeo } from "@/lib/seo";

export default function ProjectsListingPage() {
  usePageSeo({
    title: "Shopify & Web Development Projects | Deepak Sharma",
    description: "Explore real Shopify and web development projects by Deepak Sharma, featuring ecommerce builds, design decisions, and delivered work.",
    path: "/projects",
  });

  return (
    <div className="portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_a]:no-underline [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]">
      <VanteHero />
    </div>
  );
}
