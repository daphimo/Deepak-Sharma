import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EtsyMigrationHeroIllustration() {
  const reduceMotion = useReducedMotion();
  return <motion.div className="border border-[#454a39] bg-[#191c14] p-5 sm:p-6" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55 }} aria-label="Illustration showing Etsy catalog data moving into a Shopify brand storefront">
    <div className="flex justify-between gap-3 border-b border-[#34372d] pb-4 text-[10px] uppercase tracking-[.1em] text-[#92998a] sm:text-[11px]"><span>Migration map</span><span>Marketplace to owned store</span></div>
    <div className="my-8 grid grid-cols-[1fr_28px_1fr] items-center gap-2 sm:grid-cols-[1fr_42px_1fr]"><div className="border border-[#4b5140] bg-[#22251b] px-2 py-4 text-center"><b className="block text-sm text-[#c6ff3d]">Etsy shop</b><small className="text-[10px] text-[#a8ad9d]">Listings · Options · Photos</small></div><ArrowRight className="mx-auto h-5 w-5 text-[#c6ff3d]"/><div className="border border-[#4b5140] bg-[#22251b] px-2 py-4 text-center"><b className="block text-sm text-[#c6ff3d]">Shopify store</b><small className="text-[10px] text-[#a8ad9d]">Brand · Collections · Checkout</small></div></div>
    <div className="grid grid-cols-3 gap-2"><div className="h-[74px] border border-[#444a38] bg-gradient-to-br from-[#343a2b] to-[#24271e]"/><div className="h-[74px] border border-[#444a38] bg-gradient-to-br from-[#343a2b] to-[#24271e]"/><div className="h-[74px] border border-[#444a38] bg-gradient-to-br from-[#343a2b] to-[#24271e]"/></div>
    <p className="mb-0 mt-4 text-xs text-[#a9ad9e]">Move the catalog thoughtfully. Rebuild the shopping experience around your own brand.</p>
  </motion.div>;
}
