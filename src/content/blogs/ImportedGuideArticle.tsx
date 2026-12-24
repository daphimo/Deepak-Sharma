import { useEffect, useRef, type ReactNode } from "react";
import { usePageSeo } from "../../lib/seo";

type GuideArticleProps = {
  slug: string;
  title: string;
  description: string;
  styles: string;
  children: ReactNode;
};

export default function ImportedGuideArticle({ slug, title, description, styles, children }: GuideArticleProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  usePageSeo({
    title,
    description,
    path: `/blogs/${slug}`,
    type: "article",
    socialTitle: title,
    socialDescription: description,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description,
      author: { "@type": "Person", name: "Deepak Sharma" },
      mainEntityOfPage: `https://www.codenirmata.com/blogs/${slug}`,
    },
  });

  useEffect(() => {
    const style = document.createElement("style");
    style.dataset.importedGuide = slug;
    style.textContent = styles;
    document.head.append(style);

    const root = rootRef.current;
    if (!root) return () => style.remove();
    const select = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const progress = one<HTMLElement>("#reading-progress");
    const links = select<HTMLAnchorElement>("[data-toc]");
    const chapters = select<HTMLElement>("[data-chapter]");
    const updateReading = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${max > 0 ? Math.min(100, (top / max) * 100) : 0}%`;
      let activeId = chapters[0]?.id;
      for (const chapter of chapters) if (chapter.getBoundingClientRect().top < 180) activeId = chapter.id;
      links.forEach((link) => {
        if (link.hash === `#${activeId}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    let queued = false;
    const onScroll = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(() => { queued = false; updateReading(); });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateReading);
    updateReading();

    const updateChecks = () => {
      const checks = select<HTMLInputElement>("[data-check]");
      const completed = checks.filter((check) => check.checked).length;
      const checkCount = one<HTMLElement>("#check-count");
      const checkFill = one<HTMLElement>("#check-fill");
      if (checkCount) checkCount.textContent = `${completed} / ${checks.length} completed`;
      if (checkFill) checkFill.style.width = `${checks.length ? (completed / checks.length) * 100 : 0}%`;
    };
    const resetChecks = () => { select<HTMLInputElement>("[data-check]").forEach((check) => { check.checked = false; }); updateChecks(); };
    updateChecks();

    const filterFaq = () => {
      const search = one<HTMLInputElement>("#faq-search");
      const rows = select<HTMLElement>("[data-faq]");
      const empty = one<HTMLElement>("#faq-empty");
      const query = search?.value.trim().toLowerCase() ?? "";
      let visible = 0;
      rows.forEach((row) => {
        const matches = row.textContent?.toLowerCase().includes(query) ?? false;
        row.hidden = !matches;
        if (matches) visible += 1;
      });
      if (empty) empty.hidden = visible > 0;
    };
    const openFaq = () => select<HTMLElement>("[data-faq]").filter((row) => !row.hidden).forEach((row) => { if (row instanceof HTMLDetailsElement) row.open = true; });
    const closeFaq = () => select<HTMLElement>("[data-faq]").forEach((row) => { if (row instanceof HTMLDetailsElement) row.open = false; });

    const updateCalculator = () => {
      const calc = select<HTMLInputElement>("[data-calc]");
      const values = calc.map((input) => Math.max(0, Number(input.value) || 0));
      const contribution = values[0] - values.slice(1, 6).reduce((sum, value) => sum + value, 0);
      const currency = calc[0]?.closest("label")?.textContent?.includes("₹") ? "₹" : "$";
      const contributionNode = one<HTMLElement>("#contribution");
      const breakevenNode = one<HTMLElement>("#breakeven");
      if (contributionNode) contributionNode.textContent = `${currency}${contribution.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
      if (breakevenNode) breakevenNode.textContent = contribution > 0 ? Math.ceil(values[6] / contribution).toLocaleString() : "Not reached";
    };
    if (select<HTMLInputElement>("[data-calc]").length) updateCalculator();

    const onInput = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement && target.id === "faq-search") filterFaq();
      if (target instanceof HTMLInputElement && target.matches("[data-calc]")) updateCalculator();
    };
    const onChange = (event: Event) => {
      if (event.target instanceof HTMLInputElement && event.target.matches("[data-check]")) updateChecks();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("#reset-check")) resetChecks();
      if (event.target.closest("#open-faq")) openFaq();
      if (event.target.closest("#close-faq")) closeFaq();
    };
    root.addEventListener("input", onInput);
    root.addEventListener("change", onChange);
    root.addEventListener("click", onClick);

    return () => {
      style.remove();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateReading);
      root.removeEventListener("input", onInput);
      root.removeEventListener("change", onChange);
      root.removeEventListener("click", onClick);
    };
  }, [slug, styles]);

  return <div ref={rootRef} className="min-h-screen">{children}</div>;
}
