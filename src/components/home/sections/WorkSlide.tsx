import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { safeImageUrl } from "@/lib/portfolio-urls";

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export interface FormationCard {
  title: string;
  category: string;
  client: string;
  year: string;
  blurb: string;
  image: string;
  href?: string;
}

type ProjectRow = {
  name: string;
  slug: string;
  image: string | null;
  desktop_image: string | null;
  mobile_image: string | null;
  category: string | null;
  subcategory: string | null;
  seo_description: string | null;
  project_url: string | null;
};

export type FormationMode = "flat" | "tilt" | "ring" | "gallery";

export interface FormationsProps {
  /** Cards shown on the wall. Defaults to the built-in glass displacement set. */
  cards?: FormationCard[];
  /** Starting formation. */
  formation?: FormationMode;
  /** Card size multiplier (0.5 â€“ 1.5). */
  cardSize?: number;
  /** Formation radius multiplier (0.4 â€“ 1.6). */
  radius?: number;
  /** Wall rotation in degrees (-180 â€“ 180). */
  rotation?: number;
  /** Cards get pushed away from the cursor with a wider radius. */
  pushRadius?: boolean;
  /** Cards get pushed away from the cursor with more force. */
  pushStrength?: boolean;
  /** Extra classes for the root. Defaults to full viewport height. */
  className?: string;
}

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };

/* -------------------------------------------------------------------------- */
/*                                  Defaults                                  */
/* -------------------------------------------------------------------------- */

const CARDS: FormationCard[] = [];

const MOBILE_BREAKPOINT = 640, CARD_ASPECT = 1;
const MODES: FormationMode[] = ["flat", "ring"];
let projectShowcaseEntrancePlayed = false;
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const STYLES = `
.fm-card{position:absolute;transform-style:preserve-3d;backface-visibility:hidden;border-radius:12px;overflow:hidden;box-shadow:0 20px 60px #0008,0 2px 8px #0005;cursor:pointer;will-change:transform;background:color-mix(in oklab,var(--color-foreground) 8%,var(--color-background));transition:box-shadow .2s;opacity:1}
.fm-card:hover{box-shadow:0 25px 70px #000b,0 0 0 1px color-mix(in oklab,var(--color-foreground) 12%,transparent)}
.fm-card-image{width:100%;height:100%;object-fit:cover;filter:saturate(.98) contrast(1.03);display:block;pointer-events:none;-webkit-user-drag:none;opacity:1}
@media(max-width:760px){.work-slide{touch-action:pan-y pinch-zoom}}
.fm-curtain-top{transform:translateY(-100%)}
.fm-curtain-bot{transform:translateY(100%)}
.fm-lightbox{visibility:hidden;pointer-events:none}
.fm-lightbox.active{visibility:visible;pointer-events:all}
.fm-backdrop{pointer-events:none;transition:background .3s}
.fm-backdrop.active{background:color-mix(in oklab,var(--color-background) 85%,transparent);pointer-events:all}
@media(max-width:640px){
  .fm-card{transition:width .3s ease,height .3s ease,box-shadow .2s}
  .fm-gallery-tilt{transition:scale .3s ease}
  .fm-project-title{font-size:clamp(2.6rem,11vw,3.6rem)}
  .fm-project-cta{left:0;right:0;width:max-content;margin-inline:auto;bottom:clamp(68px,8vh,80px);white-space:nowrap}
}
.fm-lb-category:before{content:'';display:block;width:28px;height:1px;background:#ffffff66}
.fm-slider{-webkit-appearance:none;appearance:none;height:3px;border-radius:2px;background:color-mix(in oklab,var(--color-foreground) 14%,transparent);flex:1;margin:0 10px;cursor:pointer;outline:none}
.fm-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--color-foreground);cursor:pointer}
.fm-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:var(--color-foreground);cursor:pointer;border:0}
`;

/* -------------------------------------------------------------------------- */
/*                                  Formations                                */
/* -------------------------------------------------------------------------- */

