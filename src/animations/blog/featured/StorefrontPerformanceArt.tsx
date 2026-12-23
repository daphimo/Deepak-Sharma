import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Storefront and performance gauge artwork from the reference feature section. */
export default function StorefrontPerformanceArt() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const reduced = useReducedMotion();
  const frame = `browser-${uid}`;
  return <svg viewBox="0 0 490 220" aria-hidden="true" className="block h-auto w-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
    <defs><symbol id={frame} viewBox="0 0 400 235"><rect x="5" y="5" width="390" height="225" rx="16" fill="#fafff1" stroke="#c8d9ae" strokeWidth="2"/><path d="M21 5h358a16 16 0 0 1 16 16v17H5V21A16 16 0 0 1 21 5" fill="#b2c98e"/><circle cx="24" cy="21" r="4" fill="#f4f9e8"/><circle cx="37" cy="21" r="4" fill="#f4f9e8"/><circle cx="50" cy="21" r="4" fill="#f4f9e8"/><rect x="124" y="16" width="153" height="10" rx="5" fill="#dce8c5"/></symbol></defs>
    <ellipse cx="270" cy="186" rx="180" ry="20" fill="#0c1308" opacity=".35"/>
    <motion.g animate={reduced ? undefined : { y: [0,-6,0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}><g><use href={`#${frame}`} x="58" y="17" width="302" height="179"/><rect x="75" y="56" width="94" height="50" rx="6" fill="#d6e5bc"/><rect x="180" y="60" width="111" height="7" rx="3" fill="#91ac60"/><rect x="180" y="74" width="85" height="6" rx="3" fill="#b4c9a0"/><rect x="180" y="87" width="97" height="6" rx="3" fill="#b4c9a0"/><rect x="75" y="117" width="67" height="25" rx="5" fill="#99c641"/><rect x="151" y="117" width="65" height="25" rx="5" fill="#dfebce"/><rect x="225" y="117" width="67" height="25" rx="5" fill="#dfebce"/></g></motion.g>
    <g><circle cx="329" cy="153" r="69" fill="#1e2d13" stroke="#baff4a" strokeWidth="2"/><circle cx="329" cy="153" r="56" fill="#304320" stroke="#5b7a2f" strokeWidth="7"/><path d="M286 178a50 50 0 1 1 83-58" fill="none" stroke="#bfff49" strokeWidth="10" strokeLinecap="round"/><circle cx="329" cy="153" r="8" fill="#bfff49"/><motion.g style={{ transformOrigin: "329px 153px" }} animate={reduced ? undefined : { rotate: [-17,14,-17] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}><path d="M329 153l34-31" stroke="#edfada" strokeWidth="4" strokeLinecap="round"/></motion.g><path d="M314 180h30" stroke="#b4cd90" strokeWidth="5" strokeLinecap="round"/></g>
    <motion.path d="M23 172h26m357-24h58m-44 18h27" fill="none" stroke="#a3d94d" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 6" opacity=".7" animate={reduced ? undefined : { strokeDashoffset: [0,-36] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}/>
    <motion.g fill="#bbff49" animate={reduced ? undefined : { opacity: [.45,1,.45] }} transition={{ duration: 2.8, repeat: Infinity }}><circle cx="39" cy="58" r="4"/><circle cx="431" cy="79" r="3"/><circle cx="221" cy="197" r="4"/></motion.g>
  </svg>;
}
