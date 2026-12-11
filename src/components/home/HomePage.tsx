import VerticalShowcase from "./VerticalShowcase";
import { usePageSeo } from "@/lib/seo";

const shellClassName = "portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]";

export default function HomePage() {
  usePageSeo({
    title: "Top Freelancer Web Developer to Hire in 2027",
    description: "Hire Deepak Sharma, a web developer with 6+ years of experience building high-performing websites and Shopify stores that help businesses grow.",
    path: "/",
  });

  return (
    <div className={shellClassName}>
      <VerticalShowcase />
    </div>
  );
}
