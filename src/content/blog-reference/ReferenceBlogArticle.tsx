import { useEffect, type ReactNode } from "react";
import { usePageSeo } from "../../lib/seo";
import { ArticleTopicPills } from "../../components/blog/ArticleTopicPills";
import "./blog-shared.css";
import "./blogs-inner-complex.css";

export type ArticleMetadata = {
  slug: string;
  title: string;
  h1: string;
  description: string;
};

export default function ReferenceBlogArticle({ data, children }: { data: ArticleMetadata; children: ReactNode }) {
  usePageSeo({
    title: data.title,
    description: data.description,
    path: `/blogs/${data.slug}`,
    type: "article",
    socialTitle: data.title,
    socialDescription: data.description,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: data.h1,
      description: data.description,
      author: { "@type": "Person", name: "Deepak Sharma" },
      mainEntityOfPage: `https://www.codenirmata.com/blogs/${data.slug}`,
    },
  });

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.reference-blog-root[data-slug="${data.slug}"]`);
    if (!root) return;
    root.classList.add("js");
    document.documentElement.classList.add("js");
    const article = root.querySelector<HTMLElement>(".article");
    const sections = [...root.querySelectorAll<HTMLElement>(".article-section")];
    const links = [...root.querySelectorAll<HTMLAnchorElement>("#toc-nav a")];
    const fill = root.querySelector<HTMLElement>(".reading-fill");
    let pending = false;

    const updateNavigation = () => {
      const offset = Math.min(140, window.innerHeight * 0.22);
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) active = section;
        else break;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1];
      }
      if (active) {
        for (const link of links) {
          const selected = link.hash === `#${active.id}`;
          link.classList.toggle("active", selected);
          if (selected) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
      if (article && fill) {
        const bounds = article.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (offset - bounds.top) / Math.max(1, bounds.height - window.innerHeight + offset)));
        fill.style.width = `${progress * 100}%`;
      }
      pending = false;
    };
    const queueNavigation = () => {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(updateNavigation);
      }
    };
    window.addEventListener("scroll", queueNavigation, { passive: true });
    window.addEventListener("resize", queueNavigation);
    window.addEventListener("load", queueNavigation);
    queueNavigation();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealItems = [...root.querySelectorAll<HTMLElement>(".reveal")];
    let observer: IntersectionObserver | null = null;
    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((items) => items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add("visible");
          observer?.unobserve(item.target);
        }
      }), { threshold: 0.05 });
    }
    if (observer) revealItems.forEach((item) => observer?.observe(item));
    else revealItems.forEach((item) => item.classList.add("visible"));

    const faqCleanup: Array<() => void> = [];
    for (const button of root.querySelectorAll<HTMLButtonElement>(".faq button[aria-controls]")) {
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const content = panel?.firstElementChild;
      if (!panel || !content) continue;
      panel.style.height = "0px";
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      const toggle = () => {
        const opening = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(opening));
        panel.inert = !opening;
        panel.setAttribute("aria-hidden", String(!opening));
        panel.style.height = opening ? `${content.scrollHeight}px` : "0px";
        if (opening && reducedMotion.matches) panel.style.height = "auto";
      };
      button.addEventListener("click", toggle);
      faqCleanup.push(() => button.removeEventListener("click", toggle));
    }

    return () => {
      window.removeEventListener("scroll", queueNavigation);
      window.removeEventListener("resize", queueNavigation);
      window.removeEventListener("load", queueNavigation);
      observer?.disconnect();
      faqCleanup.forEach((cleanup) => cleanup());
    };
  }, [data.slug]);

  return <div className="reference-blog-root" data-slug={data.slug}>{children}<ArticleTopicPills slug={data.slug} /></div>;
}
