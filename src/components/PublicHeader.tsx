import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BookOpenText, BriefcaseBusiness, House, Mail, Wrench, LibraryBig, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const scrollOnThreshold = 88;
const scrollOffThreshold = 54;

const navigation = [
  { to: "/", label: "Intro", Icon: House, slide: 0, isActive: (path: string) => path === "/" },
  { to: "/projects", label: "Work", Icon: BriefcaseBusiness, isActive: (path: string) => path === "/projects" || path.startsWith("/projects/") },
  { to: "/resources", label: "Resources", Icon: LibraryBig, isActive: (path: string) => path === "/resources" || path.startsWith("/resources/") },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement>(null);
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
    setMobileMenuOpen(false);
    const next = window.scrollY > scrollOnThreshold;
    compactRef.current = next;
    setCompact(next);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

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
      <nav aria-label="Main navigation" className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:justify-center sm:px-6 lg:px-8">
        <ul className="hidden items-center gap-2 sm:flex sm:gap-6">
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
                  className="relative inline-flex h-10 w-10 min-w-10 items-center justify-center overflow-hidden border border-[rgb(241_239_232_/_20%)] p-0 text-[rgb(241_239_232_/_72%)] font-medium text-[10px] tracking-normal leading-none uppercase transition-[width_420ms_cubic-bezier(0.22,1,0.36,1),min-width_420ms_cubic-bezier(0.22,1,0.36,1),border-color_260ms_ease,color_260ms_ease] hover:text-[#c6ff3d] focus-visible:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#c6ff3d] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#c6ff3d] after:content-[''] after:transition-transform after:duration-[320ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 aria-[current=page]:after:origin-left aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none aria-[current=page]:text-[#c6ff3d] data-[compact=true]:hover:border-[#c6ff3d] data-[compact=true]:focus-visible:border-[#c6ff3d] data-[compact=true]:aria-[current=page]:border-[#c6ff3d] sm:w-auto sm:min-w-0 sm:border-transparent sm:tracking-[0.16em] sm:data-[compact=true]:w-10 sm:data-[compact=true]:min-w-10 sm:data-[compact=true]:border-[rgb(241_239_232_/_20%)] sm:data-[compact=true]:tracking-normal"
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
        <button ref={mobileMenuButton} type="button" className="inline-flex size-10 items-center justify-center rounded-sm border border-white/20 text-[#f1efe8] hover:border-[#c6ff3d] hover:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d] sm:hidden" aria-label={mobileMenuOpen ? "Close main navigation" : "Open main navigation"} aria-expanded={mobileMenuOpen} aria-controls="public-mobile-navigation" onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
        {mobileMenuOpen && <ul id="public-mobile-navigation" aria-label="Pages" className="absolute top-full right-4 left-4 grid gap-1 rounded-xl border border-[#343830] bg-[#151713] p-2 shadow-2xl sm:hidden">
          {navigation.map(({ to, label, slide, isActive }) => {
            const active = isActive(currentPath);
            return <li key={label}><Link to={to} aria-current={active ? "page" : undefined} onClick={(event) => {
              setMobileMenuOpen(false);
              if (slide !== undefined && currentPath === "/") { event.preventDefault(); goToSlide(slide); }
            }} className="relative flex min-h-11 items-center overflow-hidden rounded-lg px-3 text-sm text-white/75 hover:bg-white/5 hover:text-[#c6ff3d] aria-[current=page]:text-[#c6ff3d] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c6ff3d] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#c6ff3d] after:content-[''] after:transition-transform after:duration-[320ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 aria-[current=page]:after:origin-left aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none">{label}</Link></li>;
          })}
        </ul>}
      </nav>
    </header>
  );
}
