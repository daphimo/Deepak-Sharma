import VerticalShowcase from "./VerticalShowcase";
import { SITE_URL, usePageSeo, siteStructuredData } from "@/lib/seo";

const shellClassName = "portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]";

export default function HomePage() {
  usePageSeo({
    title: "Top Freelancer Web Developer to Hire in 2027 | Deepak Sharma",
    description: "Hire Deepak Sharma, a fullstack web developer specializing in React, Node.js, Shopify, headless commerce and WordPress. Building high-performance websites and ecommerce experiences.",
    path: "/",
    structuredData: siteStructuredData({ "@type": "WebPage", "@id": `${SITE_URL}/#home`, url: `${SITE_URL}/`, name: "Top Freelancer Web Developer to Hire in 2027 | Deepak Sharma", description: "Fullstack web development and ecommerce solutions from frontend experiences to backend integrations." }),
  });

  return (
    <div className={shellClassName}>
      <VerticalShowcase />
    </div>
  );
}
