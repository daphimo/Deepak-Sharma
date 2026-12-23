import { cn } from "@/lib/utils";

const buttonBase = "inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] disabled:pointer-events-none disabled:opacity-50";

const buttonVariants = {
  primary: "bg-[#c6ff3d] text-[#000000]",
  secondary: "border border-transparent bg-transparent text-[#c6ff3d]",
  outline: "border border-transparent bg-transparent text-[#c6ff3d]",
  ghost: "border border-transparent bg-transparent text-white/70 hover:bg-white/[.06] hover:text-white active:bg-white/[.1]",
} as const;

export type PortfolioButtonVariant = keyof typeof buttonVariants;

export function portfolioButtonClass(
  variant: PortfolioButtonVariant = "primary",
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], className);
}
