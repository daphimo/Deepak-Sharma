import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { supabase } from "../lib/supabaseClient";
import type { Tables } from "../types/database.types";
import { sanitizeProjectRichContent, serializeRichContentToText } from "../lib/rich-content";
import { safeExternalWebUrl, safeImageUrl } from "../lib/portfolio-urls";
import { EditorialBackLink, EditorialCta, EditorialDetailFrame, EditorialEyebrow } from "../components/EditorialDetailFrame";
import ProjectMobileShowcase from "./ProjectMobileShowcase";
import { readProjectMetrics } from "../lib/project-metrics";
import { withRequestRetry } from "../lib/request-timeout";
import { PROFILE_IMAGE_URL, SITE_URL, siteStructuredData, usePageSeo } from "../lib/seo";
import OversizedClosingFooter from "../components/OversizedClosingFooter";
import { markInitialPageReady } from "../lib/portfolio-preloader-lifecycle";
import blogsData from "../data/blogs.json";
import blogTopicsData from "../data/blog-topics.json";
import { services } from "../data/services";

type Project = Tables<"project">;
type RelatedProject = Pick<Project, "id" | "name" | "slug" | "image" | "desktop_image" | "mobile_image" | "date" | "category">;

const dateLabel = (value?: string | null, options: Intl.DateTimeFormatOptions = { month: "long", day: "2-digit", year: "numeric" }) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-US", options);
};

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.section initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }} className={className}>{children}</motion.section>;
}

function ProjectContent({ number, title, html }: { number: string; title: string; html: string }) {
  return (
    <SectionReveal className="grid gap-5 border-t border-white/10 py-8 md:grid-cols-[100px_1fr] md:gap-10 md:py-12">
      <span className="font-mono text-sm tracking-widest text-[#c6ff3d]">{number}</span>
      <div className="grid gap-5 md:grid-cols-[minmax(180px,.65fr)_minmax(0,1.35fr)] md:gap-12">
        <h2 className="text-2xl font-medium tracking-[-.02em] sm:text-3xl">{title}</h2>
        <div className="editorial-richtext max-w-3xl text-[15px] leading-8 text-white/85" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </SectionReveal>
  );
}

