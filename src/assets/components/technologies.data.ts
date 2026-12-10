import FigmaBrandMark from "./figma-brand-mark";
import {
  FaBootstrap,
  FaCss3Alt,
  FaFontAwesome,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaNodeJs,
  FaNpm,
  FaReact,
  FaYarn,
} from "react-icons/fa";
import {
  SiBun,
  SiFramer,
  SiJavascript,
  SiJquery,
  SiJson,
  SiNetlify,
  SiPnpm,
  SiPrettier,
  SiPuppeteer,
  SiRender,
  SiShopify,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { MdSecurity } from "react-icons/md";
import { RiMetaLine } from "react-icons/ri";
import { TbSchema } from "react-icons/tb";

export const technologies = [
  // Shopify Ecosystem
  { name: "Shopify", category: "Shopify Ecosystem", Icon: SiShopify, color: "#95BF47" },
  { name: "React", category: "Shopify Ecosystem", Icon: FaReact, color: "#61DBFB" },
  { name: "Node.js", category: "Shopify Ecosystem", Icon: FaNodeJs, color: "#3C873A" },
  { name: "Tailwind CSS", category: "Shopify Ecosystem", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Bootstrap", category: "Shopify Ecosystem", Icon: FaBootstrap, color: "#7952B3" },
  { name: "Vite", category: "Shopify Ecosystem", Icon: SiVite, color: "#646CFF" },
  { name: "Vercel", category: "Shopify Ecosystem", Icon: SiVercel, color: "#F1EFE8" },
  { name: "Netlify", category: "Shopify Ecosystem", Icon: SiNetlify, color: "#00AD9F" },
  { name: "Render", category: "Shopify Ecosystem", Icon: SiRender, color: "#46E3B7" },

  // Package Managers
  { name: "NPM", category: "Package Managers", Icon: FaNpm, color: "#CB3837" },
  { name: "Bun", category: "Package Managers", Icon: SiBun, color: "#F1EFE8" },
  { name: "Yarn", category: "Package Managers", Icon: FaYarn, color: "#2C8EBB" },
  { name: "PNPM", category: "Package Managers", Icon: SiPnpm, color: "#F69220" },
  { name: "jQuery", category: "Package Managers", Icon: SiJquery, color: "#0865A6" },

  // Automation / Testing
  { name: "Puppeteer", category: "Automation / Testing", Icon: SiPuppeteer, color: "#40B5A4" },

  // Languages & Tools
  { name: "JavaScript", category: "Languages & Tools", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", category: "Languages & Tools", Icon: SiTypescript, color: "#3178C6" },
  { name: "JSON", category: "Languages & Tools", Icon: SiJson, color: "#F7A41D" },
  { name: "HTML5", category: "Languages & Tools", Icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", category: "Languages & Tools", Icon: FaCss3Alt, color: "#1572B6" },

  // Code & Formatting
  { name: "Prettier", category: "Code & Formatting", Icon: SiPrettier, color: "#F7B93E" },
  { name: "Git", category: "Code & Formatting", Icon: FaGitAlt, color: "#F1502F" },
  { name: "GitHub", category: "Code & Formatting", Icon: FaGithub, color: "#F1EFE8" },

  // Web & SEO
  { name: "HTTPS Security", category: "Web & SEO", Icon: MdSecurity, color: "#1E90FF" },
  { name: "Lazy Loading", category: "Web & SEO", Icon: HiOutlineLightningBolt, color: "#FFD700" },
  { name: "Meta", category: "Web & SEO", Icon: RiMetaLine, color: "#0866FF" },
  { name: "Schema Markup", category: "Web & SEO", Icon: TbSchema, color: "#FFB703" },

  // Design / Icons
  { name: "Figma", category: "Design / Icons", Icon: FigmaBrandMark, color: "#F24E1E" },
  { name: "Font Awesome", category: "Design / Icons", Icon: FaFontAwesome, color: "#528DD7" },

  // Animation
  { name: "Framer Motion", category: "Animation", Icon: SiFramer, color: "#0055FF" },

  // Database
  { name: "Supabase", category: "Database", Icon: SiSupabase, color: "#3ECF8E" },
] as const;
