import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, House, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import "./PublicHeader.css";

const MotionLink = motion.create(Link);
const scrollOnThreshold = 88;
const scrollOffThreshold = 54;

const navigation = [
  { to: "/", label: "Home", Icon: House, slide: 0, isActive: (path: string) => path === "/" },
  { to: "/projects", label: "Projects", Icon: BriefcaseBusiness, isActive: (path: string) => path === "/projects" || path.startsWith("/projects/") },
  { to: "/contact", label: "Contact", Icon: Mail, isActive: (path: string) => path === "/contact" },
];

export default function PublicHeader() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const [compact, setCompact] = useState(() => window.scrollY > scrollOnThreshold);
  const compactRef = useRef(compact);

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
    <header className={`public-header fixed inset-x-0 top-0 z-[80] h-14 w-full text-[#f1efe8]${compact ? " public-header--compact" : ""}`}>
      <nav aria-label="Main navigation" className="mx-auto flex h-full w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.ul layout className="flex items-center gap-4 sm:gap-6" transition={transition}>
          {navigation.map(({ to, label, Icon, slide, isActive }) => {
            const active = isActive(currentPath);
            return (
              <motion.li layout key={label} transition={transition}>
                <MotionLink
                  to={to}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => {
                    if (slide !== undefined && currentPath === "/") {
                      event.preventDefault();
                      goToSlide(slide);
                    }
                  }}
                  data-compact={compact ? "true" : "false"}
                  className={`public-header-link${compact ? " public-header-link--compact" : ""}${active ? " public-header-link--active" : ""}`}
                  transition={transition}
                >
                  <motion.span
                    aria-hidden="true"
                    className="public-header-link__label"
                    animate={{ opacity: compact ? 0 : 1, scale: compact ? 0.9 : 1, width: compact ? 0 : "auto" }}
                    transition={transition}
                  >
                    {label}
                  </motion.span>
                  <motion.span
                    aria-hidden="true"
                    className="public-header-link__icon"
                    animate={{ opacity: compact ? 1 : 0, scale: compact ? 1 : 0.76 }}
                    transition={transition}
                  >
                    <Icon size={17} strokeWidth={1.7} />
                  </motion.span>
                </MotionLink>
              </motion.li>
            );
          })}
        </motion.ul>
      </nav>
    </header>
  );
}
