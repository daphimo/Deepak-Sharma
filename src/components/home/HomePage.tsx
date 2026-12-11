import VerticalShowcase from "./VerticalShowcase";
import { usePageSeo } from "@/lib/seo";

const shellClassName = "portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]";

export default function HomePage() {
  usePageSeo({
    title: "Deepak Sharma, Shopify Developer",
    description: "Shopify theme development, headless storefronts, and frontend engineering by Deepak Sharma. Six years of client project experience.",
    path: "/",
  });

  return (
    <div className={shellClassName}>
      <VerticalShowcase />
    </div>
  );
}
