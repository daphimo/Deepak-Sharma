import { useEffect } from "react";
import VanteHero from "./VanteHero";

export default function ProjectsListingPage() {
  useEffect(() => {
    const title = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content") ?? null;

    document.title = "Interactive portfolio — Deepak Sharma";
    description?.setAttribute(
      "content",
      "Deepak Sharma — Senior Shopify and frontend developer crafting thoughtful, high-performing digital experiences.",
    );

    return () => {
      document.title = title;
      if (!description) return;
      if (previousDescription === null) description.removeAttribute("content");
      else description.setAttribute("content", previousDescription);
    };
  }, []);

  return (
    <div className="portfolio-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_a]:no-underline [&_button]:cursor-pointer [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f]">
      <VanteHero />
    </div>
  );
}
