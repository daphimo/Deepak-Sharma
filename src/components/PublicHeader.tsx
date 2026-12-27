import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BookOpenText, BriefcaseBusiness, House, Mail, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import CertificatePaginationIcon from "@/components/certificates/CertificatePaginationIcon";

const scrollOnThreshold = 88;
const scrollOffThreshold = 54;

const navigation = [
  { to: "/", label: "Intro", Icon: House, slide: 0, isActive: (path: string) => path === "/" },
  { to: "/projects", label: "Work", Icon: BriefcaseBusiness, isActive: (path: string) => path === "/projects" || path.startsWith("/projects/") },
  { to: "/certificate", label: "Credentials", Icon: CertificatePaginationIcon, isActive: (path: string) => path === "/certificate" },
  { to: "/services/shopify-development", label: "Services", Icon: Wrench, isActive: (path: string) => path.startsWith("/services") },
  { to: "/blogs", label: "Journal", Icon: BookOpenText, isActive: (path: string) => path === "/blogs" || path.startsWith("/blogs/") || path.startsWith("/all-blogs") },
  { to: "/contact", label: "Connect", Icon: Mail, isActive: (path: string) => path === "/contact" },
];

export default function PublicHeader() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const [compact, setCompact] = useState(() => window.scrollY > scrollOnThreshold);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const compactRef = useRef(compact);
  const iconOnly = compact || isMobile;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const updateMobileState = () => setIsMobile(media.matches);
    updateMobileState();
    media.addEventListener("change", updateMobileState);
    return () => media.removeEventListener("change", updateMobileState);
  }, []);

  useLayoutEffect(() => {
    const next = window.scrollY > scrollOnThreshold;
    compactRef.current = next;
    setCompact(next);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const updateFromScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = compactRef.current
          ? window.scrollY > scrollOffThreshold
          : window.scrollY > scrollOnThreshold;
        if (next !== compactRef.current) {
          compactRef.current = next;
          setCompact(next);
        }
      });
    };
    const updateFromShowcase = (event: Event) => {
      const index = (event as CustomEvent<{ index?: number }>).detail?.index ?? 0;
      const next = index > 0;
      compactRef.current = next;
      setCompact(next);
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("portfolio:sectionchange", updateFromShowcase);
    updateFromScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("portfolio:sectionchange", updateFromShowcase);
    };
  }, [pathname]);

  const transition = { duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] as const };

  const goToSlide = (index: number) => {
    window.dispatchEvent(new CustomEvent("portfolio:navigate", { detail: { index } }));
  };

  return (
    <header data-compact={compact ? "true" : "false"} className="fixed inset-x-0 top-0 z-[80] h-14 w-full text-[#f1efe8] transition-[background-color,backdrop-filter] duration-[320ms] data-[compact=true]:bg-[rgb(8_9_8_/_78%)] data-[compact=true]:backdrop-blur-[10px]">
      <nav aria-label="Main navigation" className="mx-auto flex h-full w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-2 sm:gap-6">
          {navigation.map(({ to, label, Icon, slide, isActive }) => {
            const active = isActive(currentPath);
            return (
              <li key={label}>
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => {
                    if (slide !== undefined && currentPath === "/") {
                      event.preventDefault();
                      goToSlide(slide);
                    }
                  }}
                  data-compact={iconOnly ? "true" : "false"}
                  className="relative inline-flex h-10 w-10 min-w-10 items-center justify-center overflow-hidden border border-[rgb(241_239_232_/_20%)] p-0 text-[rgb(241_239_232_/_72%)] font-medium text-[10px] tracking-normal leading-none uppercase transition-[width_420ms_cubic-bezier(0.22,1,0.36,1),min-width_420ms_cubic-bezier(0.22,1,0.36,1),border-color_260ms_ease,color_260ms_ease] hover:text-[#c6ff3d] focus-visible:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#c6ff3d] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:w-0 after:bg-[#c6ff3d] after:content-[''] after:transition-[width] after:duration-[420ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:w-full focus-visible:after:w-full aria-[current=page]:text-[#c6ff3d] data-[compact=true]:after:w-0 data-[compact=true]:after:opacity-0 data-[compact=true]:hover:border-[#c6ff3d] data-[compact=true]:focus-visible:border-[#c6ff3d] data-[compact=true]:aria-[current=page]:border-[#c6ff3d] sm:w-auto sm:min-w-0 sm:border-transparent sm:tracking-[0.16em] sm:data-[compact=true]:w-10 sm:data-[compact=true]:min-w-10 sm:data-[compact=true]:border-[rgb(241_239_232_/_20%)] sm:data-[compact=true]:tracking-normal"
                >
                  <motion.span
                    aria-hidden="true"
                    className="hidden overflow-hidden whitespace-nowrap sm:inline-block"
                    animate={{ opacity: iconOnly ? 0 : 1, scale: iconOnly ? 0.9 : 1, width: iconOnly ? 0 : "auto" }}
                    transition={transition}
                  >
                    {label}
                  </motion.span>
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center text-current"
                    animate={{ opacity: iconOnly ? 1 : 0, scale: iconOnly ? 1 : 0.76 }}
                    transition={transition}
                  >
                    <Icon size={17} strokeWidth={1.7} />
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
