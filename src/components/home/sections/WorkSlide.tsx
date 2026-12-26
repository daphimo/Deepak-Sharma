import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import OrbitImages, { type OrbitImage } from "@/components/OrbitImages";
import { supabase } from "@/lib/supabaseClient";
import { safeImageUrl } from "@/lib/portfolio-urls";
import { withRequestRetry } from "@/lib/request-timeout";

const MAX_ORBIT_PROJECTS = 12;
const PROJECT_QUERY_LIMIT = 48;

type ProjectRow = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  desktop_image: string | null;
  mobile_image: string | null;
  category: string | null;
  created_at: string | null;
  status: string;
};

type OrbitProject = {
  id: string;
  title: string;
  href: string;
  image: string;
  category: string;
};

type OrbitSize = { width: number; height: number };

let projectsRequest: Promise<OrbitProject[]> | null = null;

async function imageIsUsable(src: string): Promise<boolean> {
  const image = new Image();
  image.src = src;
  try {
    await image.decode();
  } catch {
    if (!image.complete) {
      await new Promise<void>((resolve) => {
        image.onload = () => resolve();
        image.onerror = () => resolve();
      });
    }
  }
  return image.naturalWidth > 0 && image.naturalHeight > 0;
}

async function loadOrbitProjects(): Promise<OrbitProject[]> {
  const { data, error } = await withRequestRetry(() => supabase
    .from("project")
    .select("id, name, slug, image, desktop_image, mobile_image, category, created_at, status")
    .eq("status", "Completed")
    .order("created_at", { ascending: false, nullsFirst: false })
    .limit(PROJECT_QUERY_LIMIT), 10000, "Selected work request");

  if (error) throw error;

  const seenImages = new Set<string>();
  const candidates = ((data ?? []) as ProjectRow[]).flatMap((project) => {
    const image = safeImageUrl(project.desktop_image) || safeImageUrl(project.image) || safeImageUrl(project.mobile_image);
    if (!image || seenImages.has(image)) return [];
    seenImages.add(image);
    return [{
      id: project.id,
      title: project.name,
      href: `/projects/${encodeURIComponent(project.slug)}`,
      image,
      category: project.category || "Project",
    }];
  });

  const validProjects: OrbitProject[] = [];
  for (let start = 0; start < candidates.length && validProjects.length < MAX_ORBIT_PROJECTS; start += 4) {
    const batch = candidates.slice(start, start + 4);
    const results = await Promise.all(batch.map(async (project) => ({ project, valid: await imageIsUsable(project.image) })));
    validProjects.push(...results.filter((result) => result.valid).map((result) => result.project));
  }

  return validProjects.slice(0, MAX_ORBIT_PROJECTS);
}

function getOrbitProjects() {
  if (!projectsRequest) {
    projectsRequest = loadOrbitProjects().catch((error: unknown) => {
      projectsRequest = null;
      throw error;
    });
  }
  return projectsRequest;
}

export default function WorkSlide({ isActive = false }: { isActive?: boolean }) {
  const orbitHostRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<OrbitProject[]>([]);
  const [projectStatus, setProjectStatus] = useState<"loading" | "ready" | "empty" | "error">("loading");
  const [orbitSize, setOrbitSize] = useState<OrbitSize>({ width: 0, height: 0 });
  const [focusedProjectIndex, setFocusedProjectIndex] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    void getOrbitProjects().then((loaded) => {
      if (!mounted) return;
      setProjects(loaded);
      setProjectStatus(loaded.length ? "ready" : "empty");
    }).catch(() => {
      if (mounted) setProjectStatus("error");
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const host = orbitHostRef.current;
    if (!host) return;
    const measure = () => {
      const { width, height } = host.getBoundingClientRect();
      setOrbitSize((current) => current.width === width && current.height === height ? current : { width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const orbitImages: OrbitImage[] = projects.map((project) => ({ src: project.image, alt: project.title }));
  const itemSize = Math.round(Math.min(90, Math.max(38, orbitSize.width * 0.071)));
  const radiusX = Math.round(Math.min(340, Math.max(40, orbitSize.width * 0.39)));
  const radiusY = Math.round(Math.min(82, Math.max(34, orbitSize.height * 0.15)));
  const canShowOrbit = isActive && projectStatus === "ready" && orbitSize.width > 0;

  return (
    <div className="work-slide relative isolate h-full min-h-0 w-full overflow-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(213,239,118,0.045),transparent_42%),radial-gradient(ellipse_at_50%_55%,#1b1e1b_0%,#151715_68%,#111310_100%)]" />

      <h2 className="pointer-events-none absolute left-[clamp(24px,7vw,110px)] top-[clamp(24px,7vh,64px)] z-10 m-0 whitespace-nowrap text-[clamp(2rem,8.25vw,7.75rem)] font-medium leading-[.9] tracking-[-.04em] text-[#f1efe8] max-[640px]:text-[clamp(2.6rem,11vw,3.6rem)]">Selected Work.</h2>

      <div ref={orbitHostRef} aria-label="Selected project images" className="pointer-events-none absolute bottom-[18%] left-[clamp(12px,5vw,72px)] right-[clamp(3.5rem,6vw,6rem)] top-[16%] grid place-items-center">
        {canShowOrbit && <OrbitImages
          images={orbitImages}
          shape="ellipse"
          radiusX={radiusX}
          radiusY={radiusY}
          rotation={-8}
          duration={30}
          itemSize={itemSize}
          depth={0.34}
          showPath
          radius={160}
          itemRadius={14}
          shadow={0.3}
          hoverScale={1.08}
          hoverSpeed={0.3}
          pathDash={0}
          pathColor="rgba(241,239,232,0.18)"
          pathWidth={1}
          direction="normal"
          easing="linear"
          fill
          alignToPath={false}
          draggable
          clickToFront
          onItemClick={(index) => setFocusedProjectIndex(index)}
          paused={!isActive}
          intro
          className="pointer-events-auto max-w-full"
        />}
      </div>

      <p aria-live="polite" className="sr-only">{focusedProjectIndex === null ? "" : `${projects[focusedProjectIndex]?.title ?? "Project"} moved to the front.`}</p>

      {projectStatus !== "ready" && <p role="status" className="sr-only">{projectStatus === "loading" ? "Loading selected work…" : projectStatus === "error" ? "Project details are unavailable right now." : "No image-ready projects are available yet."}</p>}

      <Link to="/projects" className="absolute bottom-[clamp(28px,9vh,86px)] left-[clamp(24px,7vw,110px)] z-20 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#c6ff3d] px-6 py-3 text-sm font-semibold tracking-[-.02em] text-[#10110f] shadow-[0_8px_32px_#c6ff3d24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] max-[640px]:bottom-[clamp(68px,8vh,80px)] max-[640px]:left-1/2 max-[640px]:-translate-x-1/2 max-[640px]:whitespace-nowrap">Explore Projects <ArrowRight aria-hidden="true" className="size-4" /></Link>
    </div>
  );
}