export default function Formations({
  cards = CARDS,
  formation = "ring",
  cardSize = 2.4,
  radius = 1.5,
  rotation = 0,
  pushRadius = false,
  pushStrength = false,
  className,
}: FormationsProps) {
  const [projectCards, setProjectCards] = useState<FormationCard[]>(cards);
  const [projectStatus, setProjectStatus] = useState<"loading" | "ready" | "empty" | "error">("loading");

  useEffect(() => {
    let mounted = true;
    void supabase
      .from("project")
      .select("name, slug, image, desktop_image, mobile_image, category, subcategory, seo_description, project_url")
      .order("created_at", { ascending: false, nullsFirst: false })
      .limit(40)
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) { setProjectStatus("error"); return; }
        const loaded = ((data ?? []) as ProjectRow[]).flatMap((project) => {
          const image = safeImageUrl(project.desktop_image) || safeImageUrl(project.image) || safeImageUrl(project.mobile_image);
          if (!image) return [];
          return [{
            title: project.name,
            category: [project.category, project.subcategory].filter(Boolean).join(" · ") || "Project",
            client: project.project_url || "Deepak Sharma",
            year: "Selected work",
            blurb: project.seo_description || `Explore ${project.name}, a project by Deepak Sharma.`,
            image,
            href: `/projects/${encodeURIComponent(project.slug)}`,
          }];
        }).slice(0, 10);
        setProjectCards(loaded);
        setProjectStatus(loaded.length ? "ready" : "empty");
      });
    return () => { mounted = false; };
  }, []);

  const visibleCards = projectCards;
  const rootRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const galleryTiltRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const curtainTopRef = useRef<HTMLDivElement>(null);
  const curtainBotRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lbImgRef = useRef<HTMLImageElement>(null);
  const lbCloseRef = useRef<HTMLButtonElement>(null);
  const lbCategoryRef = useRef<HTMLDivElement>(null);
  const lbTitleRef = useRef<HTMLDivElement>(null);
  const lbBlurbRef = useRef<HTMLDivElement>(null);
  const lbClientRef = useRef<HTMLDivElement>(null);
  const lbYearRef = useRef<HTMLDivElement>(null);
  const lbProjectRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{ onModeChange: () => void } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<FormationMode>(formation);
  const [settings, setSettings] = useState({ cardSize, radius, rotation, pushRadius, pushStrength });

  // Live values read every frame by the animation loop
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  // Props drive the state; the panel can still override live
  useEffect(() => { setMode(formation); }, [formation]);
  useEffect(() => {
    setSettings({ cardSize, radius, rotation, pushRadius, pushStrength });
  }, [cardSize, radius, rotation, pushRadius, pushStrength]);

  // Switching formation: stop momentum and close any open card
  useEffect(() => {
    apiRef.current?.onModeChange();
  }, [mode]);

    const cardsKey = visibleCards.map(c => c.image + c.title).join("|");

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const wall = wallRef.current;
    const galleryTilt = galleryTiltRef.current;
    const title = titleRef.current;
    const cta = ctaRef.current;
    const dock = dockRef.current;
    const backdrop = backdropRef.current;
    const curtainTop = curtainTopRef.current;
    const curtainBot = curtainBotRef.current;
    const lightbox = lightboxRef.current;
    const lbImg = lbImgRef.current;
    const lbClose = lbCloseRef.current;
    const lbCategory = lbCategoryRef.current;
    const lbTitle = lbTitleRef.current;
    const lbBlurb = lbBlurbRef.current;
    const lbClient = lbClientRef.current;
    const lbYear = lbYearRef.current;
    const lbProject = lbProjectRef.current;
    if (!root || !wall || !galleryTilt || !title || !cta || !dock || !backdrop || !curtainTop || !curtainBot || !lightbox || !lbImg ||
        !lbClose || !lbCategory || !lbTitle || !lbBlurb || !lbClient || !lbYear || !lbProject) return;

    if (!visibleCards.length) return;

    let disposed = false;
    let raf = 0;
    let previousFrameTime = performance.now();
    let W = root.clientWidth, H = root.clientHeight;
    let mobile = Math.min(W, H) < 640, portrait = H > W;
    let offset = 0;
    const initialAutoSpeed = Math.PI * Math.max(W, H) / 30;
    let baselineVelocity = prefersReducedMotion ? 0 : initialAutoSpeed;
    let momentumVelocity = 0;
    let pointerTiltX = 0;
    let currentTiltX = 0;
    let cardsEl: HTMLDivElement[] = [];
    let cardPoses: Pose[] = [];
    let isDragging = false, didDrag = false;
    const dragStart = { x: 0, y: 0 };
    let dragOffsetStart = 0;
    let dragPrevTime = performance.now();
    let latestDragVelocity = 0;
    let expandedCard: number | null = null;
    const shouldPlayEntrance = !prefersReducedMotion && !projectShowcaseEntrancePlayed;
    let entranceComplete = !shouldPlayEntrance;
    const cardEntrance = visibleCards.map(() => ({ progress: shouldPlayEntrance ? 0 : 1 }));
    let entranceTimeline: gsap.core.Timeline | undefined;
    let entranceObserver: IntersectionObserver | undefined;

    function computeCardSize() {
      const m = Math.min(W, H);
      const base = mobile ? clamp(.27 * m, 80, 118) : clamp(.155 * m, 128, 196);
      const modeSize = mobile
        ? modeRef.current === "flat" ? 1.2 : 1.74
        : modeRef.current === "flat" ? 1.6 : settingsRef.current.cardSize;
      const w = base * modeSize;
      return { w, h: Math.round(CARD_ASPECT * w) };
    }

    /* FLAT: A depth-layered elliptical orbital arrangement.
       Cards move around a shallow spatial orbit, with continuous rotation. */
    function flatPose(i: number, n: number): Pose {
      const a = i / n * Math.PI * 2 + offset / (Math.max(W, H) * .5);
      const r = Math.min(W, H) * .32 * settingsRef.current.radius;
      const depth = Math.sin(a);
      const x = Math.cos(a) * r * (portrait ? .86 : 1.15);
      const mobileFlatLimit = W * (W <= 380 ? .34 : .32);
      return {
        x: mobile ? clamp(x, -mobileFlatLimit, mobileFlatLimit) : x,
        y: Math.sin(a) * r * .48,
        z: depth * 190,
        rx: -depth * 7, ry: Math.cos(a) * 10,
        rz: a * 180 / Math.PI + 90,
        s: .78 + (depth + 1) * .12
      };
    }

    /* TILT: A curved perspective carousel. The center cards face forward;
       the outer cards turn away and recede into depth. */
    function tiltPose(i: number, n: number, cw: number): Pose {
      const spacing = cw * (mobile ? 1.12 : 1.5) * settingsRef.current.radius;
      const circumference = n * spacing;
      let x = ((i * spacing + offset + circumference / 2) % circumference) - circumference / 2;
      if (x > circumference / 2) x -= circumference;
      const radius = W * (mobile ? 1.05 : .9);
      const angle = clamp(x / radius, -1.25, 1.25);
      const curve = radius - Math.sqrt(Math.max(0, radius * radius - Math.min(Math.abs(x), radius) * Math.min(Math.abs(x), radius)));
      return {
        x: x * .92,
        y: -H * .035 + curve * .55,
        z: -Math.abs(x) * .13,
        rx: 0, ry: -angle * 48,
        rz: angle * 8,
        s: mobile ? .88 : 1.04
      };
    }

    /* RING: A real cylindrical 3D carousel. Cards occupy positions
       around a cylinder and their faces rotate toward the cylinder axis. */
    function ringPose(i: number, n: number): Pose {
      const a = i / n * Math.PI * 2 + offset / (Math.max(W, H) * .5);
      const r = (mobile ? Math.max(W, H) * .21 : Math.min(W, H) * .24) * settingsRef.current.radius;
      const horizontalSpread = W < 760 ? (portrait ? .92 : 1.34) : mobile ? .85 : 1.05;
      const x = Math.sin(a) * r * horizontalSpread;
      const z = Math.cos(a) * r;
      const scale = .46 + (z / r + 1) * .15;
      const rearLift = (1 - z / r) * r * .29;
      return {
        x, y: Math.sin(a) * r * .17 - rearLift + H * .08,
        z,
        rx: 0, ry: Math.sin(a) * 48,
        rz: 0,
        s: scale
      };
    }

    /* GALLERY: A staggered multi-row architectural wall.
       Scrolling moves through the wall rather than rotating a ring. */
    function galleryPose(i: number, n: number, cw: number, ch: number): Pose {
      const cols = mobile ? 3 : 4;
      const rows = Math.ceil(n / cols);
      const col = i % cols, row = Math.floor(i / cols);
      const gapX = cw * (mobile ? 1.16 : 1.32) * settingsRef.current.radius;
      const gapY = ch * (mobile ? 1.05 : 1.12) * settingsRef.current.radius;
      const rowWidth = (cols - 1) * gapX;
      const x = col * gapX - rowWidth / 2;
      const y = row * gapY - (rows - 1) * gapY / 2;
      const scroll = offset * .85;
      const wrappedY = ((y + scroll + H * 2) % (H * 2)) - H;
      const stagger = (row % 2) * gapX * .5;
      return {
        x: x + stagger,
        y: wrappedY,
        z: -Math.abs(wrappedY) * .10,
        rx: 0, ry: 0, rz: (col - (cols - 1) / 2) * -1.8,
        s: mobile ? .78 : .91
      };
    }

    function getTargetPose(i: number, n: number, cw: number, ch: number) {
      let p: Pose;
      switch (modeRef.current) {
        case 'tilt': p = tiltPose(i, n, cw); break;
        case 'ring': p = ringPose(i, n); break;
        case 'gallery': p = galleryPose(i, n, cw, ch); break;
        default: p = flatPose(i, n);
      }
      return p;
    }

    function applyCardTransform(i: number) {
      const p = cardPoses[i], el = cardsEl[i];
      if (!el) return;
      el.style.transform = `translate3d(${p.x}px,${p.y}px,${p.z}px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${p.s})`;
      el.style.zIndex = String(Math.round(p.z + 500));
    }

    function initCards() {
      wall!.innerHTML = ''; cardsEl = []; cardPoses = [];
      const { w, h } = computeCardSize();
    visibleCards.forEach((data, i) => {
        const el = document.createElement('div');
        el.className = 'fm-card';
        el.style.width = w + 'px'; el.style.height = h + 'px';
        el.style.marginLeft = -w / 2 + 'px'; el.style.marginTop = -h / 2 + 'px';
        const img = document.createElement('img');
        img.className = 'fm-card-image'; img.src = data.image; img.alt = data.title;
        img.loading = 'lazy'; img.draggable = false;
        el.appendChild(img);
        el.addEventListener('click', e => {
          if (!entranceComplete) return;
          if (didDrag) return;
          e.stopPropagation();
          if (expandedCard === i) collapseCard();
          else expandCard(i);
        });
        wall!.appendChild(el); cardsEl.push(el);
        cardPoses.push({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 });
      });
    }

    function eyeClose(callback: () => void) {
      return new Promise<void>(resolve => {
        const tl = gsap.timeline({ onComplete: resolve });
        tl.to(curtainTop, { y: '0%', duration: .28, ease: 'power2.inOut' }, 0);
        tl.to(curtainBot, { y: '0%', duration: .28, ease: 'power2.inOut' }, 0);
        tl.call(callback, [], .28);
      });
    }
    function eyeOpen() {
      return new Promise<void>(resolve => {
        gsap.timeline({ onComplete: resolve })
          .to(curtainTop, { y: '-100%', duration: .32, ease: 'power2.inOut' }, 0)
          .to(curtainBot, { y: '100%', duration: .32, ease: 'power2.inOut' }, 0);
      });
    }
    function expandCard(i: number) {
      if (expandedCard !== null) return;
      expandedCard = i;
      const d = visibleCards[i];
      lbImg!.src = d.image;
      lbCategory!.textContent = d.category;
      lbTitle!.textContent = d.title;
      lbBlurb!.textContent = d.blurb;
      lbClient!.textContent = d.client;
      lbYear!.textContent = d.year;
      lbProject!.textContent = `${String(i + 1).padStart(2, '0')} / ${String(visibleCards.length).padStart(2, '0')}`;
      backdrop!.classList.add('active');
      eyeClose(() => {
        lightbox!.classList.add('active');
      }).then(eyeOpen);
    }
    function collapseCard(instant = false) {
      if (expandedCard === null) return;
      expandedCard = null;
      backdrop!.classList.remove('active');
      if (instant) {
        lightbox!.classList.remove('active');
        gsap.set(curtainTop, { y: '-100%' }); gsap.set(curtainBot, { y: '100%' });
        return;
      }
      eyeClose(() => {
        lightbox!.classList.remove('active');
      }).then(eyeOpen);
    }
    const onLbClose = (e: MouseEvent) => { e.stopPropagation(); collapseCard(); };
    const onBackdropClick = () => collapseCard();
    lbClose.addEventListener('click', onLbClose);
    backdrop.addEventListener('click', onBackdropClick);

    function updateZOrder() {
      const sorted = cardPoses.map((p, i) => ({ z: p.z, i })).sort((a, b) => a.z - b.z);
      sorted.forEach(({ i }) => wall!.appendChild(cardsEl[i]));
    }

    function animate() {
      if (disposed) return;
      const frameTime = performance.now();
      const deltaSeconds = Math.min((frameTime - previousFrameTime) / 1000, .05);
      previousFrameTime = frameTime;
      W = root!.clientWidth; H = root!.clientHeight;
      mobile = Math.min(W, H) < MOBILE_BREAKPOINT; portrait = H > W;
      if (!isDragging && entranceComplete) {
        momentumVelocity *= Math.exp(-2.2 * deltaSeconds);
        if (Math.abs(momentumVelocity) < 1) momentumVelocity = 0;
        offset += (baselineVelocity + momentumVelocity) * deltaSeconds;
      }

      const { w: cw, h: ch } = computeCardSize();
      let needsSort = false;
      for (let i = 0; i < visibleCards.length; i++) {
        const el = cardsEl[i];
        if (!el) continue;
        el.style.width = cw + 'px'; el.style.height = ch + 'px';
        el.style.marginLeft = -cw / 2 + 'px'; el.style.marginTop = -ch / 2 + 'px';
        if (i === expandedCard) continue;
        const t = getTargetPose(i, visibleCards.length, cw, ch), p = cardPoses[i], oldZ = p.z;
        const progress = cardEntrance[i]?.progress ?? 1;
        if (progress < 1) {
          const direction = i % 2 === 0 ? -1 : 1;
          const startY = H / 2 + ch * .6 + 40;
          t.y += (startY - t.y) * (1 - progress);
          t.rx -= direction * 8 * (1 - progress);
          t.ry += direction * 7 * (1 - progress);
        }
        for (const k of ['x', 'y', 'z', 'rx', 'ry', 'rz', 's'] as const) {
          p[k] = shouldPlayEntrance && !entranceComplete ? t[k] : lerp(p[k], t[k], .06);
        }
        if (Math.abs(p.z - oldZ) > 1) needsSort = true;
        applyCardTransform(i);
      }
      if (needsSort) updateZOrder();

      const touchDevice = matchMedia('(hover:none)').matches;
      const targetTiltX = isDragging || touchDevice ? 0 : pointerTiltX;
      currentTiltX = lerp(currentTiltX, targetTiltX, 1 - Math.exp(-5 * deltaSeconds));
      galleryTilt!.style.scale = mobile
        ? modeRef.current === "flat" ? `${W <= 380 ? .8 : .85} 1` : "1 1"
        : "";
      galleryTilt!.style.transform = `rotateX(${currentTiltX}deg)`;
      wall!.style.transform = `translate(-50%,-50%) rotateZ(${settingsRef.current.rotation}deg)`;
      raf = requestAnimationFrame(animate);
    }

    const isUI = (target: EventTarget | null) =>
      !!(target as HTMLElement | null)?.closest?.('[data-fm-ui]');

    const onPointerMoveTilt = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || matchMedia('(hover:none)').matches) return;
      const rect = root!.getBoundingClientRect();
      const verticalPosition = (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointerTiltX = clamp((verticalPosition - .5) * 5, -2.5, 2.5);
    };
    const onPointerLeaveTilt = () => { pointerTiltX = 0; };

    /* Scroll */
    const onWheel = (e: WheelEvent) => {
      if (expandedCard !== null || !entranceComplete) return;
      const wheelImpulse = (e.deltaY || e.deltaX) * .155 * computeCardSize().w * .6 * .0018 * 60;
      if (Math.abs(wheelImpulse) < 1) return;
      const direction = Math.sign(wheelImpulse);
      baselineVelocity = direction * Math.min(Math.abs(baselineVelocity) || initialAutoSpeed, initialAutoSpeed);
      momentumVelocity += wheelImpulse;
    };

    /* Mouse drag */
    const onMouseDown = (e: MouseEvent) => {
      if (expandedCard !== null || !entranceComplete || isUI(e.target)) return;
      isDragging = true; didDrag = false;
      dragStart.x = e.clientX;
      dragOffsetStart = offset; latestDragVelocity = 0; dragPrevTime = performance.now(); momentumVelocity = 0;
    };
    const finishDrag = () => {
      if (!isDragging) return;
      if (performance.now() - dragPrevTime > 160 || Math.abs(latestDragVelocity) < 12) {
        baselineVelocity = 0;
        momentumVelocity = 0;
      }
      isDragging = false;
    };
    const onMouseUp = () => finishDrag();
    const onMouseMoveDrag = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.x;
      if (Math.abs(dx) > 5) didDrag = true;
      updateDragRotation(dragOffsetStart + dx, performance.now());
    };

    /* Touch drag */
    const onTouchStart = (e: TouchEvent) => {
      if (expandedCard !== null || !entranceComplete || isUI(e.target)) return;
      isDragging = true; didDrag = false;
      dragStart.x = e.touches[0].clientX;
      dragOffsetStart = offset; dragPrevTime = performance.now(); latestDragVelocity = 0; momentumVelocity = 0;
    };
    const onTouchEnd = () => finishDrag();
    const onTouchMoveDrag = (e: TouchEvent) => {
      if (!isDragging || !e.touches.length) return;
      const x = e.touches[0].clientX;
      if (Math.abs(x - dragStart.x) > 5) didDrag = true;
      updateDragRotation(dragOffsetStart + (x - dragStart.x), performance.now());
    };

    function updateDragRotation(nextOffset: number, now: number) {
      const dt = Math.max((now - dragPrevTime) / 1000, 1 / 240);
      const actualOffsetDelta = nextOffset - offset;
      offset = nextOffset;
      dragPrevTime = now;
      if (Math.abs(actualOffsetDelta) < .25) {
        latestDragVelocity = 0;
        return;
      }

      const measuredVelocity = actualOffsetDelta / dt;
      latestDragVelocity = measuredVelocity;
      const direction = Math.sign(measuredVelocity);
      const speed = Math.abs(measuredVelocity);
      if (speed <= initialAutoSpeed * 1.25) {
        const blend = 1 - Math.exp(-8 * dt);
        baselineVelocity = Math.sign(baselineVelocity) === direction
          ? baselineVelocity + (measuredVelocity - baselineVelocity) * blend
          : measuredVelocity;
        momentumVelocity = 0;
      } else {
        baselineVelocity = direction * Math.min(Math.abs(baselineVelocity) || initialAutoSpeed, initialAutoSpeed);
        momentumVelocity = measuredVelocity - baselineVelocity;
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        collapseCard();
      }
    };

    root.addEventListener('wheel', onWheel, { passive: true });
    root.addEventListener('pointermove', onPointerMoveTilt, { passive: true });
    root.addEventListener('pointerleave', onPointerLeaveTilt, { passive: true });
    root.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMoveDrag);
    root.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchmove', onTouchMoveDrag, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    apiRef.current = {
      onModeChange: () => {
        collapseCard();
      },
    };

    /* Start */
    gsap.set(curtainTop, { y: '-100%' });
    gsap.set(curtainBot, { y: '100%' });
    if (!shouldPlayEntrance) {
      gsap.set(title, { x: 0 });
      gsap.set(cta, { x: 0 });
      gsap.set(dock, { y: 0 });
    }
    initCards();
    const { w, h } = computeCardSize();
    for (let i = 0; i < visibleCards.length; i++) {
      const pose = getTargetPose(i, visibleCards.length, w, h);
      if (shouldPlayEntrance) {
        const direction = i % 2 === 0 ? -1 : 1;
        pose.y = H / 2 + h * .6 + 40;
        pose.rx -= direction * 8;
        pose.ry += direction * 7;
      }
      cardPoses[i] = pose;
      applyCardTransform(i);
    }

    if (shouldPlayEntrance) {
      gsap.set(title, { x: -W * 1.2 });
      gsap.set(cta, { x: W * 1.2 });
      gsap.set(dock, { y: Math.max(H * .5, 100) });
      const cardDuration = 0.95;
      const cardStagger = 0.15;
      const finalCardStart = (visibleCards.length - 1) * cardStagger;
      const cardsFinishedAt = finalCardStart + cardDuration;
      entranceTimeline = gsap.timeline({
        paused: true,
        onComplete: () => { entranceComplete = true; },
      });
      cardEntrance.forEach((card, index) => {
        entranceTimeline!.to(card, { progress: 1, duration: cardDuration, ease: 'power3.out' }, index * cardStagger);
      });
      entranceTimeline.addLabel('cards-settled', cardsFinishedAt);
      entranceTimeline.to(title, { x: 0, duration: .82, ease: 'power3.out' }, 'cards-settled+=.12');
      entranceTimeline.to(cta, { x: 0, duration: .82, ease: 'power3.out' }, 'cards-settled+=.28');
      entranceTimeline.to(dock, { y: 0, duration: .82, ease: 'power3.out' }, 'cards-settled+=.44');

      const beginEntrance = () => {
        if (projectShowcaseEntrancePlayed) return;
        projectShowcaseEntrancePlayed = true;
        entranceObserver?.disconnect();
        entranceTimeline?.play(0);
      };
      if (typeof IntersectionObserver !== 'undefined') {
        entranceObserver = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) beginEntrance();
        }, { threshold: .15 });
        entranceObserver.observe(root);
      } else {
        beginEntrance();
      }
    }
    raf = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      apiRef.current = null;
      cancelAnimationFrame(raf);
      entranceObserver?.disconnect();
      entranceTimeline?.kill();
      gsap.killTweensOf([...cardsEl, curtainTop, curtainBot]);
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('pointermove', onPointerMoveTilt);
      root.removeEventListener('pointerleave', onPointerLeaveTilt);
      root.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMoveDrag);
      root.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchmove', onTouchMoveDrag);
      window.removeEventListener('keydown', onKeyDown);
      lbClose.removeEventListener('click', onLbClose);
      backdrop.removeEventListener('click', onBackdropClick);
      wall.innerHTML = '';
    };
  }, [cardsKey]);

  return (
    <div
      ref={rootRef}
      className={cn(
      "work-slide relative isolate w-full h-full min-h-0 overflow-hidden bg-[#0b0c0b] text-[#f1efe8] font-sans select-none [--color-background:#0b0c0b] [--color-foreground:#f1efe8] [--color-card:#11120f] [--color-border:#ffffff1a] [--color-primary:#c6ff3d] [--color-primary-foreground:#10110f]",
        className
      )}
    >
      <style>{STYLES}</style>

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,rgba(213,239,118,0.045),transparent_42%),radial-gradient(ellipse_at_50%_55%,#1b1e1b_0%,#151715_68%,#111310_100%)]" aria-hidden="true" />
      <Link ref={ctaRef} data-fm-ui to="/projects" style={{ transform: "translateX(120vw)" }} className="fm-project-cta absolute left-[clamp(24px,7vw,110px)] bottom-[clamp(28px,9vh,86px)] z-[120] inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#c6ff3d] px-6 py-3 text-sm font-semibold tracking-[-.02em] text-[#10110f] shadow-[0_8px_32px_#c6ff3d24] transition-[background,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#d3ff70] hover:shadow-[0_12px_38px_#c6ff3d38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]">Explore Projects <ArrowRight aria-hidden="true" className="size-4" /></Link>

      {projectStatus !== "ready" && <p role="status" className="sr-only">{projectStatus === "loading" ? "Loading selected work…" : projectStatus === "error" ? "Project details are unavailable right now." : "No image ready projects are available yet."}</p>}

      <div ref={curtainTopRef} className="fm-curtain-top absolute left-0 right-0 top-0 h-1/2 bg-[#0b0c0b] z-[10000] pointer-events-none" />
      <div ref={curtainBotRef} className="fm-curtain-bot absolute left-0 right-0 bottom-0 h-1/2 bg-[#0b0c0b] z-[10000] pointer-events-none" />
      <div ref={backdropRef} className="fm-backdrop absolute inset-0 z-[9997]" />

      <div ref={lightboxRef} className="fm-lightbox absolute inset-0 z-[9999] flex items-end">
        <img ref={lbImgRef} alt="" className="absolute inset-0 w-full h-full object-cover object-center block" />
        <button
          ref={lbCloseRef}
          className="absolute top-5 right-5 z-[10001] w-11 h-11 rounded-sm bg-black/50 border border-white/15 text-white text-xl flex items-center justify-center cursor-pointer backdrop-blur-md"
        >&#x2715;</button>
        <div className="relative z-[10001] w-full px-14 py-12 max-sm:px-6 max-sm:py-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
          <div ref={lbCategoryRef} className="fm-lb-category text-[11px] tracking-[0.12em] uppercase text-white/50 flex items-center gap-2.5 mb-2.5" />
          <div ref={lbTitleRef} className="text-[clamp(42px,7vw,88px)] max-sm:text-[clamp(36px,10vw,64px)] font-bold tracking-[-0.02em] leading-[0.95] text-white mb-4" />
          <div ref={lbBlurbRef} className="text-[15px] leading-relaxed text-white/70 max-w-[520px] mb-7" />
          <div className="flex gap-12 max-sm:gap-[22px] max-sm:flex-wrap border-t border-white/10 pt-5">
            <div>
              <div className="text-[9px] tracking-[0.1em] uppercase text-white/35 mb-1">Client</div>
              <div ref={lbClientRef} className="text-sm font-medium text-white" />
            </div>
            <div>
              <div className="text-[9px] tracking-[0.1em] uppercase text-white/35 mb-1">Year</div>
              <div ref={lbYearRef} className="text-sm font-medium text-white" />
            </div>
            <div>
              <div className="text-[9px] tracking-[0.1em] uppercase text-white/35 mb-1">Project</div>
              <div ref={lbProjectRef} className="text-sm font-medium text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 [perspective:1700px] [perspective-origin:50%_50%] [transform-style:preserve-3d]">
        <div ref={titleRef} style={{ transform: "translateX(-120vw)" }} className="pointer-events-none absolute left-[clamp(24px,7vw,110px)] top-[clamp(24px,7vh,64px)] z-0 [transform-style:preserve-3d]" aria-hidden="true">
          <h2 className="fm-project-title m-0 whitespace-nowrap text-[clamp(2rem,8.25vw,7.75rem)] font-medium leading-[.9] tracking-[-.04em] text-[#f1efe8] [transform:translateZ(-180px)]">Selected Work.</h2>
        </div>
        <div ref={galleryTiltRef} className="fm-gallery-tilt absolute inset-0 z-[1] [transform-style:preserve-3d] will-change-transform">
          <div ref={wallRef} className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d] will-change-transform" />
        </div>
      </div>

      <div
        ref={dockRef}
        data-fm-ui
        style={{ transform: "translateY(100vh)" }}
        className="absolute bottom-6 max-sm:bottom-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#f1efe8]/10 p-1.5 shadow-[0_12px_40px_#0008] backdrop-blur-2xl"
      >
        {[...MODES].reverse().map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "capitalize text-xs max-sm:text-[11px] font-medium tracking-[0.04em] px-4 py-1.5 max-sm:px-3 max-sm:py-[5px] rounded-sm border border-transparent cursor-pointer transition-all duration-200",
              mode === m
                ? "bg-[#c6ff3d] text-[#10110f] shadow-[0_2px_12px_#c6ff3d55]"
                : "bg-transparent text-[#f1efe8]/65 hover:bg-white/10 hover:text-[#f1efe8]"
            )}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Panel controls                              */
/* -------------------------------------------------------------------------- */

export const Component = Formations;