export default function SupabaseProjectDetail() {
  const { slug } = useParams();
  const reduceMotion = useReducedMotion();
  const [project, setProject] = useState<Project | null>(null);
  const [related, setRelated] = useState<RelatedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setProject(null);
    setRelated([]);
    const fetchProject = async () => {
      try {
        if (!slug) throw new Error("Project slug missing");
        const { data, error: projectError } = await withRequestRetry(
          () => supabase.from("project").select("*").eq("slug", slug).single(), 10000, "Project request",
        );
        if (projectError) throw projectError;
        if (!active) return;
        setProject(data);
        const { data: relatedData, error: relatedError } = await withRequestRetry(() => supabase.from("project")
          .select("id, name, slug, image, desktop_image, mobile_image, date, category")
          .neq("slug", slug)
          .order("created_at", { ascending: false })
          .limit(3), 8000, "Related projects request");
        if (relatedError) console.warn("[portfolio] Related projects unavailable", relatedError.message);
        if (active) setRelated((relatedData ?? []) as RelatedProject[]);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Failed to load project");
      } finally {
        if (active) {
          setLoading(false);
          markInitialPageReady();
        }
      }
    };
    void fetchProject();
    return () => { active = false; };
  }, [slug]);

  const heroImage = useMemo(() => safeImageUrl(project?.desktop_image) || safeImageUrl(project?.image) || safeImageUrl(project?.mobile_image) || "/files/fallback_desktop.png", [project]);
  const images = useMemo(() => {
    if (!project) return [];
    return [project.image, project.desktop_image]
      .map((value) => safeImageUrl(value))
      .filter((value): value is string => Boolean(value) && value !== heroImage)
      .filter((value, index, all) => all.indexOf(value) === index);
  }, [project, heroImage]);
  const projectUrl = safeExternalWebUrl(project?.project_url);
  // `mobile_image` is this project's replaceable full-page phone screenshot.
  const mobilePreviewImage = safeImageUrl(project?.mobile_image);
  const projectMetrics = useMemo(() => readProjectMetrics(project?.metrics), [project?.metrics]);
  const relatedServices = project ? services.filter((service) => service.projectSlugs.includes(project.slug)) : [];
  const relatedServicePaths = new Set(relatedServices.map((service) => `/services/${service.slug}`));
  const relatedArticleSlugs = Object.entries(blogTopicsData.articles)
    .filter(([, entry]) => relatedServicePaths.has(entry.servicePath))
    .map(([articleSlug]) => articleSlug)
    .slice(0, 5);
  const relatedArticles = relatedArticleSlugs.map((articleSlug) => blogsData.find((blog) => blog.slug === articleSlug)).filter((blog) => blog !== undefined);
  const challenge = useMemo(() => sanitizeProjectRichContent(project?.problems), [project?.problems]);
  const approach = useMemo(() => sanitizeProjectRichContent(project?.solutions), [project?.solutions]);
  const outcome = useMemo(() => sanitizeProjectRichContent(project?.results), [project?.results]);
  const canonicalPath = slug ? `/projects/${encodeURIComponent(slug)}` : "/projects";
  const projectType = [project?.type, project?.category, project?.subcategory].filter(Boolean).join(" · ") || "Web development";
  const defaultProjectTitle = project ? `${project.name} | ${projectType} Case Study by Deepak Sharma` : `${slug?.replace(/-/g, " ") || "Selected project"} | Deepak Sharma`;
  const projectSummary = [project?.solutions, project?.problems, project?.results].map(serializeRichContentToText).find(Boolean);
  const defaultProjectDescription = project ? `${project.name} is a ${projectType.toLowerCase()} case study by Deepak Sharma. ${projectSummary || `Explore the project work and implementation details for ${project.name}.`}`.slice(0, 300) : `Explore ${slug?.replace(/-/g, " ") || "this project"}: project details by Deepak Sharma.`;
  const pageTitle = project?.seo_title?.trim() || defaultProjectTitle;
  const pageDescription = project?.seo_description?.trim() || defaultProjectDescription;
  const projectStructuredData = useMemo(() => project ? siteStructuredData(
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}${canonicalPath}#case-study`,
        "name": project.name,
        "url": new URL(canonicalPath, SITE_URL).href,
        "description": pageDescription,
        "image": heroImage.startsWith("http") ? heroImage : new URL(heroImage, SITE_URL).href,
        "author": {
          "@id": `${SITE_URL}/#person`,
          "name": "Deepak Sharma",
          "url": SITE_URL,
          "image": PROFILE_IMAGE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}${canonicalPath}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Projects", "item": `${SITE_URL}/projects` },
          { "@type": "ListItem", "position": 3, "name": project.name, "item": new URL(canonicalPath, SITE_URL).href },
        ],
      },
    ) : undefined, [canonicalPath, heroImage, pageDescription, project]);

  usePageSeo({
    title: pageTitle,
    description: pageDescription,
    path: canonicalPath,
    image: project ? (heroImage.startsWith("http") ? heroImage : new URL(heroImage, SITE_URL).href) : undefined,
    socialTitle: project?.social_title || undefined,
    socialDescription: project?.social_description || undefined,
    socialImage: safeImageUrl(project?.social_image) || undefined,
    type: project ? "article" : "website",
    structuredData: projectStructuredData,
    project: project ?? undefined,
  });

  if (loading) return <EditorialDetailFrame><div className="grid min-h-dvh place-items-center px-6 text-sm text-white/75">Loading project&#8230;</div></EditorialDetailFrame>;
  if (error || !project) return <EditorialDetailFrame><div className="grid min-h-dvh place-items-center px-6 text-center"><div><p className="text-white/65">{error || "Project not found."}</p><Link to="/projects" className="mt-5 inline-flex rounded-sm border border-white/15 px-4 py-2 text-sm text-white transition-colors hover:border-[#c6ff3d]/50 hover:text-[#c6ff3d]">Back to projects</Link></div></div></EditorialDetailFrame>;

  const metadata = [
    ["Category", project.category], ["Subcategory", project.subcategory], ["Status", project.status],
    ["Date", dateLabel(project.date, { month: "short", day: "2-digit", year: "numeric" })],
    ["Designer", project.designer], ["Project type", project.type], ["Location", project.location],
  ];

  return (
    <EditorialDetailFrame>
      <main className="mx-auto w-full max-w-7xl px-5 pb-4 pt-7 sm:px-8 sm:pt-10 lg:px-10">
        <header>
        <div className="flex items-center justify-between gap-4"><EditorialBackLink to="/projects">All projects</EditorialBackLink>{projectUrl && <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-3.5 py-2 text-xs text-white/75 transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]">View live <FiExternalLink aria-hidden="true" /></a>}</div>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} className="pb-8 pt-14 sm:pb-11 sm:pt-20 lg:pt-24">
            <EditorialEyebrow>{project.category || "Selected work"}{project.subcategory ? ` / ${project.subcategory}` : ""}</EditorialEyebrow>
            <h1 className="mt-5 max-w-5xl text-5xl font-medium leading-[.98]  sm:text-6xl md:text-7xl lg:text-[clamp(4.5rem,9vw,8.5rem)]">{project.name}</h1>
            {projectSummary && <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{projectSummary.slice(0, 320)}</p>}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/75">{project.date && <span>{dateLabel(project.date)}</span>}{project.type && <span>{project.type}</span>}{project.location && <span>{project.location}</span>}</div>
            {!!project.tags?.length && <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/12 px-3 py-1.5 text-[11px] text-white/80">{tag}</span>)}</div>}
          </motion.div>
        </header>

        <motion.figure initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111311] p-3 sm:rounded-2xl sm:p-5 lg:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#ffffff0b,transparent_60%)]" />
          <img src={heroImage} alt={`${project.name} project preview`} className="relative mx-auto max-h-[min(76vh,900px)] w-full object-contain" />
        </motion.figure>

        <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 lg:py-28">
          <div className="min-w-0">
            <div className="mb-6"><EditorialEyebrow>Behind the work</EditorialEyebrow><h2 className="mt-4 text-3xl font-medium tracking-[-.025em] sm:text-4xl">From first challenge to final experience.</h2></div>
            {challenge && <ProjectContent number="01" title="The Challenge" html={challenge} />}
            {approach && <ProjectContent number="02" title="The Approach" html={approach} />}
            {outcome && <ProjectContent number="03" title="The Outcome" html={outcome} />}
          </div>
          <aside className="h-fit border-t border-white/10 pt-5 lg:sticky lg:top-8 lg:border-t-0 lg:pt-0">
            <EditorialEyebrow>Project details</EditorialEyebrow>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">{metadata.map(([label, value]) => <div key={label} className="flex items-start justify-between gap-4 py-3.5 text-xs"><dt className="text-white/72">{label}</dt><dd className="max-w-[58%] text-right text-white/90">{value || "Not provided"}</dd></div>)}</dl>
            {projectUrl && <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-between rounded-sm bg-[#c6ff3d] px-4 py-3 text-sm font-semibold text-black">Open project <FiArrowUpRight /></a>}
          </aside>
        </div>

        {images.length > 0 && <section className="pb-16 sm:pb-20"><div className="mb-6 flex items-end justify-between gap-4"><div><EditorialEyebrow>More views</EditorialEyebrow><h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">A closer look</h2></div><span className="font-mono text-[10px] text-white/65">{String(images.length).padStart(2, "0")} IMAGES</span></div><div className="grid items-start gap-4 sm:grid-cols-2">{images.map((src, index) => <figure key={src} className={`overflow-hidden rounded-xl border border-white/10 bg-[#111311] p-3 sm:p-4 ${index === 0 && images.length > 1 ? "sm:row-span-2" : ""}`}><img src={src} alt={`${project.name} additional view ${index + 1}`} loading="lazy" className="mx-auto max-h-[780px] w-full object-contain transition-transform duration-500 hover:scale-[1.015] motion-reduce:transition-none" /></figure>)}</div></section>}

        <ProjectMobileShowcase key={project.slug} projectName={project.name} mobilePreviewImage={mobilePreviewImage} metrics={projectMetrics} />

        {(relatedServices.length > 0 || relatedArticles.length > 0) && <section className="grid gap-8 border-t border-white/10 py-12 sm:py-16 md:grid-cols-2 md:gap-12" aria-label="Related services and guides">
          {relatedServices.length > 0 && <div>
            <EditorialEyebrow>Related services</EditorialEyebrow>
            <ul className="mt-4 grid gap-4">{relatedServices.map((service) => <li key={service.slug}><Link className="text-sm text-white/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#c6ff3d]" to={`/services/${service.slug}`}>{service.title.replace(" | Deepak Sharma", "")}</Link><p className="mt-1 text-xs leading-5 text-white/55">{service.projectNotes[project.slug]}</p></li>)}</ul>
          </div>}
          {relatedArticles.length > 0 && <div>
            <EditorialEyebrow>Related guides</EditorialEyebrow>
            <ul className="mt-4 grid gap-3">{relatedArticles.map((blog) => <li key={blog.slug}><Link className="text-sm text-white/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#c6ff3d]" to={blog.route}>{blog.title.replace(/\.$/, "")}</Link></li>)}</ul>
          </div>}
        </section>}

        {related.length > 0 && <section className="border-t border-white/10 py-14 sm:py-20"><div className="mb-7 flex items-end justify-between gap-4"><div><EditorialEyebrow>Keep exploring</EditorialEyebrow><h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">More selected work</h2></div><Link to="/projects" className="text-xs text-white/75 transition-colors hover:text-[#c6ff3d]">All projects ↗</Link></div><div className="grid gap-4 md:grid-cols-3">{related.map((item, index) => { const image = safeImageUrl(item.image) || safeImageUrl(item.desktop_image) || safeImageUrl(item.mobile_image) || "/files/fallback_desktop.png"; return <Link key={item.id} to={`/projects/${item.slug}`} className="group overflow-hidden rounded-sm border border-white/10 bg-[#111311] transition-colors hover:border-[#c6ff3d]/40"><div className="aspect-[1.45] overflow-hidden bg-[#0e100e] p-3"><img src={image} alt={item.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none" /></div><div className="flex items-center justify-between gap-4 p-4"><div><p className="text-sm font-medium">{item.name}</p><p className="mt-1 text-[11px] text-white/70">{item.category || dateLabel(item.date, { month: "short", year: "numeric" }) || "Selected work"}</p></div><span className="text-white/65 transition-colors group-hover:text-[#c6ff3d]" aria-hidden="true">↗</span></div><span className="sr-only">Related project {index + 1}</span></Link>; })}</div></section>}
      </main>
      <EditorialCta />
      <OversizedClosingFooter />
    </EditorialDetailFrame>
  );
}
