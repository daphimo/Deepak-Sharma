import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import { mountVante } from './vanteEngine';
import { supabase } from '@/lib/supabaseClient';
import { safeImageUrl } from '@/lib/portfolio-urls';
import './vante.css';

type ProjectRow = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  desktop_image: string | null;
  mobile_image: string | null;
  category: string | null;
};

type VanteProject = { id: string; title: string; image: string; href: string; category: string };

export default function VanteHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<VanteProject[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'empty' | 'error'>('loading');
  const [quoteVisible, setQuoteVisible] = useState(false);
  useEffect(() => {
    const shell = rootRef.current?.closest('.portfolio-shell') as HTMLElement | null;
    const oldOverflowX = shell?.style.overflowX ?? '';
    const oldOverflowY = shell?.style.overflowY ?? '';
    if (shell) { shell.style.overflowX = 'clip'; shell.style.overflowY = 'visible'; }
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (shell) { shell.style.overflowX = oldOverflowX; shell.style.overflowY = oldOverflowY; }
    };
  }, []);

  useEffect(() => {
    const intro = rootRef.current?.querySelector('.vante-quote--intro');
    const onScroll = () => intro?.classList.toggle('is-scrolling', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      const rows: ProjectRow[] = [];
      const pageSize = 1000;
      for (let from = 0; mounted; from += pageSize) {
        const { data, error } = await supabase
          .from('project')
          .select('id, name, slug, image, desktop_image, mobile_image, category')
          .order('created_at', { ascending: false, nullsFirst: false })
          .range(from, from + pageSize - 1);
        if (!mounted) return;
        if (error) { setStatus('error'); return; }
        const page = (data ?? []) as ProjectRow[];
        rows.push(...page);
        if (page.length < pageSize) break;
      }
      if (!mounted) return;
      const loaded = rows.flatMap((project) => {
        const image = safeImageUrl(project.desktop_image) || safeImageUrl(project.image) || safeImageUrl(project.mobile_image);
        if (!image) return [];
        return [{
          id: project.id,
          title: project.name,
          image,
          href: `/projects/${encodeURIComponent(project.slug)}`,
          category: project.category || 'Project',
        }];
      });
      setProjects(loaded);
      setStatus(loaded.length ? 'ready' : 'empty');
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!rootRef.current || status !== 'ready') return;
    return mountVante(rootRef.current, projects);
  }, [projects, status]);

  useEffect(() => {
    const cta = rootRef.current?.querySelector('.vante-quote--footer');
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setQuoteVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(cta);
    return () => observer.disconnect();
  }, [status]);

  return (
    <div ref={rootRef} className="vante-root">
      <section className="vante-intro" aria-label="Cinematic introduction">
        {/* <Link className="vante-quote vante-quote--intro" to="/contact">GET A QUOTE <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.2" /></svg></Link> */}
        <div id="track">
          <main className="stage" id="stage">
            <h1 aria-label="Craft in motion">
              <div className="hl" id="l1" aria-hidden="true"><span>CRAFT IN</span></div>
              <div className="hl" id="l2" aria-hidden="true"><span>MOTION</span></div>
            </h1>
            <div id="cap">Web development and ecommerce case studies.</div>
            <div id="glow" />
            <div id="cross"><i>+</i></div>
            <div id="rule" />
            <canvas id="gl" aria-hidden="true" />
            <div id="name" />
            {status === 'loading' && <div className="vante-load-status" role="status">LOADING PROJECTS</div>}
            {status === 'empty' && <div className="vante-load-status" role="status">NO PROJECT IMAGES AVAILABLE</div>}
            {status === 'error' && <div className="vante-load-status" role="status">PROJECTS UNAVAILABLE</div>}
          </main>
        </div>
      </section>

      <section className="vante-projects" aria-label="Selected projects">
        {status === 'loading' && <p className="vante-gallery-status" role="status">LOADING PROJECTS</p>}
        {status === 'error' && <p className="vante-gallery-status" role="status">PROJECTS UNAVAILABLE</p>}
        {status === 'empty' && <p className="vante-gallery-status" role="status">NO PROJECTS AVAILABLE</p>}
        {status === 'ready' && <div className="vante-project-grid mx-auto grid w-full max-w-[1000px] grid-cols-3 gap-[clamp(18px,2.1vw,30px)] [@media(max-width:760px)]:grid-cols-2 [@media(max-width:760px)]:gap-4 [@media(max-width:520px)]:grid-cols-1">
          {projects.map((project, index) => (
            <Link className="vante-project-card" to={project.href} key={project.id} style={{ '--card-index': index } as CSSProperties}>
              <img className="block w-full aspect-[1.62] object-cover bg-[#080808]" src={project.image} alt={project.title} loading={index < 6 ? 'eager' : 'lazy'} />
              <span className="vante-project-label"><span>{project.title}</span><span>{project.category}</span></span>
            </Link>
          ))}
        </div>}
        {status === 'ready' && <Link className={`vante-quote vante-quote--footer${quoteVisible ? ' is-visible' : ''}`} to="/contact">
          GET A QUOTE <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.2" /></svg>
        </Link>}
      </section>
    </div>
  );
}
