import { motion, useReducedMotion } from "framer-motion";

/** Article-specific illustration for the dedicated Shopify support article. */
export default function ShopifyStoreSupportHeroAnimation() {
  const reduceMotion = useReducedMotion();
  const float = (delay = 0) => reduceMotion ? {} : { y: [0, -7, 0], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay } };
  return (
    <div className="relative mx-auto w-full max-w-[570px]" aria-label="Shopify storefront connected to development support tools">
      <div className="absolute inset-[14%] rounded-full bg-[#c6ff3d]/10 blur-3xl" />
      <svg viewBox="0 0 520 390" role="img" aria-label="Shopify storefront with connected theme, app and development support modules" className="relative h-auto w-full overflow-visible" fill="none">
        <motion.g style={{ transformOrigin: "260px 190px" }} animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }} stroke="#C6FF3D" strokeOpacity=".24"><circle cx="260" cy="190" r="160" strokeDasharray="3 9"/><circle cx="420" cy="190" r="5" fill="#C6FF3D"/></motion.g>
        <motion.g animate={float()}><rect x="105" y="75" width="300" height="230" rx="17" fill="#20231E" stroke="#59634A"/><path d="M105 95a20 20 0 0 1 20-20h260a20 20 0 0 1 20 20v24H105z" fill="#30372A"/><circle cx="125" cy="96" r="4" fill="#C6FF3D"/><circle cx="140" cy="96" r="4" fill="#8FAE46"/><circle cx="155" cy="96" r="4" fill="#667A3C"/><rect x="128" y="140" width="105" height="72" rx="9" fill="#C6FF3D" fillOpacity=".15" stroke="#C6FF3D" strokeOpacity=".5"/><path d="M145 160h70m-70 14h48m-48 14h59" stroke="#C6FF3D" strokeWidth="5" strokeLinecap="round"/><rect x="250" y="140" width="125" height="10" rx="5" fill="#EAF0E2"/><rect x="250" y="160" width="95" height="7" rx="3.5" fill="#A5AAA0"/><rect x="250" y="175" width="110" height="7" rx="3.5" fill="#A5AAA0" opacity=".6"/><rect x="128" y="228" width="247" height="54" rx="8" fill="#2C3326"/><rect x="143" y="244" width="65" height="22" rx="5" fill="#C6FF3D"/><rect x="218" y="244" width="65" height="22" rx="5" fill="#C6FF3D" fillOpacity=".28"/><rect x="293" y="244" width="67" height="22" rx="5" fill="#C6FF3D" fillOpacity=".15"/></motion.g>
        <motion.g animate={float(0.7)}><rect x="22" y="265" width="112" height="76" rx="12" fill="#24291F" stroke="#596B37"/><path d="M40 316l22-21 19 12 32-29" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round"/><circle cx="113" cy="278" r="5" fill="#C6FF3D"/><path d="M40 326h72" stroke="#6D795B" strokeWidth="2"/></motion.g>
        <motion.g animate={float(1.2)}><rect x="389" y="245" width="105" height="128" rx="16" fill="#191B18" stroke="#C6FF3D" strokeOpacity=".6" strokeWidth="2"/><rect x="401" y="260" width="81" height="96" rx="8" fill="#30372A"/><rect x="414" y="273" width="55" height="31" rx="5" fill="#C6FF3D" fillOpacity=".25"/><rect x="414" y="314" width="49" height="6" rx="3" fill="#C6FF3D"/><rect x="414" y="326" width="37" height="6" rx="3" fill="#A5AAA0"/></motion.g>
        <path d="M135 285h25m-8-8 8 8-8 8M385 285h-25m8-8-8 8 8 8" stroke="#C6FF3D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="260" cy="48" r="5" fill="#C6FF3D" opacity=".8"/>
      </svg>
      <div className="relative -mt-2 grid gap-3 sm:grid-cols-3">
        {["Theme fixes", "App conflicts", "Store improvements"].map((label, index) => <motion.div key={label} animate={float(index * 0.2)} className="rounded-xl border border-[#c6ff3d]/20 bg-[#191b18]/90 p-3.5 backdrop-blur"><span className="mb-2 block h-1.5 w-1.5 rounded-full bg-[#c6ff3d] shadow-[0_0_12px_#c6ff3d]"/><strong className="block text-sm text-[#f7f8f4]">{label}</strong><span className="mt-1 block text-[11px] text-[#a5aaa0]">Ongoing development support</span></motion.div>)}
      </div>
    </div>
  );
}
