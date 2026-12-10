import { cn } from "@/lib/utils";

const buttonBase = "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] disabled:pointer-events-none disabled:opacity-50";

const buttonVariants = {
  primary: "bg-[#c6ff3d] text-[#10110f] hover:bg-[#d3ff70] active:bg-[#b5ed2e]",
  secondary: "border border-white/15 bg-[#141512] text-white hover:border-white/30 hover:bg-[#1e201b] active:bg-black",
  outline: "border border-white/30 bg-transparent text-white hover:border-[#c6ff3d] hover:bg-white/[.06] active:bg-white/[.1]",
  ghost: "border border-transparent bg-transparent text-white/70 hover:bg-white/[.06] hover:text-white active:bg-white/[.1]",
} as const;

export type PortfolioButtonVariant = keyof typeof buttonVariants;

export function portfolioButtonClass(
  variant: PortfolioButtonVariant = "primary",
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], className);
}
