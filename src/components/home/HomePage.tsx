import VerticalShowcase from "./VerticalShowcase";
import { SITE_URL, usePageSeo, siteStructuredData } from "@/lib/seo";

const shellClassName = "portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]";

export default function HomePage() {
  usePageSeo({
    title: "Freelance Shopify Developer | Deepak Sharma at CodeNirmata",
    description: "Hire Deepak Sharma, a freelance Shopify developer, for storefront development, theme improvements and integrations. See portfolio work and discuss a project with CodeNirmata.",
    path: "/",
    structuredData: siteStructuredData({ "@type": "WebPage", "@id": `${SITE_URL}/#home`, url: `${SITE_URL}/`, name: "Freelance Shopify Developer | Deepak Sharma at CodeNirmata", description: "Freelance Shopify storefront development, theme improvements and integrations from Deepak Sharma at CodeNirmata, with broader React and Node.js development work." }),
  });

  return (
    <div className={shellClassName}>
      <VerticalShowcase />
    </div>
  );
}
